
import React, { useState } from 'react';

const ServicesPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    sqft: '',
    zip: ''
  });

  const pests = [
    { name: "Comején (arbóreo y subterráneo)", link: "#" },
    { name: "Roedores (ratas)", link: "#" },
    { name: "Roedores (ratones)", link: "#" },
    { name: "Cucarachas", link: "#" },
    { name: "Hormigas", link: "#" },
    { name: "Pulgas", link: "#" },
    { name: "Garrapatas", link: "#" },
    { name: "Moscas", link: "#" },
    { name: "Arañas", link: "#" },
    { name: "Grillos", link: "#" },
    { name: "Ciempiés", link: "#" },
    { name: "Milpiés", link: "#" },
    { name: "Gorgojos", link: "#" },
    { name: "Aplicación de herbicida", link: "#" }
  ];

  const includes = [
    "Hormigas", "Grillos", "Pulgas", "Ratones", "Cucarachas",
    "Escorpiones", "Arañas", "Garrapatas", "Avispas", "Otros"
  ];

  return (
    <div className="bg-white min-h-screen font-body text-ppcs-dark-blue">
      {/* 1. Hero Header Section - Clean Professional Look without Banding Glitch */}
      <section className="bg-tropical-cyan pt-12 pb-16 md:py-24 relative overflow-hidden border-b-8 border-ppcs-dark-blue">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
          <div className="w-full md:w-3/5 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-extrabold text-ppcs-dark-blue mb-4 md:mb-6 leading-tight tracking-tight">
              Control de Plagas <br className="hidden md:block" />& Tratamiento
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl font-black text-ppcs-dark-blue uppercase tracking-wider">
              Respuesta en 24 Horas | <br className="md:hidden" /> Disponibles Sábados y Tardes
            </p>
          </div>
          <div className="w-full md:w-2/5 flex justify-center">
            <div className="relative">
              <img 
                src="https://raw.githubusercontent.com/The-Pest-Pros/PPCS-Assets/main/ppcs-truck-no-bg.png" 
                alt="PPCS Truck" 
                className="relative z-10 w-full max-w-[450px] md:max-w-none drop-shadow-[0_20px_20px_rgba(10,50,94,0.35)] transition-transform hover:scale-105 duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?q=80&w=800&auto=format&fit=crop";
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Summary & Pest List Section */}
      <section className="py-12 md:py-20 container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 md:gap-16">
          <div className="lg:w-2/3">
            <h2 className="text-2xl md:text-3xl font-heading font-extrabold mb-6 border-b-4 border-vibrant-grass inline-block">Servicios de Control de Plagas</h2>
            <p className="text-base md:text-lg font-medium text-gray-600 mb-8 leading-relaxed">
              Los técnicos licenciados de PPCS (Lic. #3840) han servido el Área Sur desde 2008. Trabajamos con Manejo Integrado de Plagas (MIP): diagnóstico + tratamiento dirigido + prevención, para residencial, comercial e industrial. Servicios en estructuras, ornamentales y céspedes. Atendemos:
            </p>
            
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-4 mb-10">
              {pests.map((pest, i) => (
                <li key={i} className="flex items-start gap-2 group cursor-pointer">
                  <span className="text-black font-extrabold mt-0.5">•</span>
                  <span className="font-bold text-ppcs-dark-blue hover:text-tropical-cyan transition-colors text-xs sm:text-sm md:text-base leading-tight uppercase tracking-tight">
                    {pest.name}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-base md:text-lg font-semibold text-gray-700 leading-relaxed mb-8">
              Primero inspeccionamos e identificamos el origen del problema. Luego aplicamos el tratamiento recomendado y te dejamos medidas prácticas de prevención para reducir recurrencia. Inspección, orientación y cotización GRATIS en Área Sur.
            </p>
            <button className="text-tropical-cyan font-heading font-extrabold uppercase tracking-widest text-base md:text-lg hover:text-ppcs-dark-blue transition-colors flex items-center gap-2">
              SOLICITA TU INSPECCIÓN GRATIS <span>→</span>
            </button>
          </div>

          <div className="lg:w-1/3">
            {/* Contact Call-to-Action Card */}
            <div className="bg-ppcs-dark-blue text-white p-8 md:p-12 rounded-[40px] shadow-2xl text-center flex flex-col items-center sticky top-24">
              <h3 className="text-2xl md:text-3xl font-heading font-extrabold mb-8 md:mb-10 leading-tight tracking-tight">
                ¿Listo? Agenda tu inspección GRATIS
              </h3>
              
              <div className="flex flex-col sm:flex-row w-full gap-3 mb-8 md:mb-10">
                <a 
                  href="https://wa.me/17875472946" 
                  className="flex-1 bg-vibrant-grass hover:bg-green-600 text-white font-heading font-extrabold py-4 px-2 rounded-2xl text-sm shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
                >
                  <span className="text-lg">💬</span> WHATSAPP
                </a>
                <a 
                  href="tel:+17875472946" 
                  className="flex-1 bg-alert-orange hover:bg-orange-600 text-white font-heading font-extrabold py-4 px-2 rounded-2xl text-sm shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
                >
                  <span className="text-lg">📞</span> LLAMAR
                </a>
              </div>

              <p className="font-bold text-sm opacity-80 mb-3 tracking-widest uppercase">o llama al</p>
              <a 
                href="tel:+17875472946" 
                className="text-3xl md:text-4xl font-heading font-extrabold text-tropical-cyan hover:text-white transition-colors tracking-tighter"
              >
                (787) 547-2946
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: ¿Por qué elegir PPCS? */}
      <section className="py-24 bg-ppcs-dark-blue text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold mb-4 uppercase tracking-tighter">¿Por qué elegir PPCS?</h2>
            <div className="w-24 h-1.5 bg-vibrant-grass mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: ENFOQUE TÉCNICO (MIP) */}
            <div className="bg-white/5 border border-white/10 p-10 rounded-[40px] text-center hover:bg-white/10 transition-all group shadow-2xl">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">🌱</div>
              <h3 className="text-xl font-heading font-extrabold mb-4 uppercase tracking-wider">ENFOQUE TÉCNICO (MIP)</h3>
              <p className="text-white/70 font-semibold text-lg leading-relaxed">
                Diagnóstico + tratamiento dirigido + prevención. No adivinamos: identificamos el origen y trabajamos por especie y área.
              </p>
            </div>

            {/* Card 2: SEGURO PARA HOGAR Y NEGOCIO */}
            <div className="bg-white/5 border border-white/10 p-10 rounded-[40px] text-center hover:bg-white/10 transition-all group shadow-2xl">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">🐾</div>
              <h3 className="text-xl font-heading font-extrabold mb-4 uppercase tracking-wider">SEGURO PARA HOGAR Y NEGOCIO</h3>
              <p className="text-white/70 font-semibold text-lg leading-relaxed">
                Tratamientos aplicados según el espacio y la necesidad. Te explicamos el plan antes de aplicar y te dejamos recomendaciones prácticas.
              </p>
            </div>

            {/* Card 3: CLARIDAD Y EXPERIENCIA */}
            <div className="bg-white/5 border border-white/10 p-10 rounded-[40px] text-center hover:bg-white/10 transition-all group shadow-2xl">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">💰</div>
              <h3 className="text-xl font-heading font-extrabold mb-4 uppercase tracking-wider">CLARIDAD Y EXPERIENCIA</h3>
              <p className="text-white/70 font-semibold text-lg leading-relaxed">
                Lic. #3840 • Desde 2008. Cotización clara antes de aplicar y servicio para residencial, comercial e industrial en el Área Sur.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Inspection Details Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold mb-4">¿Qué sucede durante una inspección GRATIS?</h2>
            <div className="w-32 h-2 bg-tropical-cyan mx-auto rounded-full"></div>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 relative group">
              <div className="aspect-video bg-gray-200 rounded-[40px] flex items-center justify-center shadow-xl overflow-hidden relative border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1521791136064-7986c2959213?q=80&w=800&auto=format&fit=crop" 
                  alt="Inspección en vivo" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-ppcs-dark-blue/20 flex items-center justify-center">
                   <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:scale-110 transition-transform">
                      <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-ppcs-dark-blue border-b-[10px] border-b-transparent ml-2"></div>
                   </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 space-y-6">
              <p className="text-xl font-bold text-ppcs-dark-blue leading-relaxed">
                Un técnico licenciado de PPCS visitará su propiedad y la evaluará para identificar la plaga y su origen. Si usted desea, caminamos el área con usted y le explicamos lo que encontramos, los puntos de entrada y el plan recomendado (diagnóstico + tratamiento + prevención).
              </p>
              <div className="bg-vibrant-grass/10 p-6 rounded-3xl border-l-8 border-vibrant-grass">
                <p className="text-lg font-bold text-ppcs-dark-blue italic">
                  "La inspección, orientación y cotización es GRATIS en el Área Sur y no le obliga a contratar."
                </p>
              </div>
              <p className="text-lg font-semibold text-gray-500">
                Llame o escriba por WhatsApp al <a href="tel:7875472946" className="text-tropical-cyan hover:underline font-bold">(787) 547-2946</a> para coordinar su inspección.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Special Promo Banner */}
      <section className="py-12 bg-ppcs-dark-blue text-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
          <div className="text-5xl md:text-6xl">🏷️</div>
          <div>
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold uppercase mb-2">INSPECCIÓN Y ORIENTACIÓN GRATIS</h3>
            <p className="text-xl font-bold text-tropical-cyan uppercase tracking-widest">EN EL ÁREA SUR (PONCE • GUAYAMA • COAMO) • LIC. #3840 • DESDE 2008</p>
          </div>
          <button className="bg-alert-orange hover:bg-orange-600 px-8 py-4 rounded-xl font-heading font-extrabold text-sm uppercase tracking-widest shadow-xl transition-all">
            LLAMAR / WHATSAPP
          </button>
        </div>
      </section>

      {/* 5. Pricing / Quote Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold mb-6">Opciones de Servicio (según necesidad)</h2>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto font-medium leading-relaxed">
              Luego de la inspección, recomendamos la opción ideal según la plaga, el nivel de actividad y el área a tratar. Puedes elegir entre servicio puntual, programa de mantenimiento o plan comercial/industrial.
            </p>
          </div>

          <div className="bg-gray-50 rounded-[50px] p-8 md:p-16 border border-gray-100 shadow-xl flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/2">
              <h4 className="text-xl font-heading font-extrabold mb-8 uppercase tracking-widest text-tropical-cyan">Ingrese info para Precios</h4>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
                <input className="bg-white border-none rounded-2xl py-4 px-6 text-sm font-bold shadow-sm focus:ring-2 focus:ring-tropical-cyan" placeholder="Nombre*" />
                <input className="bg-white border-none rounded-2xl py-4 px-6 text-sm font-bold shadow-sm focus:ring-2 focus:ring-tropical-cyan" placeholder="Email*" />
                <input className="bg-white border-none rounded-2xl py-4 px-6 text-sm font-bold shadow-sm focus:ring-2 focus:ring-tropical-cyan md:col-span-2" placeholder="Teléfono*" />
                <input className="bg-white border-none rounded-2xl py-4 px-6 text-sm font-bold shadow-sm focus:ring-2 focus:ring-tropical-cyan" placeholder="Pies Cuadrados*" />
                <input className="bg-white border-none rounded-2xl py-4 px-6 text-sm font-bold shadow-sm focus:ring-2 focus:ring-tropical-cyan" placeholder="Código Postal*" />
                <button className="md:col-span-2 bg-alert-orange py-5 rounded-2xl font-heading font-extrabold text-white text-xl shadow-lg hover:bg-orange-600 transition-colors uppercase mt-4">
                  Enviar para Cotización
                </button>
              </form>
            </div>
            <div className="lg:w-1/2 border-t lg:border-t-0 lg:border-l border-gray-200 pt-12 lg:pt-0 lg:pl-12">
              <div className="flex items-center gap-4 mb-8">
                 <div className="w-16 h-16 bg-vibrant-grass rounded-full flex items-center justify-center text-3xl shadow-lg">🛡️</div>
                 <div>
                    <h5 className="text-xl font-heading font-extrabold uppercase">Garantía de Satisfacción</h5>
                    <p className="text-sm font-bold text-gray-500">Tratamos incondicionalmente hasta que esté satisfecho.</p>
                 </div>
              </div>
              <h5 className="font-heading font-extrabold text-sm uppercase tracking-[0.3em] mb-6 text-ppcs-dark-blue/40">¿Qué Incluye el Plan?</h5>
              <div className="grid grid-cols-2 gap-4">
                {includes.map(inc => (
                  <div key={inc} className="flex items-center gap-3">
                    <span className="text-vibrant-grass font-bold">✓</span>
                    <span className="font-bold text-gray-600">{inc}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10 p-6 bg-white rounded-3xl border border-dashed border-gray-300">
                <p className="text-xs text-gray-400 font-medium leading-relaxed">
                  * Si una infestación se considera desafiante, o los pies cuadrados no coinciden con lo proporcionado, el precio puede ser modificado después de nuestra inspección física.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Return Navigation Area */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
           <button 
            onClick={onBack} 
            className="group inline-flex items-center gap-4 text-ppcs-dark-blue font-heading font-extrabold text-xl uppercase tracking-[0.2em] hover:text-tropical-cyan transition-colors"
          >
            <span className="text-3xl group-hover:-translate-x-2 transition-transform">←</span>
            Regresar a la Página Principal
          </button>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
