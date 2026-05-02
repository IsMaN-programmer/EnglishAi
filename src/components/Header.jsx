import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

// ─── Helpers for multi-user localStorage ───────────────────────────────────────
function getAllUsers() {
  try { return JSON.parse(localStorage.getItem("phonetics_users") || "[]"); }
  catch { return []; }
}
function saveAllUsers(arr) {
  localStorage.setItem("phonetics_users", JSON.stringify(arr));
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ─── Auth Modal ────────────────────────────────────────────────────────────────
function AuthModal({ onClose, onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [error, setError] = useState("");
  const fileRef = useRef();
  const overlayRef = useRef();

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatar(file);
    const reader = new FileReader();
    reader.onload = (ev) => setAvatarPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (mode === "login") {
      if (!form.email || !form.password) { setError("Заполните все поля"); return; }
      const users = getAllUsers();
      const found = users.find(u => u.email === form.email && u.password === form.password);
      if (!found) { setError("Неверный email или пароль"); return; }
      // Store current session
      const sessionUser = { name: found.name, email: found.email, avatar: found.avatar };
      localStorage.setItem("phonetics_user", JSON.stringify(sessionUser));
      onLogin(sessionUser);
      onClose();
    } else {
      // Register
      if (!form.name || !form.email || !form.password) { setError("Заполните все поля"); return; }
      if (!isValidEmail(form.email)) { setError("Введите корректный email (например, user@mail.com)"); return; }

      const users = getAllUsers();
      if (users.some(u => u.email === form.email)) {
        setError("Этот email уже зарегистрирован. Попробуйте войти.");
        return;
      }

      const newUser = { name: form.name, email: form.email, password: form.password, avatar: avatarPreview };
      users.push(newUser);
      saveAllUsers(users);

      const sessionUser = { name: newUser.name, email: newUser.email, avatar: newUser.avatar };
      localStorage.setItem("phonetics_user", JSON.stringify(sessionUser));
      onLogin(sessionUser);
      onClose();
    }
  };

  return (
    <div className="auth-overlay" ref={overlayRef} onClick={handleOverlayClick} role="dialog" aria-modal="true">
      <div className="auth-modal">
        <button className="auth-close" onClick={onClose} aria-label="Закрыть">✕</button>
        <div className="auth-tabs">
          <button className={`auth-tab ${mode === "login" ? "active" : ""}`} onClick={() => { setMode("login"); setError(""); }}>Войти</button>
          <button className={`auth-tab ${mode === "register" ? "active" : ""}`} onClick={() => { setMode("register"); setError(""); }}>Создать аккаунт</button>
        </div>
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-title">
            <div className="auth-icon">{mode === "login" ? "🔑" : "✨"}</div>
            <h2>{mode === "login" ? "Добро пожаловать" : "Создать аккаунт"}</h2>
            <p>{mode === "login" ? "Войдите, чтобы продолжить обучение" : "Начните свой путь к идеальному произношению"}</p>
          </div>
          {mode === "register" && (
            <div className="avatar-upload-area" onClick={() => fileRef.current.click()}>
              {avatarPreview ? (
                <img src={avatarPreview} alt="Аватар" className="avatar-preview-img" />
              ) : (
                <div className="avatar-placeholder"><span>📷</span><small>Фото профиля</small></div>
              )}
              <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleAvatarChange} />
            </div>
          )}
          {mode === "register" && (
            <div className="auth-field">
              <label htmlFor="auth-name">Ваше имя</label>
              <input id="auth-name" type="text" placeholder="Иван Иванов" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
          )}
          <div className="auth-field">
            <label htmlFor="auth-email">Email</label>
            <input id="auth-email" type="email" placeholder="example@mail.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="auth-field">
            <label htmlFor="auth-password">Пароль</label>
            <input id="auth-password" type="password" placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="auth-submit">{mode === "login" ? "Войти" : "Создать аккаунт"}</button>
          <p className="auth-switch">
            {mode === "login" ? "Нет аккаунта? " : "Уже есть аккаунт? "}
            <button type="button" className="auth-switch-btn" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>
              {mode === "login" ? "Создать" : "Войти"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

// ─── Profile Dropdown ──────────────────────────────────────────────────────────
function ProfileMenu({ user, onLogout, onUserUpdate, isSubscribed }) {
  const [open, setOpen] = useState(false);
  const [activePanel, setActivePanel] = useState(null);
  const menuRef = useRef();

  // Editable profile state
  const [editName, setEditName] = useState(user.name || "");
  const [editEmail, setEditEmail] = useState(user.email || "");
  const [editAvatar, setEditAvatar] = useState(user.avatar || null);
  const [editMsg, setEditMsg] = useState("");
  const editFileRef = useRef();

  useEffect(() => {
    setEditName(user.name || "");
    setEditEmail(user.email || "");
    setEditAvatar(user.avatar || null);
  }, [user]);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) { setOpen(false); setActivePanel(null); }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Load real results from localStorage
  const practiceResults = JSON.parse(localStorage.getItem("practice_results") || "[]");
  const aiResults = JSON.parse(localStorage.getItem("ai_results") || "[]");
  const theoryViewed = (() => {
    try { return JSON.parse(localStorage.getItem("theory_viewed") || "[]").length; }
    catch { return 0; }
  })();
  const TOTAL_THEORY = 70; // 26 alphabet + 20 vowels + 24 consonants

  const totalSessions = practiceResults.length + aiResults.length;
  const avgAiScore = aiResults.length > 0
    ? Math.round(aiResults.reduce((s, r) => s + (r.score || 0), 0) / aiResults.length * 10) / 10
    : "—";
  const avgPractice = practiceResults.length > 0
    ? Math.round(practiceResults.reduce((s, r) => s + (r.pct || 0), 0) / practiceResults.length)
    : "—";
  const theoryPct = Math.round((theoryViewed / TOTAL_THEORY) * 100);

  const handleEditAvatar = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setEditAvatar(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = () => {
    setEditMsg("");
    if (!editName.trim()) { setEditMsg("Имя не может быть пустым"); return; }
    if (!isValidEmail(editEmail)) { setEditMsg("Введите корректный email"); return; }

    // Check if email is taken by another user
    const users = getAllUsers();
    const otherUser = users.find(u => u.email === editEmail && u.email !== user.email);
    if (otherUser) { setEditMsg("Этот email уже занят другим пользователем"); return; }

    // Update in users array
    const idx = users.findIndex(u => u.email === user.email);
    if (idx !== -1) {
      users[idx].name = editName.trim();
      users[idx].email = editEmail.trim();
      users[idx].avatar = editAvatar;
      saveAllUsers(users);
    }

    // Update session
    const updatedUser = { name: editName.trim(), email: editEmail.trim(), avatar: editAvatar };
    localStorage.setItem("phonetics_user", JSON.stringify(updatedUser));
    onUserUpdate(updatedUser);
    setEditMsg("✅ Сохранено!");
    setTimeout(() => setEditMsg(""), 2000);
  };

  const panels = {
    profile: (
      <div className="profile-panel">
        <div className="profile-edit-avatar-wrap" onClick={() => editFileRef.current?.click()}>
          {editAvatar ? (
            <img src={editAvatar} alt="Аватар" className="profile-edit-avatar-img" />
          ) : (
            <span className="profile-edit-avatar-letter">{editName?.[0]?.toUpperCase() || "U"}</span>
          )}
          <span className="profile-edit-avatar-overlay">📷</span>
          <input ref={editFileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleEditAvatar} />
        </div>
        <div className="auth-field" style={{ gap: 4 }}>
          <label style={{ fontSize: "0.78rem", color: "var(--muted)" }}>Имя</label>
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            style={{ padding: "8px 10px", border: "1px solid rgba(163,240,255,0.2)", borderRadius: "10px", background: "rgba(2,11,23,0.8)", color: "var(--white)", fontSize: "0.88rem", fontFamily: "inherit", outline: "none" }}
          />
        </div>
        <div className="auth-field" style={{ gap: 4 }}>
          <label style={{ fontSize: "0.78rem", color: "var(--muted)" }}>Email</label>
          <input
            type="email"
            value={editEmail}
            onChange={(e) => setEditEmail(e.target.value)}
            style={{ padding: "8px 10px", border: "1px solid rgba(163,240,255,0.2)", borderRadius: "10px", background: "rgba(2,11,23,0.8)", color: "var(--white)", fontSize: "0.88rem", fontFamily: "inherit", outline: "none" }}
          />
        </div>
        {editMsg && <p style={{ margin: 0, fontSize: "0.8rem", color: editMsg.startsWith("✅") ? "#3dff8f" : "#ff7b7b", textAlign: "center" }}>{editMsg}</p>}
        <button
          type="button"
          onClick={handleSaveProfile}
          style={{ padding: "9px", border: "none", borderRadius: "10px", background: "linear-gradient(135deg, var(--cyan), #6ba6ff)", color: "#001424", fontSize: "0.85rem", fontWeight: 800, fontFamily: "inherit", cursor: "pointer", transition: "all 0.2s ease" }}
        >
          Сохранить
        </button>
      </div>
    ),
    settings: (
      <div className="profile-panel">
        <h4 className="panel-sub-title">Настройки</h4>
        <div className="settings-row">
          <span>Язык интерфейса</span>
          <select className="settings-select"><option>Русский</option><option>English</option></select>
        </div>
        <div className="settings-row">
          <span>Уведомления</span>
          <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="toggle-knob" /></label>
        </div>
        <div className="settings-row">
          <span>Автовоспроизведение</span>
          <label className="toggle-switch"><input type="checkbox" /><span className="toggle-knob" /></label>
        </div>
      </div>
    ),
    progress: (
      <div className="profile-panel">
        <h4 className="panel-sub-title">Прогресс</h4>
        {theoryViewed === 0 && practiceResults.length === 0 && aiResults.length === 0 ? (
          <p style={{ color: "var(--muted)", fontSize: "0.85rem", margin: 0 }}>Пройдите теорию, тесты и ИИ-тренировки, чтобы увидеть прогресс.</p>
        ) : (
          <>
            {/* Theory progress */}
            <div className="progress-item">
              <div className="progress-item-top"><span>📖 Теория</span><span style={{ color: "#3dff8f" }}>{theoryPct}%</span></div>
              <div className="progress-bar-track"><div className="progress-bar-fill" style={{ width: `${theoryPct}%`, background: "linear-gradient(90deg, #3dff8f, #53f4ff)" }} /></div>
              <div className="progress-item-sub">{theoryViewed} из {TOTAL_THEORY} звуков изучено</div>
            </div>

            {/* Practice average */}
            <div className="progress-item">
              <div className="progress-item-top"><span>📝 Практика (среднее)</span><span>{typeof avgPractice === "number" ? avgPractice + "%" : avgPractice}</span></div>
              <div className="progress-bar-track"><div className="progress-bar-fill" style={{ width: `${typeof avgPractice === "number" ? avgPractice : 0}%` }} /></div>
              <div className="progress-item-sub">{practiceResults.length} {practiceResults.length === 1 ? "тест" : practiceResults.length < 5 ? "теста" : "тестов"} пройдено</div>
            </div>

            {/* AI pronunciation average */}
            <div className="progress-item">
              <div className="progress-item-top"><span>🎙 Произношение (среднее)</span><span>{avgAiScore}/10</span></div>
              <div className="progress-bar-track"><div className="progress-bar-fill" style={{ width: `${typeof avgAiScore === "number" ? avgAiScore * 10 : 0}%`, background: "linear-gradient(90deg, #53f4ff, #6ba6ff)" }} /></div>
              <div className="progress-item-sub">{aiResults.length} {aiResults.length === 1 ? "тренировка" : aiResults.length < 5 ? "тренировки" : "тренировок"}</div>
            </div>
          </>
        )}
      </div>
    ),
  };

  return (
    <div className="profile-menu-wrap" ref={menuRef}>
      <button className="profile-avatar-btn" onClick={() => { setOpen((o) => !o); setActivePanel(null); }} aria-label="Меню профиля">
        {user.avatar ? <img src={user.avatar} alt={user.name} className="profile-avatar-img" /> : <span className="profile-avatar-letter">{user.name?.[0]?.toUpperCase() || "U"}</span>}
        <span className="profile-avatar-dot" />
        {isSubscribed && <span className="profile-star-badge">⭐</span>}
      </button>
      {open && (
        <div className="profile-dropdown">
          <div className="profile-dropdown-header">
            <div className="pd-avatar">
              {user.avatar ? <img src={user.avatar} alt={user.name} /> : <span>{user.name?.[0]?.toUpperCase() || "U"}</span>}
            </div>
            <div><div className="pd-name">{user.name || "Пользователь"}{isSubscribed && <span style={{ marginLeft: 6, fontSize: "0.75rem", color: "#ffd966" }}>⭐ PRO</span>}</div><div className="pd-email">{user.email}</div></div>
          </div>
          <div className="profile-dropdown-actions">
            {[["profile","👤","Профиль"],["settings","⚙️","Настройки"],["progress","📈","Прогресс"]].map(([key, icon, label]) => (
              <button key={key} className={`pd-action ${activePanel === key ? "active" : ""}`} onClick={() => setActivePanel(activePanel === key ? null : key)}>
                <span className="pd-action-icon">{icon}</span> {label}
              </button>
            ))}
          </div>
          {activePanel && <div className="profile-dropdown-panel">{panels[activePanel]}</div>}
          <div className="profile-dropdown-footer">
            <button className="pd-logout" onClick={onLogout}>Выйти</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Header ────────────────────────────────────────────────────────────────────
export function Header() {
  const location = useLocation();
  const [showAuth, setShowAuth] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("phonetics_user") || "null"); } catch { return null; }
  });
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Check subscription status
  useEffect(() => {
    async function checkSub() {
      try {
        const { default: fpLib } = await import("@fingerprintjs/fingerprintjs");
        const fp = await fpLib.load();
        const result = await fp.get();
        const res = await fetch(`/api/ai-limit?deviceId=${result.visitorId}`);
        if (res.ok) {
          const data = await res.json();
          setIsSubscribed(data.subscribed === true);
        }
      } catch {}
    }
    checkSub();
  }, [user]);

  const links = [
    ["/", "Главная"],
    ["/theory", "Теория"],
    ["/practice", "Практика"],
    ["/ai", "ИИ‑тренажёр"],
    ["/subscription", "⭐ Подписка"],
  ];

  // Check if the subscription link should highlight as "pro"
  const isSubLink = (path) => path === "/subscription";

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleLogin = (userData) => setUser(userData);
  const handleLogout = () => { setUser(null); localStorage.removeItem("phonetics_user"); };
  const handleUserUpdate = (updatedUser) => setUser(updatedUser);

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Phonetics Lab">
          <span className="brand-mark">θ</span>
          <span>
            <strong>Phonetics Lab</strong>
            <small>English AI Trainer</small>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="main-nav" aria-label="Главная навигация">
          {links.map(([path, label]) => (
            <Link className={`${location.pathname === path ? "active" : ""} ${isSubLink(path) ? "nav-pro" : ""}`} key={path} to={path}>{label}</Link>
          ))}
        </nav>

        {/* Desktop right side */}
        <div className="header-right">
          {user ? (
            <ProfileMenu user={user} onLogout={handleLogout} onUserUpdate={handleUserUpdate} isSubscribed={isSubscribed} />
          ) : (
            <button className="header-cta" id="header-login-btn" onClick={() => setShowAuth(true)}>Вход</button>
          )}

          {/* Burger button — mobile only */}
          <button
            className={`burger-btn ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMenuOpen(false)}>
          <nav className="mobile-menu" onClick={(e) => e.stopPropagation()} aria-label="Мобильное меню">
            <div className="mobile-menu-header">
              <span className="brand-mark" style={{ width: 36, height: 36, fontSize: "1rem" }}>θ</span>
              <span style={{ fontWeight: 900 }}>Phonetics Lab</span>
              <button className="mobile-menu-close" onClick={() => setMenuOpen(false)} aria-label="Закрыть">✕</button>
            </div>
            <div className="mobile-menu-links">
              {links.map(([path, label]) => (
                <Link
                  key={path}
                  to={path}
                  className={`mobile-link ${location.pathname === path ? "active" : ""}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </div>
            <div className="mobile-menu-footer">
              {user ? (
                <div className="mobile-user">
                  <div className="mobile-user-info">
                    <div className="pd-avatar" style={{ width: 40, height: 40 }}>
                      {user.avatar ? <img src={user.avatar} alt={user.name} /> : <span>{user.name?.[0]?.toUpperCase()}</span>}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{user.name}</div>
                      <div style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{user.email}</div>
                    </div>
                  </div>
                  <button className="pd-logout" style={{ marginTop: 8 }} onClick={() => { handleLogout(); setMenuOpen(false); }}>Выйти</button>
                </div>
              ) : (
                <button className="auth-submit" onClick={() => { setMenuOpen(false); setShowAuth(true); }}>Войти / Создать аккаунт</button>
              )}
            </div>
          </nav>
        </div>
      )}

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLogin={handleLogin} />}
    </>
  );
}
