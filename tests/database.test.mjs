import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

test("schema applies twice; quota, cache, refunds, and permissions work in PostgreSQL", async (t) => {
  if (spawnSync("initdb", ["--version"]).status !== 0) {
    t.skip("PostgreSQL server binaries are required for integration tests.");
    return;
  }
  const directory = mkdtempSync(join(tmpdir(), "vocab-db-test-"));
  const data = join(directory, "data");
  const run = (sql) => execFileSync("psql", [
    "-X", "-q", "--no-password", "-h", directory, "-p", "54329", "-d", "postgres",
    "-v", "ON_ERROR_STOP=1", "-t", "-A", "-c", sql,
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  execFileSync("initdb", ["-D", data, "--auth=trust", "--no-locale"], { stdio: "ignore" });
  let started = false;
  try {
    execFileSync("pg_ctl", ["-D", data, "-l", join(directory, "server.log"),
      "-o", `-F -h '' -k ${directory} -p 54329 -c shared_buffers=16MB`, "-w", "start"], { stdio: "ignore" });
    started = true;
    run(`
      create role anon; create role authenticated; create role service_role bypassrls;
      create schema auth;
      create table auth.users (id uuid primary key);
      create function auth.uid() returns uuid language sql stable as $$
        select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
      $$;
      grant usage on schema auth to authenticated;
      grant execute on function auth.uid() to authenticated;
    `);
    const sql = await readFile(new URL("../supabase/schema.sql", import.meta.url), "utf8");
    run(sql);
    run(sql);
    const user = "11111111-1111-4111-8111-111111111111";
    run(`insert into auth.users values ('${user}')`);
    const reserveSql = (id, fingerprint = "fingerprint") =>
      `select public.reserve_ai_coaching_request('${user}','${id}','${fingerprint}')`;
    const reserve = (id, fingerprint) => JSON.parse(run(reserveSql(id, fingerprint)));
    const finishSql = (id, result) =>
      `select public.finish_ai_coaching_request('${user}','${id}',${result ? `'${JSON.stringify(result)}'::jsonb` : "null"})`;
    const finish = (id, result) => run(finishSql(id, result));
    const id = "22222222-2222-4222-8222-222222222222";
    assert.equal((await reserve(id)).status, "reserved");
    assert.equal((await reserve(id)).status, "pending");
    assert.equal((await reserve(id, "different")).status, "conflict");
    await finish(id, { score: 80 });
    assert.equal((await reserve(id)).status, "cached");
    for (let i = 3; i <= 6; i++) {
      const other = `${String(i).repeat(8)}-2222-4222-8222-222222222222`;
      assert.equal((await reserve(other)).status, "reserved");
    }
    const refundId = "66666666-2222-4222-8222-222222222222";
    const overflowId = "77777777-2222-4222-8222-222222222222";
    assert.equal((await reserve(overflowId)).status, "limited");
    await finish(refundId, null);
    await finish(refundId, null); // Refund is idempotent.
    assert.equal((await reserve(overflowId)).status, "reserved");
    assert.throws(() => run(`set role authenticated; ${reserveSql("88888888-2222-4222-8222-222222222222")}`), /permission denied/);
    assert.throws(() => run(`set role authenticated; ${finishSql(overflowId, null)}`), /permission denied/);
    assert.equal(Number(run("select request_count from public.ai_coaching_usage")), 5);
    run(`update public.ai_coaching_requests set updated_at = now() - interval '3 minutes'
      where request_id = '${overflowId}'`);
    assert.equal((await reserve(overflowId)).status, "reserved");
    assert.equal(Number(run("select request_count from public.ai_coaching_usage")), 5);

    const guestHash = "a".repeat(64);
    const guestReserve = (hash, id, fingerprint = "guest-fingerprint") => JSON.parse(run(
      `select public.reserve_guest_ai_coaching_request('${hash}','${id}','${fingerprint}')`
    ));
    const guestFinish = (hash, id, result) => run(
      `select public.finish_guest_ai_coaching_request('${hash}','${id}',${result ? `'${JSON.stringify(result)}'::jsonb` : "null"})`
    );
    const guestId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
    assert.equal(guestReserve(guestHash, guestId).status, "reserved");
    assert.equal(guestReserve(guestHash, guestId).status, "pending");
    assert.equal(guestReserve(guestHash, guestId, "different").status, "conflict");
    guestFinish(guestHash, guestId, { score: 82 });
    assert.equal(guestReserve(guestHash, guestId).status, "cached");
    for (let i = 2; i <= 5; i++) {
      const guestOther = `${String(i).repeat(8)}-aaaa-4aaa-8aaa-aaaaaaaaaaaa`;
      assert.equal(guestReserve(guestHash, guestOther).status, "reserved");
    }
    assert.equal(guestReserve(guestHash, "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb").status, "limited");

    const refundHash = "b".repeat(64);
    const guestRefundId = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
    assert.equal(guestReserve(refundHash, guestRefundId).status, "reserved");
    guestFinish(refundHash, guestRefundId, null);
    guestFinish(refundHash, guestRefundId, null);
    assert.equal(Number(run(`select coaching_count from public.ai_guest_usage where guest_hash='${refundHash}'`)), 0);
    assert.equal(guestReserve(refundHash, guestRefundId).status, "reserved");

    const quotaHash = "c".repeat(64);
    for (let i = 0; i < 20; i++) assert.equal(run(
      `select public.claim_guest_provider_usage('${quotaHash}','gemini_live',20)`
    ), "t");
    assert.equal(run(`select public.claim_guest_provider_usage('${quotaHash}','gemini_live',20)`), "f");
    for (let i = 0; i < 5; i++) assert.equal(run(
      `select public.claim_guest_provider_usage('${quotaHash}','groq_transcription',5)`
    ), "t");
    assert.equal(run(`select public.claim_guest_provider_usage('${quotaHash}','groq_transcription',5)`), "f");

    assert.throws(() => run(`set role authenticated;
      select public.claim_guest_provider_usage('${quotaHash}','groq_transcription',5)`), /permission denied/);
    assert.throws(() => run(`set role authenticated;
      select public.reserve_guest_ai_coaching_request('${quotaHash}','dddddddd-dddd-4ddd-8ddd-dddddddddddd','x')`), /permission denied/);

    const otherUser = "99999999-9999-4999-8999-999999999999";
    run(`insert into auth.users values ('${otherUser}');
      insert into public.practice_sessions (user_id, topic_title) values ('${user}', 'Own session'), ('${otherUser}', 'Other session')`);
    const asUser = `set role authenticated; set "request.jwt.claim.sub" = '${user}';`;
    assert.equal(Number(run(`${asUser} select count(*) from public.practice_sessions`)), 1);
    assert.throws(() => run(`${asUser}
      insert into public.practice_sessions (user_id, topic_title) values ('${otherUser}', 'Forbidden')`), /row-level security/);
    assert.throws(() => run(`${asUser}
      update public.practice_sessions set transcript = 'Forbidden'`), /permission denied/);
    run(`${asUser} update public.practice_sessions set ai_evaluation = '{"score":70}'::jsonb`);
    assert.equal(Number(run(`select count(*) from public.practice_sessions where ai_evaluation is not null`)), 1);
  } finally {
    if (started) execFileSync("pg_ctl", ["-D", data, "-m", "immediate", "-w", "stop"], { stdio: "ignore" });
    rmSync(directory, { recursive: true, force: true });
  }
});
