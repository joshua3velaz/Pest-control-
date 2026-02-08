
import React, { useState } from 'react';

const ServicesPage3: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    sqft: '',
    zip: ''
  });

  const pests = [
    { name: "Control de Mosquitos", link: "#" },
    { name: "Tratamiento de Áreas Verdes", link: "#" },
    { name: "Control de Avispas", link: "#" },
    { name: "Control de Escorpiones", link: "#" },
    { name: "Garrapatas y Pulgas en Patio", link: "#" },
    { name: "Hormigas de Exterior", link: "#" },
    { name: "Manejo de Fauna Silvestre", link: "#" },
    { name: "Desinfección de Áreas", link: "#" },
    { name: "Asesoría Técnica", link: "#" }
  ];

  const includes = [
    "Mosquitos", "Avispas", "Hormigas de Exterior", "Escorpiones", 
    "Pulgas", "Garrapatas", "Arácnidos", "Insectos de Jardín"
  ];

  return (
    <div className="bg-white min-h-screen font-body text-ppcs-dark-blue">
      {/* 1. Hero Header Section - Cleaned: removed glitchy truck image, centered text */}
      <section className="bg-vibrant-grass pt-16 pb-20 md:py-28 relative overflow-hidden border-b-8 border-ppcs-dark-blue">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-heading font-extrabold mb-4 md:mb-8 text-white leading-tight tracking-tight">
              Mantenimiento <br className="hidden md:block" />& Protección
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-[0.2em] text-white opacity-90">
              Céspedes y Ornamentales | <br className="md:hidden" /> Espacios Libres de Plagas
            </p>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/4 bg-white/5 skew-x-12 translate-x-20 z-0"></div>
      </section>

      {/* 2. Summary & Pest List Section */}
      <section className="py-12 md:py-20 container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 md:gap-16">
          <div className="lg:w-2/3">
            <h2 className="text-2xl md:text-3xl font-heading font-extrabold mb-6 border-b-4 border-tropical-cyan inline-block">Servicios de Mantenimiento</h2>
            <p className="text-base md:text-lg font-medium text-gray-600 mb-8 leading-relaxed">
              En PPCS, extendemos nuestra protección al exterior de su propiedad. El Área Sur de Puerto Rico presenta desafíos únicos con el calor y la vegetación, lo que atrae mosquitos, avispas y otras plagas de jardín. Nuestro enfoque en esta área incluye:
            </p>
            
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-4 mb-10">
              {pests.map((pest, i) => (
                <li key={i} className="flex items-start gap-2 group cursor-pointer">
                  <span className="text-black font-extrabold mt-0.5">•</span>
                  <span className="font-bold text-ppcs-dark-blue hover:text-vibrant-grass transition-colors text-xs sm:text-sm md:text-base leading-tight uppercase tracking-tight">
                    {pest.name}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-base md:text-lg font-semibold text-gray-700 leading-relaxed mb-8">
              Utilizamos productos de baja toxicidad y alta residualidad para asegurar que su familia pueda disfrutar del patio con total tranquilidad. Protegemos sus plantas ornamentales mientras eliminamos los criaderos de plagas.
            </p>
            <button className="text-vibrant-grass font-heading font-extrabold uppercase tracking-widest text-base md:text-lg hover:text-ppcs-dark-blue transition-colors flex items-center gap-2">
              CONOCE MÁS SOBRE NUESTROS PLANES <span>→</span>
            </button>
          </div>

          <div className="lg:w-1/3">
            {/* Contact Call-to-Action Card */}
            <div className="bg-ppcs-dark-blue text-white p-8 md:p-12 rounded-[40px] shadow-2xl text-center flex flex-col items-center sticky top-24">
              <h3 className="text-2xl md:text-3xl font-heading font-extrabold mb-8 md:mb-10 leading-tight tracking-tight">
                Protege tu patio hoy mismo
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

      {/* Footer Return Navigation Area */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
           <button 
            onClick={onBack} 
            className="group inline-flex items-center gap-4 text-ppcs-dark-blue font-heading font-extrabold text-xl uppercase tracking-[0.2em] hover:text-vibrant-grass transition-colors"
          >
            <span className="text-3xl group-hover:-translate-x-2 transition-transform">←</span>
            Regresar a la Página Principal
          </button>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage3;
