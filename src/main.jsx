import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { TheoryPage } from "./pages/TheoryPage";
import { PracticePage } from "./pages/PracticePage";
import { AIPage } from "./pages/AIPage";
import { AboutPage } from "./pages/AboutPage";
import { HowItWorksPage } from "./pages/HowItWorksPage";
import { FAQPage } from "./pages/FAQPage";
import { ContactPage } from "./pages/ContactPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { TermsPage } from "./pages/TermsPage";
import { FeedbackPage } from "./pages/FeedbackPage";
import { BlogPage } from "./pages/BlogPage";
import { PhonemesPage } from "./pages/PhonemesPage";
import { AdminPage } from "./pages/AdminPage";
import { SubscriptionPage } from "./pages/SubscriptionPage";
import "./styles.css";

// ─── Scroll to top on route change ─────────────────────────────────────────────
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />

      <div className="scene" id="top">
        <div className="noise" />
        <div className="aurora aurora-one" />
        <div className="aurora aurora-two" />
        <div className="grid" />

        <Header />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/theory" element={<TheoryPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/ai" element={<AIPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/phonemes" element={<PhonemesPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/subscription" element={<SubscriptionPage />} />
          <Route path="/subscription-success" element={<SubscriptionPage />} />
        </Routes>
      </div>

      {/* Footer outside .scene so it spans full width */}
      <Footer />
    </>
  );
}

function Root() {
  return (
    <Router>
      <App />
    </Router>
  );
}

createRoot(document.getElementById("root")).render(<Root />);
