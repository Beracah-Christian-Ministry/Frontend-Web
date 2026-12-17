import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MinistriesPage from './pages/MinistriesPage';
import PrayerHousePage from './pages/PrayerHousePage';
import EventsPage from './pages/EventsPage';
import MediaPage from './pages/MediaPage';
import MissionsPage from './pages/MissionsPage';
import GivePage from './pages/GivePage';
import ContactPage from './pages/ContactPage';
import LeadershipPage from './pages/LeadershipPage';
import StatementOfFaithPage from './pages/StatementOfFaithPage';
import PrayerRequestPage from './pages/PrayerRequestPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="ministries" element={<MinistriesPage />} />
          <Route path="prayer-house" element={<PrayerHousePage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="media" element={<MediaPage />} />
          <Route path="missions" element={<MissionsPage />} />
          <Route path="give" element={<GivePage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="leadership" element={<LeadershipPage />} />
          <Route path="statement-of-faith" element={<StatementOfFaithPage />} />
          <Route path="prayer-request" element={<PrayerRequestPage />} />
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="terms" element={<TermsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </MotionConfig>
  );
}
