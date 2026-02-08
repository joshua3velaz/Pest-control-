
import React from 'react';

const FinalCTA: React.FC = () => {
  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1508817628294-5a453fa0b8fb?q=80&w=1920&auto=format&fit=crop" 
          alt="Puerto Rico Nature" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ppcs-dark-blue/95"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        <div className="bg-white/5 backdrop-blur-xl p-12 md:p-20 rounded-[50px] border border-white/10 shadow-2xl max-w-6xl w-full">
          <span className="text-vibrant-grass font-heading font-extrabold uppercase tracking-[0.4em] text-sm mb-8 block">SOLICITA TU ORIENTACIÓN HOY</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-extrabold text-white mb-8 leading-none">
            Inspección y orientación 
            <span className="block text-alert-orange italic mt-4 md:mt-6">gratis en Área Sur</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/70 mb-14 font-body font-semibold max-w-3xl mx-auto leading-relaxed">
            Cotización clara. Tratamiento seguro. Garantía por escrito. <br className="hidden md:block" /> Protege tu inversión con los expertos de confianza.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <a href="tel:+17875472946" className="bg-ppcs-dark-blue hover:bg-blue-900 text-white font-heading font-extrabold px-12 py-5 rounded-2xl shadow-xl transition-all transform hover:-translate-y-1 text-xl uppercase tracking-wider flex items-center justify-center gap-3">
              <span>📞</span> Llamar ahora
            </a>
            <a href="#" className="bg-[#25D366] hover:bg-[#128C7E] text-white font-heading font-extrabold px-12 py-5 rounded-2xl shadow-xl transition-all transform hover:-translate-y-1 text-xl uppercase tracking-wider flex items-center justify-center gap-3">
              <span>💬</span> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
