import { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useLenis } from './hooks/useLenis';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { DocumentModal } from './components/ui/DocumentModal';
import { TourModal } from './components/ui/TourModal';
import { PublicDocument } from './data/documentsData';

// Route Code-Splitting: Lazy-loaded pages with instant on-demand fetching
import { HomePage } from './pages/HomePage';
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const AcademicsPage = lazy(() => import('./pages/AcademicsPage').then(m => ({ default: m.AcademicsPage })));
const AdmissionsPage = lazy(() => import('./pages/AdmissionsPage').then(m => ({ default: m.AdmissionsPage })));
const FacilitiesPage = lazy(() => import('./pages/FacilitiesPage').then(m => ({ default: m.FacilitiesPage })));
const HostelPage = lazy(() => import('./pages/HostelPage').then(m => ({ default: m.HostelPage })));
const HousesPage = lazy(() => import('./pages/HousesPage').then(m => ({ default: m.HousesPage })));
const DisclosuresPage = lazy(() => import('./pages/DisclosuresPage').then(m => ({ default: m.DisclosuresPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then(m => ({ default: m.GalleryPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then(m => ({ default: m.AdminPage })));

// Ultra-fast Non-blocking Facade Skeleton Loader
function RouteFacadeFallback() {
  return (
    <div className="pt-40 pb-24 w-full max-w-[1600px] mx-auto px-6 sm:px-10 min-h-[70vh] flex flex-col items-center justify-center animate-pulse">
      {/* Top micro progress indicator */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-blue-600 z-[100] animate-[shimmer_1.2s_infinite]" />
      
      <div className="w-12 h-12 rounded-2xl bg-slate-200 mb-4" />
      <div className="h-6 w-48 bg-slate-200 rounded-full mb-3" />
      <div className="h-4 w-72 bg-slate-100 rounded-full mb-8" />
      
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-48 rounded-2xl bg-slate-100 border border-slate-200/60" />
        <div className="h-48 rounded-2xl bg-slate-100 border border-slate-200/60" />
        <div className="h-48 rounded-2xl bg-slate-100 border border-slate-200/60" />
      </div>
    </div>
  );
}

// Scroll Restoration on Route Change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export function App() {
  // Initialize smooth scrolling
  useLenis();

  // State management
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<PublicDocument | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

  // Multi-format admin route detection: /admin, /admin.html, /Admin, ?admin, #/admin
  const normalizedPath = location.pathname.toLowerCase();
  const isAdminRoute =
    normalizedPath.startsWith('/admin') ||
    normalizedPath === '/admin.html' ||
    location.search.toLowerCase().includes('admin') ||
    location.hash.toLowerCase().includes('admin');

  // Handle fallback redirects for query params or hashes (e.g. ?admin, /admin.html, or #/admin)
  useEffect(() => {
    const search = window.location.search.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const path = window.location.pathname.toLowerCase();

    if ((search.includes('admin') || hash.includes('admin') || path === '/admin.html') && location.pathname !== '/admin') {
      navigate('/admin', { replace: true });
    }
  }, [location, navigate]);

  // Notify the instant website preloader that React has mounted and is ready
  useEffect(() => {
    if (typeof (window as unknown as { dismissSitePreloader?: () => void }).dismissSitePreloader === 'function') {
      (window as unknown as { dismissSitePreloader: () => void }).dismissSitePreloader();
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#fafaf9] flex flex-col font-sans overflow-x-hidden selection:bg-amber-100 selection:text-navy-950">
      {/* Scroll restoration */}
      <ScrollToTop />

      {/* Institutional Top Header & Navigation (suppressed on admin workspace) */}
      {!isAdminRoute && <Navbar onOpenTourModal={() => setTourModalOpen(true)} />}

      {/* Dynamic Multi-Page Router with Fast Facade Loader */}
      <main className="flex-grow">
        <Suspense fallback={<RouteFacadeFallback />}>
          <Routes>
            <Route path="/" element={<HomePage onOpenTourModal={() => setTourModalOpen(true)} />} />
            <Route path="/about" element={<AboutPage onOpenTourModal={() => setTourModalOpen(true)} />} />
            <Route path="/academics" element={<AcademicsPage onOpenTourModal={() => setTourModalOpen(true)} />} />
            <Route path="/admissions" element={<AdmissionsPage onOpenTourModal={() => setTourModalOpen(true)} />} />
            <Route path="/facilities" element={<FacilitiesPage onOpenTourModal={() => setTourModalOpen(true)} />} />
            <Route path="/gallery" element={<GalleryPage onOpenTourModal={() => setTourModalOpen(true)} />} />
            <Route path="/hostel" element={<HostelPage onOpenTourModal={() => setTourModalOpen(true)} />} />
            <Route path="/hostel-transport" element={<HostelPage onOpenTourModal={() => setTourModalOpen(true)} />} />
            <Route path="/houses" element={<HousesPage onOpenTourModal={() => setTourModalOpen(true)} />} />
            <Route path="/disclosures" element={<DisclosuresPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin/*" element={<AdminPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin.html" element={<AdminPage />} />
            <Route path="/Admin/*" element={<AdminPage />} />
            <Route path="/Admin" element={<AdminPage />} />
            <Route path="/ADMIN" element={<AdminPage />} />
            <Route path="*" element={<HomePage onOpenTourModal={() => setTourModalOpen(true)} />} />
          </Routes>
        </Suspense>
      </main>

      {/* Institutional Footer (suppressed on admin workspace) */}
      {!isAdminRoute && <Footer />}

      {/* Global Document Record Preview Modal */}
      <DocumentModal
        document={selectedDocument}
        onClose={() => setSelectedDocument(null)}
      />

      {/* Campus Tour / Admission Inquiry Modal */}
      <TourModal
        isOpen={tourModalOpen}
        onClose={() => setTourModalOpen(false)}
      />
    </div>
  );
}

export default App;
