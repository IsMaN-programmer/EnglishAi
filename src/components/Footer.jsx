import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAdminSettings } from "../settings";

export function Footer() {
  const [settings, setSettings] = useState(getAdminSettings());

  useEffect(() => {
    const handleStorage = () => setSettings(getAdminSettings());
    window.addEventListener("storage", handleStorage);
    const iv = setInterval(() => setSettings(getAdminSettings()), 2000);
    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(iv);
    };
  }, []);

  const getIcon = (iconName) => {
    switch (iconName) {
      case "github": return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>;
      case "twitter": return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>;
      case "linkedin": return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>;
      case "telegram": return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
      case "instagram": return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>;
      case "youtube": return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>;
      case "facebook": return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
      case "globe":
      default: return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>;
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Top section: brand + nav columns */}
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">θ</span>
              <span className="footer-logo-label">
                <strong>Phonetics Lab</strong>
                <small>Фонетика · Практика · ИИ</small>
              </span>
            </Link>
            <p className="footer-about">
              {settings.footer.about}
            </p>
            <div className="footer-socials">
              {settings.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label={social.platform}
                >
                  {getIcon(social.icon)}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-nav-col">
            <h4>Обучение</h4>
            <nav>
              <Link to="/theory">Теория фонетики</Link>
              <Link to="/practice">Практические тесты</Link>
              <Link to="/ai">ИИ-тренажер</Link>
              <Link to="/phonemes">Справочник звуков</Link>
            </nav>
          </div>

          <div className="footer-nav-col">
            <h4>Ресурсы</h4>
            <nav>
              <Link to="/about">О проекте</Link>
              <Link to="/how-it-works">Как это работает</Link>
              <Link to="/faq">Частые вопросы</Link>
              <Link to="/blog">Блог</Link>
            </nav>
          </div>

          <div className="footer-nav-col">
            <h4>Поддержка</h4>
            <nav>
              <Link to="/contact">Связаться с нами</Link>
              <Link to="/privacy">Конфиденциальность</Link>
              <Link to="/terms">Условия</Link>
              <a href="/admin" target="_blank" rel="noopener noreferrer">Админ панель</a>
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Bottom bar */}
        <div className="footer-bottom-bar">
          <p>{settings.footer.copyright}</p>
          <p className="footer-tagline-text">{settings.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
