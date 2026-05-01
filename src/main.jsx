import React from "react";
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
import "./styles.css";

function App() {
  return (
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
      </Routes>

      <Footer />
    </div>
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
