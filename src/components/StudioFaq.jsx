import { useState } from "react";
import GooPill from "./GooPill.jsx";
import JellyScene from "./JellyScene.jsx";
import JigglyText from "./JigglyText.jsx";

const FAQS = [
  {
    q: "Do I need an account to practice?",
    a: "Not at all. Every built-in prompt, timer, live transcript, and local speech breakdown works immediately without signing in. Sign in only if you want your sessions saved across devices.",
  },
  {
    q: "Which speech engine should I use?",
    a: "Browser speech gives instant captions right away. Whisper Base runs completely on-device once cached, while Gemini Transcribe 1 and Groq Whisper offer higher accuracy when you want deeper transcript fidelity.",
  },
  {
    q: "Can I practice with my own topics?",
    a: "Yes — open My prompts anytime to add custom questions, pick a difficulty duration, and attach your own helper keywords. They blend right into the deck on this device.",
  },
  {
    q: "What happens after I finish speaking?",
    a: "You get a calm breakdown of your pace, filler words, pause rhythm, pitch variety, vocabulary diversity, and optional AI coaching notes without noisy scores.",
  },
];

export default function StudioFaq({ onStart, onOpenDeck, onOpenCustomTopics, onOpenSettings, onTop }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <section id="questions" className="questions" aria-labelledby="faq-title">
        <div className="questions-left scroll-reveal">
          <p className="eyebrow">GOOD TO KNOW</p>
          <h2 id="faq-title" aria-label="Fair questions.">
            <JigglyText text="Fair questions." />
          </h2>
          <p className="sub">Everything stays light, fast, and focused on helping you speak clearly.</p>
          <div className="questions-jelly">
            <JellyScene category="business" />
          </div>
        </div>

        <div className="answers">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`answer scroll-reveal ${isOpen ? "on" : ""}`}
                style={{ "--reveal-delay": `${idx * 70}ms` }}
              >
                <GooPill most={34} />
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <i aria-hidden="true" />
                  </button>
                </h3>
                <div>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="closing-cta scroll-reveal" aria-labelledby="closing-title">
        <p className="eyebrow">READY WHEN YOU ARE</p>
        <h2 id="closing-title" aria-label="Take the stage.">
          <JigglyText text="Take the stage." />
        </h2>
        <p className="sub">One prompt, a couple of minutes out loud, and a clearer voice tomorrow.</p>
        <div className="closing-actions">
          <button type="button" className="btn-primary fat" onClick={onStart}>
            Start speaking →
          </button>
          <button type="button" className="btn-ghost fat" onClick={onOpenCustomTopics}>
            Add a personal prompt
          </button>
        </div>
      </section>

      <footer className="site-footer">
        <nav aria-label="Footer navigation">
          <button type="button" onClick={onTop}>Back to top</button>
          <button type="button" onClick={onOpenDeck}>Prompt deck</button>
          <button type="button" onClick={onOpenCustomTopics}>Custom prompts</button>
          <button type="button" onClick={onOpenSettings}>Studio settings</button>
        </nav>
        <p>
          <b>vocab speak</b> — a daily speaking studio · 120 curated prompts · 4 transcription engines
        </p>
      </footer>
    </>
  );
}
