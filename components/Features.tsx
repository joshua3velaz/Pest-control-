
import React from 'react';

const Features: React.FC = () => {
  const items = [
    {
      icon: "🛡️",
      title: "Tratamiento seguro",
      desc: "Opciones seguras para familias y mascotas. Explicamos detalladamente el plan de acción antes de aplicar cualquier producto."
    },
    {
      icon: "⏱️",
      title: "Citas rápidas en Área Sur",
      desc: "Atención prioritaria en 24–48h en Ponce, Guayama y pueblos limítrofes. Sabemos que tu tranquilidad es urgente."
    },
    {
      icon: "✅",
      title: "Licenciados + Experiencia local",
      desc: "Más de 15 años combatiendo plagas tropicales específicas de Puerto Rico con licencia #3840 al día."
    }
  ];

  return (
    <section className="relative -mt-16 z-30 pb-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 transform transition hover:-translate-y-2 group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">
                {item.icon}
              </div>
              <h3 className="font-heading font-extrabold text-xl mb-3 text-ppcs-dark-blue">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed font-body font-semibold">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
