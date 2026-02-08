
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=400&h=400&fit=crop" className="rounded-2xl shadow-lg mt-8" alt="Técnico Profesional" />
            <img src="https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?q=80&w=400&h=400&fit=crop" className="rounded-2xl shadow-lg" alt="Inspección de Plagas" />
            <img src="https://images.unsplash.com/photo-1521791136064-7986c2959213?q=80&w=400&h=200&fit=crop" className="rounded-2xl shadow-lg col-span-2" alt="Tratamiento Seguro" />
          </div>
        </div>
        <div className="lg:w-1/2">
          <span className="text-vibrant-grass font-heading font-extrabold uppercase tracking-widest text-sm mb-4 block">
            NUESTRA FILOSOFÍA
          </span>
          <h2 className="text-ppcs-dark-blue font-heading font-extrabold text-4xl md:text-5xl mb-6 leading-tight">
            En PPCS no solo <br className="md:hidden" /> <span className="text-tropical-cyan">“fumigamos”</span>
          </h2>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed font-semibold">
            Inspeccionamos, identificamos el origen, tratamos y prevenimos para que el problema no vuelva. Te decimos exactamente: qué es, por qué pasa, cuánto tarda y cómo evitarlo.
          </p>
          
          <div className="space-y-6 mb-10">
            {[
              "Llegamos a tiempo (y si nos atrasamos, te avisamos)",
              "Sin sorpresas: cotización clara antes de empezar",
              "Plan de prevención incluido (no solo “spray y ya”)",
              "Garantía por escrito en cada servicio",
              "Servicio local en Área Sur (Ponce, Guayama, Coamo, etc.)"
            ].map((text, i) => (
              <div key={i} className="flex gap-4 items-center">
                <div className="bg-vibrant-grass text-white w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0">✓</div>
                <p className="text-ppcs-dark-blue font-bold text-lg">{text}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="bg-ppcs-dark-blue text-white px-6 py-3 rounded-xl font-heading font-extrabold text-sm shadow-lg">
              LIC. #3840
            </div>
            <div className="bg-vibrant-grass text-white px-6 py-3 rounded-xl font-heading font-extrabold text-sm shadow-lg">
              90 DÍAS GARANTÍA
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
