
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-40 bg-gradient-to-b from-tropical-cyan via-tropical-cyan to-white">
      <div className="container mx-auto px-6 md:px-4 flex flex-col items-center relative z-10">
        <div className="w-full max-w-5xl text-center">
          <div className="inline-block bg-white/20 backdrop-blur-sm text-ppcs-dark-blue font-heading font-extrabold px-3 py-1 rounded-full text-[10.5px] md:text-xs uppercase tracking-wider md:tracking-[0.2em] mb-4 md:mb-6 border border-white/30 whitespace-nowrap">
            Área Sur • Ponce • Guayama • Coamo
          </div>
          
          <h2 className="text-ppcs-dark-blue font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-10 tracking-tighter drop-shadow-sm flex flex-col items-center leading-none">
            <span className="whitespace-nowrap block">Control de Plagas</span>
            <span className="text-white drop-shadow-[0_2px_2px_rgba(10,50,94,0.5)] mt-3 md:mt-4 lg:mt-5 block">
              en El Área Sur (PR)
            </span>
          </h2>
          
          <div className="text-ppcs-dark-blue text-xl md:text-2xl mb-8 max-w-2xl mx-auto font-bold opacity-95 leading-relaxed font-body">
            <div className="mb-4 md:mb-6">Inspección y orientación GRATIS.</div>
            <div>Control profesional de cucarachas, hormigas, roedores y comején.</div>
          </div>
          
          <div className="text-ppcs-dark-blue/80 text-lg md:text-xl mb-10 max-w-xl mx-auto font-semibold leading-relaxed px-4 md:px-0 space-y-1">
            <p>Lic. #3840 • Desde 2008</p>
            <p>Diagnóstico + tratamiento + prevención</p>
            <p>Hogar y negocio • Cotización clara</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 md:mb-12">
            <a href="tel:+17875472946" className="w-full sm:w-auto bg-ppcs-dark-blue hover:bg-blue-900 text-white font-heading font-extrabold px-10 py-5 rounded shadow-xl transition-all uppercase tracking-wider text-center text-sm md:text-lg">
              Llamar ahora
            </a>
            <a href="#" className="w-full sm:w-auto bg-[#25D366] hover:bg-[#128C7E] text-white font-heading font-extrabold px-10 py-5 rounded shadow-xl transition-all uppercase tracking-wider text-center text-sm md:text-lg">
              WhatsApp
            </a>
          </div>

          {/* Trust Bar (Centered and widened by 15%+) */}
          <div className="flex flex-wrap items-center justify-center gap-x-10 md:gap-x-16 gap-y-4 opacity-80 border-t border-ppcs-dark-blue/10 pt-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-tighter">
              <span className="text-yellow-500 text-sm md:text-base">★★★★★</span> Reseñas locales
            </div>
            <div className="flex items-center gap-1 text-[10px] md:text-xs font-bold uppercase tracking-tighter sm:border-l sm:border-ppcs-dark-blue/20 sm:pl-10 md:pl-16">
               Licenciados Dept. Salud
            </div>
            <div className="flex items-center gap-1 text-[10px] md:text-xs font-bold uppercase tracking-tighter sm:border-l sm:border-ppcs-dark-blue/20 sm:pl-10 md:pl-16">
               +15 años en PR
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full z-10">
        <div className="h-16 md:h-24 bg-vibrant-grass grass-motif relative">
           <div className="absolute -top-6 md:-top-8 left-0 w-full h-6 md:h-8 bg-vibrant-grass opacity-30 transform -skew-y-1"></div>
           <div className="absolute -top-3 md:-top-4 left-0 w-full h-3 md:h-4 bg-vibrant-grass opacity-50 transform skew-y-1"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
