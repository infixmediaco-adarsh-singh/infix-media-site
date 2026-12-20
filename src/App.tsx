import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Preloader from '@/components/Preloader';
import MagneticCursor from '@/components/MagneticCursor';
import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import ScrollProgress from '@/components/ScrollProgress';
import CookieBanner from '@/components/CookieBanner';
import WhatsAppButton from '@/components/WhatsAppButton';
import EasterEgg from '@/components/EasterEgg';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Services from '@/pages/Services';
import Work from '@/pages/Work';
import CaseStudy from '@/pages/CaseStudy';
import Blog from '@/pages/Blog';
import Enquire from '@/pages/Enquire';
import AdminLogin from '@/pages/AdminLogin';
import AdminDashboard from '@/pages/AdminDashboard';

function Shell() {
  const [loaded, setLoaded] = useState(false);

  return (
    <BrowserRouter>
      <SmoothScroll />
      <MagneticCursor />
      <ScrollProgress />
      <EasterEgg />
      <AnimatePresence>
        {!loaded && <Preloader key="preloader" onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      <Routes>
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route
          path="*"
          element={
            <>
              <Navbar />
              <PageTransition>
                <main id="main-content">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/work" element={<Work />} />
                    <Route path="/work/:id" element={<CaseStudy />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/enquire" element={<Enquire />} />
                    <Route path="*" element={<Home />} />
                  </Routes>
                </main>
                <Footer />
                <WhatsAppButton />
                <CookieBanner />
              </PageTransition>
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return <Shell />;
}
