import React, { useState, useEffect, useRef } from "react";

import { getAdminSettings, saveAdminSettings } from "../settings";
import { DatabaseManager } from "../components/DatabaseManager";

const ADMIN_LOGIN = "admin";
const ADMIN_PASSWORD = "55895126";

function getStats() {
  const users = (() => { try { return JSON.parse(localStorage.getItem("phonetics_users") || "[]"); } catch { return []; } })();
  const tests = (() => { try { return JSON.parse(localStorage.getItem("practice_results") || "[]"); } catch { return []; } })();
  const trainings = (() => { try { return JSON.parse(localStorage.getItem("ai_results") || "[]"); } catch { return []; } })();
  return { usersCount: users.length, testsCount: tests.length, trainingsCount: trainings.length };
}

// ── Auto-resize textarea ──────────────────────────────────────────────────────
function AutoTextarea({ value, onChange, ...props }) {
  const ref = useRef();
  useEffect(() => {
    if (ref.current) {
      ref.current.style.height = "auto";
      ref.current.style.height = ref.current.scrollHeight + "px";
    }
  }, [value]);
  return (
    <textarea
      ref={ref}
      className="admin-textarea"
      value={value}
      onChange={onChange}
      {...props}
    />
  );
}

// ── Tabs configuration ────────────────────────────────────────────────────────
const TABS = [
  { key: "stats", icon: "📊", label: "Статистика" },
  { key: "socials", icon: "🔗", label: "Соц. сети" },
  { key: "hero", icon: "🏠", label: "Главная (Hero)" },
  { key: "about", icon: "ℹ️", label: "О проекте" },
  { key: "cta", icon: "📢", label: "CTA блок" },
  { key: "pages", icon: "📄", label: "Страницы" },
  { key: "footer", icon: "🦶", label: "Footer" },
  { key: "db", icon: "🗄️", label: "База Данных" },
];

export function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [stats, setStats] = useState(getStats());
  const [settings, setSettings] = useState(getAdminSettings());
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState("stats");

  useEffect(() => {
    const iv = setInterval(() => setStats(getStats()), 5000);
    return () => clearInterval(iv);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    if (login === ADMIN_LOGIN && password === ADMIN_PASSWORD) {
      setAuthed(true);
    } else {
      setError("Неверный логин или пароль");
    }
  };

  const handleSave = () => {
    saveAdminSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  // Helper to update nested settings
  const upd = (section, key, value) => {
    setSettings(prev => ({ ...prev, [section]: { ...prev[section], [key]: value } }));
  };

  // ── Login screen ──────────────────────────────────────────────────────────
  if (!authed) {
    return (
      <main className="admin-login-page">
        <div className="admin-login-card">
          <div className="admin-login-icon">🔐</div>
          <h1>Админ панель</h1>
          <p>Введите логин и пароль для доступа</p>
          <form onSubmit={handleLogin} className="admin-login-form">
            <div className="auth-field">
              <label>Логин</label>
              <input type="text" value={login} onChange={(e) => setLogin(e.target.value)} placeholder="admin" autoFocus />
            </div>
            <div className="auth-field">
              <label>Пароль</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            {error && <p className="auth-error">{error}</p>}
            <button type="submit" className="auth-submit">Войти</button>
          </form>
        </div>
      </main>
    );
  }

  // ── Dashboard panels ──────────────────────────────────────────────────────
  const panels = {
    stats: (
      <div className="admin-panel-content">
        <h2>📊 Статистика платформы</h2>
        <p className="admin-panel-desc">Агрегированные данные по всем пользователям.</p>
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="admin-stat-icon">👥</div>
            <div className="admin-stat-val">{stats.usersCount}</div>
            <div className="admin-stat-label">Пользователей</div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-icon">📝</div>
            <div className="admin-stat-val">{stats.testsCount}</div>
            <div className="admin-stat-label">Тестов решено</div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-icon">🎙</div>
            <div className="admin-stat-val">{stats.trainingsCount}</div>
            <div className="admin-stat-label">Тренировок ИИ</div>
          </div>
        </div>
      </div>
    ),

    socials: (
      <div className="admin-panel-content">
        <h2>🔗 Ссылки на соц. сети</h2>
        <p className="admin-panel-desc">Отображаются в Footer сайта.</p>
        <div className="admin-form-stack">
          {settings.socials.map((social, index) => (
            <div key={social.id} className="admin-form-grid-2" style={{ alignItems: 'flex-end', background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '16px' }}>
              <div className="admin-field">
                <label>Иконка</label>
                <select 
                  className="admin-textarea" 
                  value={social.icon} 
                  onChange={(e) => {
                    const newSocials = [...settings.socials];
                    newSocials[index].icon = e.target.value;
                    setSettings({...settings, socials: newSocials});
                  }}
                  style={{ height: '42px', minHeight: 'auto', padding: '0 14px' }}
                >
                  <option value="github">GitHub</option>
                  <option value="twitter">Twitter / X</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="telegram">Telegram</option>
                  <option value="instagram">Instagram</option>
                  <option value="youtube">YouTube</option>
                  <option value="facebook">Facebook</option>
                  <option value="globe">Globe (Сайт)</option>
                </select>
              </div>
              <div className="admin-field">
                <label>Платформа</label>
                <input 
                  type="text" 
                  value={social.platform} 
                  onChange={(e) => {
                    const newSocials = [...settings.socials];
                    newSocials[index].platform = e.target.value;
                    setSettings({...settings, socials: newSocials});
                  }} 
                  placeholder="Например: Telegram"
                />
              </div>
              <div className="admin-field" style={{ gridColumn: '1 / -1' }}>
                <label>Ссылка (URL)</label>
                <input 
                  type="url" 
                  value={social.url} 
                  onChange={(e) => {
                    const newSocials = [...settings.socials];
                    newSocials[index].url = e.target.value;
                    setSettings({...settings, socials: newSocials});
                  }} 
                  placeholder="https://..."
                />
              </div>
              <div style={{ gridColumn: '1 / -1', textAlign: 'right' }}>
                <button 
                  className="admin-tab-btn" 
                  style={{ color: '#ff4d4d', display: 'inline-block', width: 'auto', padding: '8px 12px', background: 'rgba(255,77,77,0.1)' }}
                  onClick={() => {
                    const newSocials = settings.socials.filter((_, i) => i !== index);
                    setSettings({...settings, socials: newSocials});
                  }}
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}
          <button 
            className="admin-save-fab" 
            style={{ alignSelf: 'flex-start', background: 'rgba(83,244,255,0.1)', color: 'var(--cyan)', boxShadow: 'none' }}
            onClick={() => {
              setSettings({
                ...settings, 
                socials: [...settings.socials, { id: Date.now().toString(), platform: "New Platform", url: "", icon: "globe" }]
              });
            }}
          >
            + Добавить соц. сеть
          </button>
        </div>
      </div>
    ),

    hero: (
      <div className="admin-panel-content">
        <h2>🏠 Главная страница — Hero</h2>
        <p className="admin-panel-desc">Верхний блок главной страницы с заголовком и описанием.</p>
        <div className="admin-form-stack">
          <div className="admin-field">
            <label>Badge (метка)</label>
            <input type="text" value={settings.hero.badge} onChange={(e) => upd("hero", "badge", e.target.value)} />
          </div>
          <div className="admin-field">
            <label>Заголовок H1</label>
            <AutoTextarea value={settings.hero.title} onChange={(e) => upd("hero", "title", e.target.value)} />
          </div>
          <div className="admin-field">
            <label>Подзаголовок</label>
            <AutoTextarea value={settings.hero.subtitle} onChange={(e) => upd("hero", "subtitle", e.target.value)} />
          </div>
        </div>
      </div>
    ),

    about: (
      <div className="admin-panel-content">
        <h2>ℹ️ Секция «Как это работает?»</h2>
        <p className="admin-panel-desc">Блок с описанием и 3 шагами на главной странице.</p>
        <div className="admin-form-stack">
          <div className="admin-form-grid-2">
            <div className="admin-field">
              <label>Заголовок секции</label>
              <input type="text" value={settings.about.title} onChange={(e) => upd("about", "title", e.target.value)} />
            </div>
          </div>
          <div className="admin-field">
            <label>Описание секции</label>
            <AutoTextarea value={settings.about.description} onChange={(e) => upd("about", "description", e.target.value)} />
          </div>
          <div className="admin-divider" />
          <div className="admin-form-grid-2">
            <div className="admin-field">
              <label>Шаг 1 — Заголовок</label>
              <input type="text" value={settings.about.step1title} onChange={(e) => upd("about", "step1title", e.target.value)} />
            </div>
            <div className="admin-field">
              <label>Шаг 1 — Описание</label>
              <AutoTextarea value={settings.about.step1text} onChange={(e) => upd("about", "step1text", e.target.value)} />
            </div>
            <div className="admin-field">
              <label>Шаг 2 — Заголовок</label>
              <input type="text" value={settings.about.step2title} onChange={(e) => upd("about", "step2title", e.target.value)} />
            </div>
            <div className="admin-field">
              <label>Шаг 2 — Описание</label>
              <AutoTextarea value={settings.about.step2text} onChange={(e) => upd("about", "step2text", e.target.value)} />
            </div>
            <div className="admin-field">
              <label>Шаг 3 — Заголовок</label>
              <input type="text" value={settings.about.step3title} onChange={(e) => upd("about", "step3title", e.target.value)} />
            </div>
            <div className="admin-field">
              <label>Шаг 3 — Описание</label>
              <AutoTextarea value={settings.about.step3text} onChange={(e) => upd("about", "step3text", e.target.value)} />
            </div>
          </div>
        </div>
      </div>
    ),

    cta: (
      <div className="admin-panel-content">
        <h2>📢 CTA блок</h2>
        <p className="admin-panel-desc">Нижний призыв к действию на главной странице.</p>
        <div className="admin-form-stack">
          <div className="admin-field">
            <label>Заголовок</label>
            <input type="text" value={settings.cta.title} onChange={(e) => upd("cta", "title", e.target.value)} />
          </div>
          <div className="admin-field">
            <label>Подзаголовок</label>
            <AutoTextarea value={settings.cta.subtitle} onChange={(e) => upd("cta", "subtitle", e.target.value)} />
          </div>
        </div>
      </div>
    ),

    pages: (
      <div className="admin-panel-content">
        <h2>📄 Заголовки страниц</h2>
        <p className="admin-panel-desc">Настройте заголовки и описания внутренних страниц.</p>
        <div className="admin-form-stack">
          <div className="admin-divider-label">Теория</div>
          <div className="admin-form-grid-2">
            <div className="admin-field">
              <label>Заголовок</label>
              <input type="text" value={settings.pages.theoryTitle} onChange={(e) => upd("pages", "theoryTitle", e.target.value)} />
            </div>
            <div className="admin-field">
              <label>Подзаголовок</label>
              <AutoTextarea value={settings.pages.theorySubtitle} onChange={(e) => upd("pages", "theorySubtitle", e.target.value)} />
            </div>
          </div>
          <div className="admin-divider-label">Практика</div>
          <div className="admin-form-grid-2">
            <div className="admin-field">
              <label>Заголовок</label>
              <input type="text" value={settings.pages.practiceTitle} onChange={(e) => upd("pages", "practiceTitle", e.target.value)} />
            </div>
            <div className="admin-field">
              <label>Подзаголовок</label>
              <AutoTextarea value={settings.pages.practiceSubtitle} onChange={(e) => upd("pages", "practiceSubtitle", e.target.value)} />
            </div>
          </div>
          <div className="admin-divider-label">ИИ-тренажёр</div>
          <div className="admin-form-grid-2">
            <div className="admin-field">
              <label>Заголовок</label>
              <input type="text" value={settings.pages.aiTitle} onChange={(e) => upd("pages", "aiTitle", e.target.value)} />
            </div>
            <div className="admin-field">
              <label>Подзаголовок</label>
              <AutoTextarea value={settings.pages.aiSubtitle} onChange={(e) => upd("pages", "aiSubtitle", e.target.value)} />
            </div>
          </div>
        </div>
      </div>
    ),

    footer: (
      <div className="admin-panel-content">
        <h2>🦶 Footer</h2>
        <p className="admin-panel-desc">Нижний колонтитул сайта.</p>
        <div className="admin-form-stack">
          <div className="admin-field">
            <label>Описание (под логотипом)</label>
            <AutoTextarea value={settings.footer.about} onChange={(e) => upd("footer", "about", e.target.value)} />
          </div>
          <div className="admin-form-grid-2">
            <div className="admin-field">
              <label>Копирайт</label>
              <input type="text" value={settings.footer.copyright} onChange={(e) => upd("footer", "copyright", e.target.value)} />
            </div>
            <div className="admin-field">
              <label>Слоган</label>
              <input type="text" value={settings.footer.tagline} onChange={(e) => upd("footer", "tagline", e.target.value)} />
            </div>
          </div>
        </div>
      </div>
    ),

    db: <DatabaseManager />
  };

  return (
    <main className="admin-dashboard-wrap">
      <div className="admin-top-bar">
        <h1>🛡 Админ панель</h1>
        <button className={`admin-save-fab ${saved ? "saved" : ""}`} onClick={handleSave}>
          {saved ? "✅ Сохранено!" : "💾 Сохранить"}
        </button>
      </div>

      <div className="admin-layout">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          {TABS.map(tab => (
            <button
              key={tab.key}
              className={`admin-tab-btn ${activeTab === tab.key ? "active" : ""}`}
              onClick={() => setActiveTab(tab.key)}
            >
              <span className="admin-tab-icon">{tab.icon}</span>
              <span className="admin-tab-label">{tab.label}</span>
            </button>
          ))}
        </aside>

        {/* Main content */}
        <section className="admin-main">
          {panels[activeTab]}
        </section>
      </div>
    </main>
  );
}