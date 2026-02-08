
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      result: "“Termitas controladas y sellado preventivo. En 48h ya se notó el cambio.”",
      name: "Juan Rivera",
      loc: "Ponce, PR",
      text: "Excelente servicio! Atendieron mi problema de comején con mucha profesionalidad. Me explicaron cómo evitar que volvieran. Muy recomendados.",
      img: "https://i.pravatar.cc/150?u=juan"
    },
    {
      result: "“Por fin un plan real contra hormigas y cucarachas tropicales.”",
      name: "Maria Santos",
      loc: "Guayama, PR",
      text: "Son puntuales y súper limpios trabajando. He usado otras compañías antes, pero PPCS es la única que realmente acabó con las hormigas.",
      img: "https://i.pravatar.cc/150?u=maria"
    },
    {
      result: "“Llegaron puntual y me explicaron cómo prevenir. Servicio serio.”",
      name: "Carlos Gomez",
      loc: "Coamo, PR",
      text: "Personal certificado que sabe lo que hace. Me dieron garantía por escrito y el precio fue el más claro de todos los que llamé.",
      img: "https://i.pravatar.cc/150?u=carlos"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="bg-tropical-cyan/10 text-tropical-cyan font-heading font-bold px-6 py-2 rounded-full text-sm uppercase tracking-widest">VOCES LOCALES</span>
          <h2 className="text-ppcs-dark-blue font-heading font-extrabold text-4xl md:text-5xl mt-6">Lo que dicen en el Área Sur</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-10 rounded-[40px] shadow-xl border border-gray-50 flex flex-col justify-between hover:shadow-2xl transition-all relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-2 h-full bg-vibrant-grass opacity-20 group-hover:opacity-100 transition-opacity"></div>
              <div>
                <p className="text-ppcs-dark-blue font-heading font-extrabold text-xl mb-6 leading-tight italic">
                  {r.result}
                </p>
                <p className="text-gray-500 mb-10 leading-relaxed text-base font-semibold italic font-body">
                  {r.text}
                </p>
              </div>
              <div className="flex items-center gap-4 border-t border-gray-100 pt-8">
                <img src={r.img} alt={r.name} className="w-14 h-14 rounded-full ring-4 ring-gray-50" />
                <div>
                  <h4 className="font-heading font-extrabold text-ppcs-dark-blue leading-none text-lg">{r.name}</h4>
                  <p className="text-xs text-vibrant-grass font-bold uppercase tracking-widest mt-1">{r.loc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
