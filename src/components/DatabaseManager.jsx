import React, { useState, useEffect } from "react";
import { useSpeech } from "../hooks/useSpeech";
import { practiceTests } from "../data";

export function DatabaseManager() {
  const [tab, setTab] = useState("practice"); // "practice" | "ai"
  const { speak, speakingText } = useSpeech();
  
  // Custom Data States
  const [customPractice, setCustomPractice] = useState([]);
  const [customAi, setCustomAi] = useState({});

  useEffect(() => {
    try {
      setCustomPractice(JSON.parse(localStorage.getItem("custom_practice_tests") || "[]"));
      setCustomAi(JSON.parse(localStorage.getItem("custom_ai_items") || "{}"));
    } catch {}
  }, []);

  // Practice Form
  const [practWord, setPractWord] = useState("");
  const [practTrans, setPractTrans] = useState("");

  // AI Form
  const [aiCat, setAiCat] = useState("Слова");
  const [aiLvl, setAiLvl] = useState("Начальный");
  const [aiText, setAiText] = useState("");

  const savePractice = (newData) => {
    localStorage.setItem("custom_practice_tests", JSON.stringify(newData));
    setCustomPractice(newData);
  };

  const saveAi = (newData) => {
    localStorage.setItem("custom_ai_items", JSON.stringify(newData));
    setCustomAi(newData);
  };

  const handleAddPractice = (e) => {
    e.preventDefault();
    if (!practWord || !practTrans) return;

    // Pick 3 random wrong answers from data.js
    const allTrans = practiceTests.filter(t => t.type.includes("ранскрипция")).flatMap(t => t.answers);
    const uniqueTrans = [...new Set(allTrans)].filter(t => t !== practTrans);
    const shuffled = uniqueTrans.sort(() => Math.random() - 0.5);
    const wrongAnswers = shuffled.slice(0, 3);
    
    const answers = [practTrans, ...wrongAnswers].sort(() => Math.random() - 0.5);

    const newItem = {
      type: "Слово → транскрипция",
      prompt: `Слово: ${practWord}`,
      audioText: practWord,
      question: "Выберите верную транскрипцию",
      answers: answers,
      correct: practTrans,
      id: Date.now()
    };

    savePractice([...customPractice, newItem]);
    setPractWord("");
    setPractTrans("");
  };

  const handleAddAi = (e) => {
    e.preventDefault();
    if (!aiText) return;

    const currentCat = customAi[aiCat] || {};
    const currentLvl = currentCat[aiLvl] || [];
    
    const newData = {
      ...customAi,
      [aiCat]: {
        ...currentCat,
        [aiLvl]: [...currentLvl, aiText]
      }
    };

    saveAi(newData);
    setAiText("");
  };

  const removePractice = (id) => {
    savePractice(customPractice.filter(t => t.id !== id));
  };

  const removeAi = (cat, lvl, text) => {
    const newData = { ...customAi };
    newData[cat][lvl] = newData[cat][lvl].filter(t => t !== text);
    saveAi(newData);
  };

  return (
    <div className="admin-panel-content">
      <h2>🗄️ Управление Базой Данных</h2>
      <p className="admin-panel-desc">Добавляйте свои слова, тесты и фразы. Они сразу появятся в тренажерах.</p>
      
      <div className="admin-tabs" style={{ marginBottom: "20px" }}>
        <button className={tab === "practice" ? "active" : ""} onClick={() => setTab("practice")}>Для Практики</button>
        <button className={tab === "ai" ? "active" : ""} onClick={() => setTab("ai")}>Для ИИ Тренажера</button>
      </div>

      {tab === "practice" && (
        <div className="db-section">
          <form onSubmit={handleAddPractice} className="admin-form-grid-2" style={{ background: "rgba(255,255,255,0.02)", padding: "16px", borderRadius: "16px", marginBottom: "24px" }}>
            <div className="admin-field">
              <label>Слово на английском</label>
              <input value={practWord} onChange={e => setPractWord(e.target.value)} placeholder="apple" required />
            </div>
            <div className="admin-field">
              <label>Транскрипция</label>
              <input value={practTrans} onChange={e => setPractTrans(e.target.value)} placeholder="/ˈæpəl/" required />
            </div>
            <button type="submit" className="auth-submit" style={{ gridColumn: "1 / -1", maxWidth: "200px", alignSelf: "center", justifySelf: "center" }}>+ Добавить тест</button>
          </form>

          <h3>Добавленные тесты Практики:</h3>
          {customPractice.length === 0 ? <p className="admin-panel-desc">Вы еще не добавили ни одного теста.</p> : (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {customPractice.map(t => (
                <div key={t.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,0.05)", padding: "10px 16px", borderRadius: "8px" }}>
                  <div>
                    <strong>{t.audioText}</strong> — {t.correct}
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button type="button" onClick={() => speak(t.audioText)} style={{ background: "transparent", border: "1px solid var(--border)", color: "var(--cyan)", borderRadius: "6px", padding: "4px 8px" }}>
                      {speakingText === t.audioText ? "⏹" : "▶"}
                    </button>
                    <button type="button" onClick={() => removePractice(t.id)} style={{ background: "transparent", border: "1px solid #ff4444", color: "#ff4444", borderRadius: "6px", padding: "4px 8px" }}>Удалить</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "ai" && (
        <div className="db-section">
          <form onSubmit={handleAddAi} className="admin-form-stack" style={{ background: "rgba(255,255,255,0.02)", padding: "16px", borderRadius: "16px", marginBottom: "24px" }}>
            <div className="admin-form-grid-2">
              <div className="admin-field">
                <label>Категория</label>
                <select className="admin-textarea" value={aiCat} onChange={e => setAiCat(e.target.value)} style={{ height: '42px', padding: '0 14px' }}>
                  <option value="Слова">Слова</option>
                  <option value="Словосочетания">Словосочетания</option>
                  <option value="Предложения">Предложения</option>
                </select>
              </div>
              <div className="admin-field">
                <label>Уровень</label>
                <select className="admin-textarea" value={aiLvl} onChange={e => setAiLvl(e.target.value)} style={{ height: '42px', padding: '0 14px' }}>
                  <option value="Начальный">Начальный</option>
                  <option value="Средний">Средний</option>
                  <option value="Продвинутый">Продвинутый</option>
                </select>
              </div>
            </div>
            <div className="admin-field">
              <label>Текст (Слово/Фраза)</label>
              <input value={aiText} onChange={e => setAiText(e.target.value)} placeholder="Введите текст..." required />
            </div>
            <button type="submit" className="auth-submit" style={{ maxWidth: "200px", alignSelf: "center" }}>+ Добавить</button>
          </form>

          <h3>Добавленные элементы ИИ:</h3>
          {Object.keys(customAi).length === 0 ? <p className="admin-panel-desc">Вы еще не добавили ни одной фразы.</p> : (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {Object.keys(customAi).map(cat => (
                Object.keys(customAi[cat]).map(lvl => (
                  customAi[cat][lvl].map((text, idx) => (
                    <div key={`${cat}-${lvl}-${idx}`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,0.05)", padding: "10px 16px", borderRadius: "8px" }}>
                      <div>
                        <span style={{ color: "var(--cyan)", fontSize: "0.8rem", marginRight: "8px" }}>[{cat} • {lvl}]</span>
                        <strong>{text}</strong>
                      </div>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button type="button" onClick={() => speak(text)} style={{ background: "transparent", border: "1px solid var(--border)", color: "var(--cyan)", borderRadius: "6px", padding: "4px 8px" }}>
                          {speakingText === text ? "⏹" : "▶"}
                        </button>
                        <button type="button" onClick={() => removeAi(cat, lvl, text)} style={{ background: "transparent", border: "1px solid #ff4444", color: "#ff4444", borderRadius: "6px", padding: "4px 8px" }}>Удалить</button>
                      </div>
                    </div>
                  ))
                ))
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
