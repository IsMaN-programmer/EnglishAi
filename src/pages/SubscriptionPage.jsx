import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import fpPromise from "@fingerprintjs/fingerprintjs";

const PLANS = [
  { id: "1month", label: "1 месяц", price: 1000, perMonth: 1000, discount: null },
  { id: "6months", label: "6 месяцев", price: 3700, perMonth: Math.round(3700 / 6), discount: null },
  { id: "1year", label: "1 год", price: 5700, perMonth: Math.round(5700 / 12), discount: 50 },
];

export function SubscriptionPage() {
  const [deviceId, setDeviceId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("1year");
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("phonetics_user")); } catch { return null; }
  });
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/subscription-success") {
      setSuccess(true);
      setTimeout(() => navigate("/ai"), 3000);
    }
  }, [location, navigate]);

  useEffect(() => {
    async function loadFp() {
      const fp = await fpPromise.load();
      const result = await fp.get();
      setDeviceId(result.visitorId);
    }
    loadFp();
  }, []);

  // Listen for login events
  useEffect(() => {
    const check = () => {
      try { setUser(JSON.parse(localStorage.getItem("phonetics_user"))); } catch { setUser(null); }
    };
    window.addEventListener("storage", check);
    // Also check periodically in case login happens in same tab
    const interval = setInterval(check, 1000);
    return () => { window.removeEventListener("storage", check); clearInterval(interval); };
  }, []);

  const handleSubscribe = async () => {
    if (!deviceId || !user) return;
    setLoading(true);
    setError("");

    const plan = PLANS.find(p => p.id === selectedPlan);

    try {
      const res = await fetch("/api/create-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deviceId, planId: selectedPlan, amount: plan.price, email: user.email })
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Ошибка оплаты");

      if (data.url) {
        if (data.url.startsWith("http")) {
          window.location.href = data.url;
        } else {
          navigate(data.url);
        }
      }
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <main className="sub-page">
        <div className="sub-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "4rem", marginBottom: "20px" }}>🎉</div>
          <h2>Оплата прошла успешно!</h2>
          <p>Теперь вам доступен безлимитный ИИ‑тренажер.</p>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: "20px" }}>
            Перенаправляем обратно в тренажер...
          </p>
        </div>
      </main>
    );
  }

  const activePlan = PLANS.find(p => p.id === selectedPlan);

  return (
    <main className="sub-page">
      <div className="sub-card">
        <div className="badge" style={{ margin: "0 auto 20px" }}>PRO ДОСТУП</div>
        <h1 className="sub-title">Безлимитный<br/>ИИ‑тренажер</h1>
        <p className="sub-desc">
          Оформите подписку, чтобы тренировать произношение без ограничений!
        </p>
        
        <div className="sub-features">
          <div className="sub-feature">
            <span>✅</span> Безлимитное количество тренировок
          </div>
          <div className="sub-feature">
            <span>✅</span> Полный доступ ко всем уровням сложности
          </div>
          <div className="sub-feature">
            <span>✅</span> Персональные рекомендации от нейросети
          </div>
          <div className="sub-feature">
            <span>✅</span> Подписка привязана к вашему аккаунту
          </div>
        </div>

        {/* Plan selector */}
        <div className="sub-plans">
          {PLANS.map(plan => (
            <button
              key={plan.id}
              className={`sub-plan-card ${selectedPlan === plan.id ? "active" : ""}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.discount && <div className="sub-plan-badge">−{plan.discount}%</div>}
              <div className="sub-plan-period">{plan.label}</div>
              <div className="sub-plan-price">{plan.price.toLocaleString("ru-RU")} ₽</div>
              <div className="sub-plan-per-month">{plan.perMonth} ₽/мес</div>
            </button>
          ))}
        </div>

        {error && <div className="sub-error">{error}</div>}

        {/* Login required check */}
        {!user ? (
          <div className="sub-login-required">
            <p>🔑 Для оформления подписки необходимо войти в аккаунт</p>
            <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
              Нажмите на иконку профиля в верхнем правом углу, чтобы войти или зарегистрироваться.
            </p>
          </div>
        ) : (
          <>
            <div style={{ textAlign: "center", marginBottom: 14, color: "var(--muted)", fontSize: "0.85rem" }}>
              Аккаунт: <strong style={{ color: "var(--cyan)" }}>{user.email}</strong>
            </div>
            <button 
              className="auth-submit sub-pay-btn" 
              onClick={handleSubscribe}
              disabled={loading || !deviceId}
            >
              {loading ? "Обработка..." : `💳 Оплатить ${activePlan.price.toLocaleString("ru-RU")} ₽ — ${activePlan.label}`}
            </button>
          </>
        )}
        
        <p className="sub-note">
          Нажимая кнопку «Оплатить», вы соглашаетесь с условиями оферты. Платежи защищены по стандарту PCI DSS.
        </p>
      </div>
    </main>
  );
}
