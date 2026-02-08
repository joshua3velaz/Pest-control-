import React, { useState } from 'react';

interface HeaderProps {
  setView: (view: 'home' | 'about' | 'services' | 'services2' | 'services3' | 'testimonials' | 'contact') => void;
  currentView: string;
}

const Header: React.FC<HeaderProps> = ({ setView, currentView }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'about', label: 'Sobre Nosotros' },
    { id: 'services', label: 'Servicios' },
    { id: 'services2', label: 'Service/2' },
    { id: 'services3', label: 'Service/3' },
    { id: 'testimonials', label: 'Testimonios' },
    { id: 'contact', label: 'Contacto' },
  ] as const;

  const handleNav = (id: 'home' | 'about' | 'services' | 'services2' | 'services3' | 'testimonials' | 'contact') => {
    setView(id);
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between">
        {/* Logo Section */}
        <button 
          onClick={() => handleNav('home')}
          className="flex items-center gap-2 md:gap-3 text-left focus:outline-none"
        >
          <div className="bg-ppcs-dark-blue text-white font-heading font-extrabold px-2 py-1 md:px-3 md:py-1 rounded-sm text-xl md:text-2xl tracking-tighter shadow-md">
            PPCS
          </div>
          <div className="leading-tight">
            <h1 className="text-ppcs-dark-blue font-heading font-extrabold text-sm md:text-lg uppercase leading-none tracking-tight">
              Professional Pest Control
            </h1>
            <p className="text-ppcs-dark-blue font-heading font-semibold text-[8px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] opacity-80 mt-0.5 md:mt-1">
              Services
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-8 font-heading font-bold text-ppcs-dark-blue">
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`hover:text-tropical-cyan transition-colors ${currentView === item.id ? 'text-tropical-cyan underline underline-offset-8' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Section */}
        <div className="flex items-center gap-3 md:gap-8">
          <div className="flex items-center gap-2">
            <a href="tel:+17875472946" className="text-alert-orange hover:scale-110 transition-transform">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" className="drop-shadow-sm md:w-8 md:h-8">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
            </a>
            <div className="hidden sm:flex flex-col">
              <span className="text-gray-500 text-[10px] font-bold uppercase tracking-wider leading-none mb-1">Llámanos:</span>
              <a href="tel:+17875472946" className="font-heading font-extrabold text-ppcs-dark-blue hover:text-tropical-cyan transition-colors text-lg md:text-xl lg:text-2xl leading-none tracking-tighter">
                (787) 547-2946
              </a>
            </div>
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="xl:hidden p-2 text-ppcs-dark-blue focus:outline-none"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <button 
            onClick={() => handleNav('contact')}
            className="hidden sm:block bg-alert-orange hover:bg-orange-700 text-white font-heading font-extrabold px-6 md:px-8 py-3 rounded shadow-md transition-all uppercase text-xs md:text-sm tracking-wider"
          >
            Cotización Gratis
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="xl:hidden bg-white border-t border-gray-100">
          <nav className="flex flex-col p-6 space-y-4 font-heading font-bold text-ppcs-dark-blue">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => handleNav(item.id)}
                className="text-left text-lg hover:text-tropical-cyan border-b border-gray-50 pb-2"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a href="tel:+17875472946" className="w-full bg-ppcs-dark-blue text-white text-center py-4 rounded-xl font-heading font-extrabold uppercase tracking-widest flex items-center justify-center gap-2">
                <span>📞</span> Llamar Ahora
              </a>
              <button 
                onClick={() => handleNav('contact')}
                className="w-full bg-alert-orange text-white py-4 rounded-xl font-heading font-extrabold uppercase tracking-widest"
              >
                Cotización Gratis
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;