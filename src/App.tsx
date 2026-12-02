import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PrivacyPolicyPage } from './app/(InfoPages)/PrivacyPolicyPage';
import { TermsPage } from './app/(InfoPages)/TermsPage';
import { AboutPage } from './app/(website)/AboutPage';
import { BlogPage } from './app/(website)/BlogPage';
import { ContactPage } from './app/(website)/ContactPage';
import { CoveragePage } from './app/(website)/CoveragePage';
import { FaqPage } from './app/(website)/FaqPage';
import { HomePage } from './app/(website)/HomePage';
import { ServicesPage } from './app/(website)/ServicesPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/coverage" element={<CoveragePage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
