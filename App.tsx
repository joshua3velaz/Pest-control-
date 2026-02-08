import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

// New Detailed Page Components
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import ServicesPage2 from './components/ServicesPage2';
import ServicesPage3 from './components/ServicesPage3';
import TestimonialsPage from './components/TestimonialsPage';
import ContactPage from './components/ContactPage';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'about' | 'services' | 'services2' | 'services3' | 'testimonials' | 'contact'>('home');

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const renderView = () => {
    switch (view) {
      case 'about':
        return <AboutPage onBack={() => setView('home')} />;
      case 'services':
        return <ServicesPage onBack={() => setView('home')} />;
      case 'services2':
        return <ServicesPage2 onBack={() => setView('home')} />;
      case 'services3':
        return <ServicesPage3 onBack={() => setView('home')} />;
      case 'testimonials':
        return <TestimonialsPage onBack={() => setView('home')} />;
      case 'contact':
        return <ContactPage onBack={() => setView('home')} />;
      default:
        return (
          <>
            <Hero />
            <Features />
            <About />
            <Services />
            <Testimonials />
            <FinalCTA />
          </ >
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header setView={setView} currentView={view} />
      <main className="flex-grow">
        {renderView()}
      </main>
      <Footer setView={setView} />
    </div>
  );
};

export default App;