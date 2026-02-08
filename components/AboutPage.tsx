
import React from 'react';

const AboutPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="bg-white">
      {/* Header / Hero for About Page */}
      <section className="bg-ppcs-dark-blue text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6">Nuestra Historia en el Área Sur</h1>
        <p className="text-xl opacity-80 max-w-2xl mx-auto font-semibold">
          Más de 15 años protegiendo hogares y negocios en Puerto Rico con integridad y ciencia.
        </p>
      </section>

      <section className="py-20 container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <img src="https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?q=80&w=800&auto=format&fit=crop" className="rounded-3xl shadow-2xl border-8 border-tropical-cyan/10" alt="Team" />
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-heading font-extrabold text-ppcs-dark-blue mb-6 uppercase">Compromiso con la Calidad</h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg font-medium">
              PPCS nació de la necesidad de un servicio de control de plagas que fuera más allá de la simple aplicación de químicos. En una isla tropical como la nuestra, las plagas son un reto constante que requiere conocimiento técnico profundo.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg font-medium">
              Contamos con la licencia #3840 del Departamento de Salud y Agricultura. Cada miembro de nuestro equipo pasa por un riguroso entrenamiento para asegurar que las soluciones aplicadas sean seguras para su familia y el medio ambiente.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="bg-gray-50 p-6 rounded-2xl">
                <span className="text-3xl mb-2 block">🤝</span>
                <h4 className="font-heading font-extrabold text-ppcs-dark-blue">Confianza</h4>
                <p className="text-sm text-gray-500">Trato directo y honesto.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl">
                <span className="text-3xl mb-2 block">🔬</span>
                <h4 className="font-heading font-extrabold text-ppcs-dark-blue">Ciencia</h4>
                <p className="text-sm text-gray-500">Métodos modernos probados.</p>
              </div>
            </div>

            <button onClick={onBack} className="text-tropical-cyan font-heading font-extrabold uppercase tracking-widest flex items-center gap-2 hover:translate-x-2 transition-transform">
              <span>←</span> Volver al inicio
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
