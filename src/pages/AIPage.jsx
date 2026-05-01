import React, { useState } from "react";
import { aiItems, AI_LEVELS } from "../data";

const CATEGORIES = Object.keys(aiItems);

// ─── Speech recognition helper ────────────────────────────────────────────────
function useSpeechRecognition() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  function startListening(onResult, onEnd) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      onResult("(микрофон не поддерживается)");
      onEnd();
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.continuous = false;
    rec.interimResults = false;
    rec.onstart = () => setListening(true);
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setTranscript(text);
      onResult(text);
    };
    rec.onerror = () => { onResult("(ошибка распознавания)"); onEnd(); };
    rec.onend = () => { setListening(false); onEnd(); };
    rec.start();
  }

  return { listening, transcript, startListening };
}

// ─── TTS helper ───────────────────────────────────────────────────────────────
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.82;
  window.speechSynthesis.speak(u);
}

// ─── Save AI result ───────────────────────────────────────────────────────────
function saveAiResult(phrase, score, comment) {
  const results = JSON.parse(localStorage.getItem("ai_results") || "[]");
  results.push({ phrase, score, comment, date: new Date().toISOString() });
  if (results.length > 30) results.splice(0, results.length - 30);
  localStorage.setItem("ai_results", JSON.stringify(results));
}

// ─── Get random phrase from category + level ─────────────────────────────────
function getRandom(category, level) {
  const arr = aiItems[category]?.[level] || aiItems[category]?.[AI_LEVELS[0]] || [];
  if (arr.length === 0) return "hello";
  return arr[Math.floor(Math.random() * arr.length)];
}

// ─── Score phrase similarity (client-side fallback) ───────────────────────────
function scoreLocally(expected, spoken) {
  if (!spoken || spoken.startsWith("(")) return { score: 0, comment: "Не удалось распознать речь. Попробуйте ещё раз." };
  const norm = (s) => s.toLowerCase().replace(/[^a-z\s]/g, "").trim();
  const exp = norm(expected).split(" ");
  const got = norm(spoken).split(" ");
  const hits = exp.filter((w) => got.includes(w)).length;
  const ratio = hits / Math.max(exp.length, 1);
  const score = Math.round(ratio * 10 * 10) / 10;
  let comment = "";
  if (score >= 9) comment = "Превосходно! Ваше произношение очень близко к идеальному.";
  else if (score >= 7) comment = `Хорошо! Распознано: «${spoken}». Обратите внимание на пропущенные слова.`;
  else if (score >= 5) comment = `Неплохо. Распознано: «${spoken}». Попрактикуйте сложные звуки.`;
  else comment = `Распознано: «${spoken}». Послушайте ещё раз и повторите медленнее.`;
  return { score, comment };
}

// ─── Level badge color ────────────────────────────────────────────────────────
function levelColor(lvl) {
  if (lvl === "Начальный") return "#3dff8f";
  if (lvl === "Средний") return "#53f4ff";
  return "#ffd966";
}

// ─── AI Page ──────────────────────────────────────────────────────────────────
export function AIPage() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [level, setLevel] = useState(AI_LEVELS[0]);
  const [phrase, setPhrase] = useState(() => getRandom(CATEGORIES[0], AI_LEVELS[0]));
  const [status, setStatus] = useState("idle"); // idle | listening | evaluating | done
  const [score, setScore] = useState(null);
  const [comment, setComment] = useState("Выберите категорию и уровень, нажмите «Случайная фраза», послушайте и повторите.");
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem("ai_results") || "[]").slice(-5).reverse());

  const { listening, startListening } = useSpeechRecognition();

  function changeCategory(cat) {
    setCategory(cat);
    setPhrase(getRandom(cat, level));
    setScore(null);
    setStatus("idle");
    setComment("Нажмите «Случайная фраза» или сразу «Говорить».");
  }

  function changeLevel(lvl) {
    setLevel(lvl);
    setPhrase(getRandom(category, lvl));
    setScore(null);
    setStatus("idle");
    setComment("Нажмите «Случайная фраза» или сразу «Говорить».");
  }

  function randomPhrase() {
    setPhrase(getRandom(category, level));
    setScore(null);
    setStatus("idle");
    setComment("Нажмите ▶ чтобы прослушать, затем «Говорить» для оценки.");
  }

  async function handleSpeak() {
    if (status === "listening") return;
    setStatus("listening");
    setComment("🎙 Слушаю... говорите!");

    startListening(
      async (transcript) => {
        setStatus("evaluating");
        setComment("ИИ анализирует произношение...");

        let result;
        try {
          const resp = await fetch("/api/gemini-feedback", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ category, phrase, transcript }),
          });
          if (!resp.ok) throw new Error("API error");
          const data = await resp.json();
          result = { score: Number(data.score || 0), comment: data.comment || "" };
        } catch {
          result = scoreLocally(phrase, transcript);
        }

        setScore(result.score);
        setComment(result.comment);
        setStatus("done");
        saveAiResult(phrase, result.score, result.comment);
        setHistory(JSON.parse(localStorage.getItem("ai_results") || "[]").slice(-5).reverse());
      },
      () => {
        if (status === "listening") { setStatus("idle"); }
      }
    );
  }

  const scoreColor = score === null ? "var(--muted)"
    : score >= 8 ? "#3dff8f"
    : score >= 6 ? "#53f4ff"
    : score >= 4 ? "#ffd966"
    : "#ff7b7b";

  return (
    <main className="ai-page">
      <div className="ai-page-header">
        <div className="badge">Module 03</div>
        <h1>ИИ‑тренажёр произношения</h1>
        <p>Выберите категорию и уровень, прослушайте фразу и повторите — ИИ оценит ваше произношение.</p>
      </div>

      <div className="ai-layout">
        {/* ── Left panel ── */}
        <div className="ai-main-panel">

          {/* Category selector */}
          <div className="ai-section-label">Категория</div>
          <div className="ai-category-tabs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`ai-cat-btn ${category === cat ? "active" : ""}`}
                onClick={() => changeCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Level selector */}
          <div className="ai-section-label">Уровень сложности</div>
          <div className="ai-level-tabs">
            {AI_LEVELS.map((lvl) => (
              <button
                key={lvl}
                className={`ai-level-btn ${level === lvl ? "active" : ""}`}
                onClick={() => changeLevel(lvl)}
                style={level === lvl ? { borderColor: levelColor(lvl), color: levelColor(lvl) } : {}}
              >
                <span className="ai-level-dot" style={{ background: levelColor(lvl) }} />
                {lvl}
              </button>
            ))}
          </div>

          {/* Phrase card */}
          <div className="ai-phrase-card">
            <div className="ai-phrase-label">Фраза для повторения</div>
            <div className="ai-phrase-text">{phrase}</div>
            <div className="ai-phrase-actions">
              <button className="ai-action-btn listen" onClick={() => speak(phrase)}>
                <span>▶</span> Прослушать
              </button>
              <button className="ai-action-btn random" onClick={randomPhrase}>
                🔄 Случайная фраза
              </button>
            </div>
          </div>

          {/* Record button */}
          <button
            className={`ai-record-btn ${status === "listening" ? "recording" : ""}`}
            onClick={handleSpeak}
            disabled={status === "evaluating"}
          >
            {status === "listening"
              ? <><span className="rec-dot" /> Слушаю...</>
              : status === "evaluating"
              ? "⏳ Анализирую..."
              : <><span>🎙</span> Говорить и получить оценку</>}
          </button>

          {/* Score display */}
          {status !== "idle" && (
            <div className="ai-score-block">
              <div className="ai-score-row">
                <div className="ai-score-circle" style={{ "--score-color": scoreColor }}>
                  <svg viewBox="0 0 80 80" width="80" height="80">
                    <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="7" />
                    {score !== null && (
                      <circle
                        cx="40" cy="40" r="32"
                        fill="none"
                        stroke={scoreColor}
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 32 * score / 10} ${2 * Math.PI * 32}`}
                        transform="rotate(-90 40 40)"
                        style={{ transition: "stroke-dasharray 0.6s ease" }}
                      />
                    )}
                  </svg>
                  <div className="ai-score-val" style={{ color: scoreColor }}>
                    {score !== null ? score : "…"}
                  </div>
                </div>
                <div className="ai-comment-box">
                  <strong>Совет ИИ</strong>
                  <p>{comment}</p>
                </div>
              </div>
              <div className="ai-rating-track">
                <div className="ai-rating-fill" style={{ width: `${(score || 0) * 10}%`, background: scoreColor }} />
                <span className="ai-rating-min">0</span>
                <span className="ai-rating-max">10</span>
              </div>
              {status === "done" && <p className="ai-saved-note">✅ Результат сохранён в профиле</p>}
            </div>
          )}
        </div>

        {/* ── Right panel: history ── */}
        <div className="ai-history-panel">
          <div className="ai-section-label">История тренировок</div>
          {history.length === 0 ? (
            <div className="ai-history-empty">
              <span>📊</span>
              <p>После первой тренировки здесь появится история.</p>
            </div>
          ) : (
            <div className="ai-history-list">
              {history.map((item, i) => {
                const c = item.score >= 8 ? "#3dff8f" : item.score >= 6 ? "#53f4ff" : item.score >= 4 ? "#ffd966" : "#ff7b7b";
                return (
                  <div className="ai-history-item" key={i}>
                    <div className="ai-history-score" style={{ color: c }}>{item.score}</div>
                    <div className="ai-history-info">
                      <div className="ai-history-phrase">{item.phrase}</div>
                      <div className="ai-history-date">{new Date(item.date).toLocaleDateString("ru-RU", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
