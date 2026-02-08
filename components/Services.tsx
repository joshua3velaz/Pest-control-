
import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Comején / Termitas",
      desc: "Subterráneo y madera seca. Inspección técnica profunda + plan de tratamiento especializado para proteger tu propiedad.",
      icon: "🪵",
      action: "Inspección Gratis"
    },
    {
      title: "Cucarachas",
      desc: "Control rápido de nidos + sellado perimetral recomendado para evitar que vuelvan a entrar a tu hogar o negocio.",
      icon: "🪳",
      action: "Cotización Gratis"
    },
    {
      title: "Hormigas",
      desc: "Identificación de especie (hormiga brava, loca, etc.) + cebo profesional + barrera protectora invisible.",
      icon: "🐜",
      action: "Cotización Gratis"
    },
    {
      title: "Roedores",
      desc: "Exclusión de puntos de entrada + trampas de seguridad + seguimiento constante hasta eliminar la plaga.",
      icon: "🐀",
      action: "Inspección Gratis"
    },
    {
      title: "Mosquitos / Patio",
      desc: "Tratamiento de áreas verdes + prevención de criaderos y estancamientos. Disfruta tu patio sin picadas.",
      icon: "🌿",
      action: "Solicitar Plan"
    },
    {
      title: "Comercial",
      desc: "Programas recurrentes + sanitización profunda según necesidad. Cumple con todos los requisitos de salud.",
      icon: "🏢",
      action: "Cotización Gratis"
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 text-center mb-16">
        <span className="text-vibrant-grass font-heading font-extrabold uppercase tracking-widest text-sm mb-4 block">SOLUCIONES POR PROBLEMA</span>
        <h2 className="text-ppcs-dark-blue font-heading font-extrabold text-4xl md:text-5xl mb-4">¿Qué problema tienes hoy?</h2>
        <div className="w-24 h-1.5 bg-vibrant-grass mx-auto rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, idx) => (
          <div key={idx} className="bg-white p-10 rounded-[32px] shadow-xl border border-gray-100 transition-all hover:border-tropical-cyan group">
            <div className="text-6xl mb-8 transform group-hover:scale-110 transition-transform">{service.icon}</div>
            <h3 className="font-heading font-extrabold text-2xl mb-4 text-ppcs-dark-blue">{service.title}</h3>
            <p className="text-gray-600 font-semibold mb-10 text-base leading-relaxed h-24 overflow-hidden">
              {service.desc}
            </p>
            <button className="w-full py-4 rounded-2xl font-heading font-extrabold text-sm uppercase tracking-widest bg-gray-50 text-ppcs-dark-blue hover:bg-tropical-cyan hover:text-white transition-all shadow-sm">
              {service.action}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
