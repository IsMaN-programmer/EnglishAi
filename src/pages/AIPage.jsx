import React, { useState, useEffect, useRef } from "react";
import { getAiItems, AI_LEVELS } from "../data";
import { getAdminSettings } from "../settings";
import { useSpeech } from "../hooks/useSpeech";
import fpPromise from "@fingerprintjs/fingerprintjs";
import { useNavigate } from "react-router-dom";

const CATEGORIES = Object.keys(getAiItems());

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

// TTS handled by useSpeech

// ─── Save AI result ───────────────────────────────────────────────────────────
function saveAiResult(phrase, score, comment) {
  const results = JSON.parse(localStorage.getItem("ai_results") || "[]");
  results.push({ phrase, score, comment, date: new Date().toISOString() });
  if (results.length > 30) results.splice(0, results.length - 30);
  localStorage.setItem("ai_results", JSON.stringify(results));
}

// ─── Get random phrase from category + level ─────────────────────────────────
function getRandom(category, level) {
  const items = getAiItems();
  const arr = items[category]?.[level] || items[category]?.[AI_LEVELS[0]] || [];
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
  const [settings, setSettings] = useState(getAdminSettings());
  const { speak, speakingText } = useSpeech();
  const [category, setCategory] = useState(() => {
    return localStorage.getItem("last_added_ai_cat") || CATEGORIES[0];
  });
  const [level, setLevel] = useState(() => {
    return localStorage.getItem("last_added_ai_lvl") || AI_LEVELS[0];
  });
  const [phrase, setPhrase] = useState(() => {
    const lastPhrase = localStorage.getItem("last_added_ai_phrase");
    if (lastPhrase) {
      localStorage.removeItem("last_added_ai_phrase");
      localStorage.removeItem("last_added_ai_cat");
      localStorage.removeItem("last_added_ai_lvl");
      return lastPhrase;
    }
    return getRandom(CATEGORIES[0], AI_LEVELS[0]);
  });
  const [status, setStatus] = useState("idle"); // idle | listening | evaluating | done
  const [score, setScore] = useState(null);
  const [comment, setComment] = useState("Выберите категорию и уровень, нажмите «Случайная фраза», послушайте и повторите.");
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem("ai_results") || "[]").slice(-5).reverse());
  
  const [deviceId, setDeviceId] = useState(null);
  const deviceIdRef = useRef(null);
  const [limit, setLimit] = useState(null); // { subscribed: boolean, remaining: number, uses: number }
  const navigate = useNavigate();

  const { listening, startListening } = useSpeechRecognition();

  // Reusable function to fetch limit from server
  async function refreshLimit(id) {
    try {
      const res = await fetch(`/api/ai-limit?deviceId=${id}`);
      // Check that we got JSON back (not HTML from Vite)
      const ct = res.headers.get("content-type") || "";
      if (res.ok && ct.includes("application/json")) {
        const data = await res.json();
        setLimit(data);
        return data;
      }
    } catch (err) {
      console.error("Failed to load limit:", err);
    }
    // If API is unreachable, allow usage (no server = no limit enforcement)
    setLimit({ subscribed: false, remaining: 5, uses: 0, max: 5 });
    return null;
  }

  // Load device ID and check limits
  useEffect(() => {
    async function loadLimit() {
      const fp = await fpPromise.load();
      const result = await fp.get();
      const id = result.visitorId;
      setDeviceId(id);
      deviceIdRef.current = id;
      await refreshLimit(id);
    }
    loadLimit();
  }, []);

  useEffect(() => {
    const handleStorage = () => setSettings(getAdminSettings());
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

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

  const isBlocked = limit && !limit.subscribed && limit.remaining <= 0;
  const isLoading = limit === null;

  async function handleSpeak() {
    if (isBlocked) {
      navigate("/subscription");
      return;
    }

    if (status === "listening") return;
    setStatus("listening");
    setComment("🎙 Слушаю... говорите!");

    startListening(
      async (transcript) => {
        setStatus("evaluating");
        setComment("ИИ анализирует произношение...");

        const currentDeviceId = deviceIdRef.current;
        let result;
        let limitReached = false;
        try {
          const resp = await fetch("/api/gemini-feedback", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ category, phrase, transcript, deviceId: currentDeviceId }),
          });
          
          const data = await resp.json();
          if (!resp.ok) {
            if (resp.status === 403 && data.error === "limit_reached") {
              limitReached = true;
              setLimit({ subscribed: false, remaining: 0, uses: 5, max: 5 });
              setStatus("idle");
              setComment("Лимит бесплатных попыток исчерпан.");
              return;
            }
            throw new Error("API error");
          }
          
          result = { score: Number(data.score || 0), comment: data.comment || "" };
          
          // Re-fetch real limit from server using ref (always fresh)
          if (currentDeviceId) {
            await refreshLimit(currentDeviceId);
          }
        } catch {
          if (limitReached) return;
          result = scoreLocally(phrase, transcript);
        }

        if (!result) return;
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
        <div className="badge">AI MODULE</div>
        <h1>{settings.pages.aiTitle}</h1>
        <p>{settings.pages.aiSubtitle}</p>
      </div>

      {/* ── Single column layout ── */}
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
        <div className="ai-phrase-card" style={isBlocked ? { opacity: 0.4, pointerEvents: "none" } : {}}>
          <div className="ai-phrase-label">Фраза для повторения</div>
          <div className="ai-phrase-text">{phrase}</div>
          <div className="ai-phrase-actions">
            <button className="ai-action-btn listen" onClick={() => speak(phrase)} disabled={isBlocked}>
              <span>{speakingText === phrase ? "⏹" : "▶"}</span> Прослушать
            </button>
            <button className="ai-action-btn random" onClick={randomPhrase} disabled={isBlocked}>
              🔄 Случайная фраза
            </button>
          </div>
        </div>

        {/* Blocked state */}
        {isBlocked && (
          <div className="ai-blocked-banner">
            <div className="ai-blocked-icon">🔒</div>
            <h3>Лимит бесплатных попыток исчерпан</h3>
            <p>Вы использовали все 5 бесплатных тренировок.<br/>Оформите подписку для безлимитного доступа к ИИ‑тренажеру.</p>
            <button className="auth-submit" onClick={() => navigate("/subscription")} style={{ maxWidth: 320, margin: "0 auto", whiteSpace: "nowrap" }}>
              ⭐ Оформить безлимит — от 1 000 ₽
            </button>
          </div>
        )}

        {/* Loading state */}
        {isLoading && (
          <div style={{ textAlign: "center", marginTop: 20, color: "var(--muted)" }}>
            ⏳ Загрузка...
          </div>
        )}

        {/* Record button — only when not blocked and loaded */}
        {!isBlocked && !isLoading && (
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
        )}

        {!isBlocked && !isLoading && limit && !limit.subscribed && limit.remaining > 0 && (
          <div style={{ textAlign: "center", marginTop: "12px", fontSize: "0.85rem", color: "var(--muted)" }}>
            Осталось бесплатных попыток: <strong>{limit.remaining}</strong> из {limit.max}
          </div>
        )}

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

      {/* ── History panel — now below the main panel ── */}
      <div className="ai-history-panel">
        <div className="ai-section-label">История тренировок</div>
        {history.length === 0 ? (
          <div className="ai-history-empty">
            <span>📊</span>
            <p>После первой тренировки здесь появится история.</p>
          </div>
        ) : (
          <div className="ai-history-list ai-history-horizontal">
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
    </main>
  );
}
