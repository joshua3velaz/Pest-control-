
import React from 'react';

const MiddleCTA: React.FC = () => {
  const steps = [
    {
      num: "1",
      title: "Contacto",
      desc: "Llamas o escribes por WhatsApp (envía foto del problema si puedes para orientarte mejor)."
    },
    {
      num: "2",
      title: "Inspección",
      desc: "Inspección gratis + diagnóstico honesto en tu propiedad en cualquier pueblo del Área Sur."
    },
    {
      num: "3",
      title: "Solución",
      desc: "Tratamiento efectivo + prevención personalizada + garantía por escrito de resultados."
    }
  ];

  return (
    <section className="relative py-24 bg-ppcs-dark-blue overflow-hidden text-white">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-vibrant-grass opacity-10 skew-x-12 transform translate-x-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold mb-4 uppercase tracking-tighter italic italic">Así funciona (3 pasos)</h2>
          <p className="text-tropical-cyan font-bold tracking-[0.2em] uppercase text-sm">Proceso claro, resultados inmediatos</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, idx) => (
            <div key={idx} className="relative p-10 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-sm text-center group hover:bg-white/10 transition-colors">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-14 h-14 bg-vibrant-grass rounded-full flex items-center justify-center font-heading font-extrabold text-2xl shadow-2xl">
                {step.num}
              </div>
              <h3 className="text-2xl font-heading font-extrabold mt-4 mb-4 uppercase tracking-wider">{step.title}</h3>
              <p className="text-white/70 font-semibold text-lg leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 opacity-90">
            {[
              { label: "Cucarachas", val: "Control + Prevención" },
              { label: "Hormigas", val: "Control por Especie" },
              { label: "Termitas", val: "Inspección + Plan" },
              { label: "Roedores", val: "Control + Exclusión" }
            ].map((item) => (
              <div key={item.label} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center">
                <p className="font-heading font-extrabold text-base text-vibrant-grass mb-1">{item.label}</p>
                <p className="text-white/60 font-body text-xs uppercase font-bold tracking-widest">{item.val}</p>
              </div>
            ))}
          </div>
          <button className="bg-alert-orange hover:bg-orange-600 text-white font-heading font-extrabold px-14 py-6 rounded-2xl shadow-2xl transition-all transform hover:-translate-y-1 uppercase tracking-wider text-xl">
            Solicitar Inspección Gratis
          </button>
        </div>
      </div>
    </section>
  );
};

export default MiddleCTA;
