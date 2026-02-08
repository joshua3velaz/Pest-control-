
import React from 'react';

const ContactPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="bg-ppcs-dark-blue min-h-screen text-white pb-6">
      <section className="pt-8 pb-3 px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-heading font-extrabold mb-2 uppercase tracking-tight">
          Hablemos de tu problema
        </h1>
        <p className="text-tropical-cyan text-sm md:text-lg font-bold">
          Respuesta rápida garantizada en todo el Área Sur.
        </p>
      </section>

      <div className="container mx-auto px-4 max-w-xl">
        {/* Form Card */}
        <div className="bg-white text-ppcs-dark-blue p-8 rounded-[40px] shadow-2xl mb-4">
          <h2 className="text-2xl font-heading font-extrabold mb-1 text-center">
            Solicita Tu Inspección Gratis
          </h2>
          
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1 pt-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block px-1">
                Nombre Completo
              </label>
              <input 
                type="text" 
                className="w-full bg-gray-50 border-none rounded-2xl py-3 px-6 focus:ring-2 focus:ring-tropical-cyan placeholder-gray-300 text-sm font-semibold" 
                placeholder="Ej. Juan del Pueblo" 
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block px-1">
                Teléfono
              </label>
              <input 
                type="tel" 
                className="w-full bg-gray-50 border-none rounded-2xl py-3 px-6 focus:ring-2 focus:ring-tropical-cyan placeholder-gray-300 text-sm font-semibold" 
                placeholder="(787) 000-0000" 
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block px-1">
                Pueblo / Área
              </label>
              <div className="relative">
                <select className="w-full bg-gray-50 border-none rounded-2xl py-3 px-6 focus:ring-2 focus:ring-tropical-cyan text-sm font-semibold appearance-none">
                  <option>Ponce</option>
                  <option>Guayama</option>
                  <option>Coamo</option>
                  <option>Santa Isabel</option>
                  <option>Salinas</option>
                  <option>Juana Díaz</option>
                  <option>Otro</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                  ▼
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block px-1">
                ¿Qué plaga te preocupa?
              </label>
              <textarea 
                className="w-full bg-gray-50 border-none rounded-2xl py-3 px-6 focus:ring-2 focus:ring-tropical-cyan h-24 placeholder-gray-300 text-sm font-semibold resize-none" 
                placeholder="Cuéntanos brevemente tu situación..."
              ></textarea>
            </div>

            <button className="w-full bg-ppcs-dark-blue text-white py-3.5 rounded-2xl font-heading font-extrabold uppercase tracking-widest shadow-lg hover:bg-blue-900 transition-colors mt-1">
              Enviar Solicitud
            </button>
          </form>
        </div>

        {/* Vías Directas Section */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-[35px] backdrop-blur-md mb-4">
          <h3 className="text-base font-heading font-extrabold mb-4 uppercase tracking-widest">Vías Directas</h3>
          <div className="space-y-4">
            <a href="tel:+17875472946" className="flex items-center gap-4 group">
              <div className="w-10 h-10 bg-alert-orange rounded-full flex items-center justify-center text-lg shadow-lg group-hover:scale-110 transition-transform">
                <span className="animate-phone-buzz inline-block">📞</span>
              </div>
              <div className="leading-tight">
                <p className="text-[9px] opacity-50 font-bold uppercase tracking-widest mb-0.5">Principal</p>
                <p className="text-base font-heading font-extrabold">(787) 547-2946</p>
              </div>
            </a>
            <a href="https://wa.me/17875472946" className="flex items-center gap-4 group">
              <div className="w-10 h-10 bg-vibrant-grass rounded-full flex items-center justify-center text-lg shadow-lg group-hover:scale-110 transition-transform">
                💬
              </div>
              <div className="leading-tight">
                <p className="text-[9px] opacity-50 font-bold uppercase tracking-widest mb-0.5">WhatsApp</p>
                <p className="text-base font-heading font-extrabold">Escríbenos ahora</p>
              </div>
            </a>
          </div>
        </div>

        {/* Horario de Atención Section */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-[35px] backdrop-blur-md mb-6">
          <div className="space-y-4 font-bold">
            <div className="flex justify-between items-center text-white/90">
              <span className="uppercase tracking-[0.2em] text-[10px] font-heading font-extrabold">Lunes - Viernes:</span> 
              <span className="text-xs">8am - 6pm</span>
            </div>
            <div className="flex justify-between items-center text-white/90">
              <span className="uppercase tracking-[0.2em] text-[10px] font-heading font-extrabold">Sábados:</span> 
              <span className="text-xs">9am - 1pm</span>
            </div>
            <div className="flex justify-between items-center text-alert-orange">
              <span className="uppercase tracking-[0.2em] text-[10px] font-heading font-extrabold">Emergencias:</span> 
              <span className="font-extrabold text-xs">24/7</span>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center">
          <button 
            onClick={onBack} 
            className="text-white font-heading font-extrabold uppercase tracking-[0.25em] text-[11px] transition-opacity hover:opacity-70 flex items-center justify-center gap-3 w-full"
          >
            <span className="text-base">←</span> Volver a la página principal
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;