import DragonIntro from '@/components/DragonIntro';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider } from '@/context/ThemeContext';
import { MusicProvider } from '@/context/MusicContext';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ResumeSection from '@/components/ResumeSection';
import CertificatesSection from '@/components/CertificatesSection';
import ProjectsSection from '@/components/ProjectsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  useEffect(() => {
    // Set page title and meta description for SEO
    document.title = 'Nishant RAj Khadka - QA Portfolio';
    
    // Create meta description if it doesn't exist
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'QA portfolio of Nishant Raj Khadka: manual testing, Selenium automation and bug reports.');
  }, []);

  return (
    <ThemeProvider>
      <DragonIntro />
      <MusicProvider>
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Navbar />
            <main>
              <HeroSection />
              <AboutSection />
              <ResumeSection />
              <CertificatesSection />
              <ProjectsSection />
              <ContactSection />
            </main>
            <Footer />
          </motion.div>
        </AnimatePresence>
      </MusicProvider>
    </ThemeProvider>
  );
};

export default Index;
