import "./KeywordHelper.css";

const REVEAL_BATCH = 3;
const MAX_SPLIT_WORDS = 8;

export function KeywordHelperPill({ keywords = [], revealedCount = 0, onReveal, onHide }) {
  if (!keywords.length) return null;
  const effectiveTotal = Math.min(keywords.length, MAX_SPLIT_WORDS);
  const clampedRevealed = Math.min(revealedCount, effectiveTotal);
  const hasMore = clampedRevealed < effectiveTotal;
  const isSplit = clampedRevealed > 0;

  return (
    <div className="keyword-pill-bar">
      <button
        type="button"
        onClick={hasMore ? onReveal : onHide}
        className={`keyword-reveal keyword-reveal--compact ${isSplit ? "is-split" : ""}`}
        aria-expanded={isSplit}
      >
        <span className="keyword-reveal-icon" aria-hidden="true">💡</span>
        <span>
          {!isSplit
            ? "Stuck? Get a few words"
            : hasMore
              ? `More words (${clampedRevealed}/${effectiveTotal})`
              : "Hide words"}
        </span>
      </button>
      {isSplit && hasMore && onHide && (
        <button
          type="button"
          onClick={onHide}
          className="keyword-hide-pill"
          aria-label="Hide keyword hints and reunite jelly"
          title="Hide hints"
        >
          Hide
        </button>
      )}
    </div>
  );
}

export default KeywordHelperPill;
export { MAX_SPLIT_WORDS, REVEAL_BATCH };
