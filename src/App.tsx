import React, { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { ContactBooking } from './components/ContactBooking';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PracticalsSection } from './components/PracticalsSection';
import { Subjects } from './components/Subjects';
import { TuitionOptions } from './components/TuitionOptions';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AcademyProvider } from './context/AcademyContext';
import { HomePage } from './pages/HomePage';
import { SubjectDetailPage } from './pages/SubjectDetailPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const AppShell: React.FC = () => {
  const navigate = useNavigate();
  const [preselectedLessonType, setPreselectedLessonType] = useState<string>('');
  const [preselectedSubject, setPreselectedSubject] = useState<string>('');

  const handleBookPracticals = () => {
    setPreselectedLessonType('AS Level Practical Lessons (On-site / Remote)');
    setPreselectedSubject('AS Level Practicals');
    navigate('/contact');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route
            path="/subjects/:subjectId"
            element={<SubjectDetailPage />}
          />
          <Route path="/tuition" element={<TuitionOptions />} />
          <Route
            path="/practicals"
            element={<PracticalsSection onBookPracticals={handleBookPracticals} />}
          />
          <Route path="/why-us" element={<WhyChooseUs />} />
          <Route
            path="/contact"
            element={
              <ContactBooking
                preselectedLessonType={preselectedLessonType}
                preselectedSubject={preselectedSubject}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AcademyProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AcademyProvider>
  );
};

export default App;
