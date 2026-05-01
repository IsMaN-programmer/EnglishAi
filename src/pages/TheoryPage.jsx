import React, { useState, useCallback } from "react";
import { alphabet, sounds, letterRules } from "../data";

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

// ─── Theory progress tracking ─────────────────────────────────────────────────
function getViewed() {
  try { return new Set(JSON.parse(localStorage.getItem("theory_viewed") || "[]")); }
  catch { return new Set(); }
}

function saveViewed(set) {
  localStorage.setItem("theory_viewed", JSON.stringify([...set]));
}

// Total trackable items
const TOTAL_ITEMS = alphabet.length + sounds.vowels.length + sounds.consonants.length;

export function TheoryPage() {
  const [viewed, setViewed] = useState(() => getViewed());

  const markViewed = useCallback((key) => {
    setViewed((prev) => {
      if (prev.has(key)) return prev;
      const next = new Set(prev);
      next.add(key);
      saveViewed(next);
      return next;
    });
  }, []);

  const handleAlphabetClick = (item) => {
    speak(item.audioText);
    markViewed(`alpha:${item.letter}`);
  };

  const handleSoundClick = (item) => {
    speak(item.audioText);
    markViewed(`sound:${item.symbol}`);
  };

  const handleRuleClick = (row) => {
    speak(row.words[0]);
  };

  const progressPct = Math.round((viewed.size / TOTAL_ITEMS) * 100);

  return (
    <main className="theory-page">
      {/* ── Заголовок ──────────────────────────────────────────── */}
      <div className="theory-header">
        <div className="badge">Module 01</div>
        <h1>Теория фонетики</h1>
        <p>Алфавит, транскрипционные знаки, аудио-примеры и правила чтения букв.</p>
        <div className="theory-progress-bar-wrap">
          <div className="theory-progress-info">
            <span>Прогресс изучения</span>
            <span className="theory-progress-pct">{progressPct}%</span>
          </div>
          <div className="theory-progress-track">
            <div className="theory-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <span className="theory-progress-detail">{viewed.size} из {TOTAL_ITEMS} элементов изучено</span>
        </div>
      </div>

      {/* ── 1. Алфавит ─────────────────────────────────────────── */}
      <section className="theory-section">
        <div className="theory-section-title">
          <span className="section-num">01</span>
          <div>
            <h2>Английский алфавит с транскрипцией</h2>
            <p>Нажмите на букву, чтобы прослушать её произношение</p>
          </div>
        </div>
        <div className="alphabet-grid-full">
          {alphabet.map((item) => (
            <button
              key={item.letter}
              type="button"
              className={`alpha-card ${viewed.has(`alpha:${item.letter}`) ? "viewed" : ""}`}
              onClick={() => handleAlphabetClick(item)}
              title={`Нажмите чтобы услышать: ${item.audioText}`}
            >
              {viewed.has(`alpha:${item.letter}`) && <span className="viewed-check">✓</span>}
              <span className="alpha-letter">{item.letter}</span>
              <span className="alpha-trans">{item.transcription}</span>
              <span className="alpha-example">{item.example} 🔊</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── 2. Гласные звуки ───────────────────────────────────── */}
      <section className="theory-section">
        <div className="theory-section-title">
          <span className="section-num">02</span>
          <div>
            <h2>Гласные звуки</h2>
            <p>Монофтонги и дифтонги — {sounds.vowels.length} звука. Нажмите для прослушивания.</p>
          </div>
        </div>
        <div className="sounds-grid">
          {sounds.vowels.map((item) => (
            <button
              key={item.symbol}
              type="button"
              className={`sound-card ${viewed.has(`sound:${item.symbol}`) ? "viewed" : ""}`}
              onClick={() => handleSoundClick(item)}
            >
              {viewed.has(`sound:${item.symbol}`) && <span className="viewed-check">✓</span>}
              <span className="sound-symbol">{item.symbol}</span>
              <span className="sound-word">{item.word}</span>
              <small className="sound-rule">{item.rule}</small>
              <span className="sound-play">🔊</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── 3. Согласные звуки ─────────────────────────────────── */}
      <section className="theory-section">
        <div className="theory-section-title">
          <span className="section-num">03</span>
          <div>
            <h2>Согласные звуки</h2>
            <p>Все согласные фонемы — {sounds.consonants.length} звука. Нажмите для прослушивания.</p>
          </div>
        </div>
        <div className="sounds-grid">
          {sounds.consonants.map((item) => (
            <button
              key={item.symbol}
              type="button"
              className={`sound-card ${viewed.has(`sound:${item.symbol}`) ? "viewed" : ""}`}
              onClick={() => handleSoundClick(item)}
            >
              {viewed.has(`sound:${item.symbol}`) && <span className="viewed-check">✓</span>}
              <span className="sound-symbol">{item.symbol}</span>
              <span className="sound-word">{item.word}</span>
              <small className="sound-rule">{item.rule}</small>
              <span className="sound-play">🔊</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── 4. Правила чтения букв ─────────────────────────────── */}
      <section className="theory-section">
        <div className="theory-section-title">
          <span className="section-num">04</span>
          <div>
            <h2>Правила чтения букв</h2>
            <p>Как читается каждая буква в разных позициях. Нажмите на пример для прослушивания.</p>
          </div>
        </div>

        <div className="rules-group">
          <h3 className="rules-group-label">Гласные буквы</h3>
          <div className="rules-grid">
            {letterRules.vowels.map((block) => (
              <div className="rule-card" key={block.letter}>
                <div className="rule-card-letter">{block.letter}</div>
                <div className="rule-card-rows">
                  {block.rows.map((row) => (
                    <button
                      key={`${block.letter}-${row.rule}`}
                      type="button"
                      className="rule-row"
                      onClick={() => handleRuleClick(row)}
                    >
                      <span className="rule-name">{row.rule}</span>
                      <span className="rule-trans">{row.transcription}</span>
                      <span className="rule-words">{row.words.join(", ")} 🔊</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rules-group">
          <h3 className="rules-group-label">Согласные буквы</h3>
          <div className="rules-grid">
            {letterRules.consonants.map((block) => (
              <div className="rule-card" key={block.letter}>
                <div className="rule-card-letter">{block.letter}</div>
                <div className="rule-card-rows">
                  {block.rows.map((row) => (
                    <button
                      key={`${block.letter}-${row.rule}`}
                      type="button"
                      className="rule-row"
                      onClick={() => handleRuleClick(row)}
                    >
                      <span className="rule-name">{row.rule}</span>
                      <span className="rule-trans">{row.transcription}</span>
                      <span className="rule-words">{row.words.join(", ")} 🔊</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
