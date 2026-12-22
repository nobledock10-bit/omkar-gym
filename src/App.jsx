import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { TrialModalProvider } from './context/TrialModalContext';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import TrialModal from './components/TrialModal';
import HomePage from './pages/HomePage';
import ProgramsPage from './pages/ProgramsPage';
import FacilityPage from './pages/FacilityPage';
import TrainersPage from './pages/TrainersPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/facility" element={<FacilityPage />} />
        <Route path="/trainers" element={<TrainersPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <TrialModalProvider>
      <div className="flex min-h-screen flex-col bg-stoneCanvas text-ink">
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
          <AnimatedRoutes />
        </main>
        <Footer />
        <FloatingActions />
        <TrialModal />
      </div>
    </TrialModalProvider>
  );
}
