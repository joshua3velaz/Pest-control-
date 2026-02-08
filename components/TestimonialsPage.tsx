
import React from 'react';

const TestimonialsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const fullReviews = [
    { name: "Juan Rivera", loc: "Ponce", stars: 5, date: "Enero 2025", text: "Excelente servicio! Atendieron mi problema de comején con mucha profesionalidad. Me explicaron cómo evitar que volvieran. Muy recomendados." },
    { name: "Maria Santos", loc: "Guayama", stars: 5, date: "Diciembre 2024", text: "Son puntuales y súper limpios trabajando. He usado otras compañías antes, pero PPCS es la única que realmente acabó con las hormigas." },
    { name: "Carlos Gomez", loc: "Coamo", stars: 5, date: "Noviembre 2024", text: "Personal certificado que sabe lo que hace. Me dieron garantía por escrito y el precio fue el más claro de todos los que llamé." },
    { name: "Elena Ramos", loc: "Santa Isabel", stars: 5, date: "Febrero 2025", text: "Muy amables y el tratamiento para mosquitos en el patio funcionó de maravilla. Mis nietos ahora pueden jugar fuera." },
    { name: "Roberto Torres", loc: "Salinas", stars: 4, date: "Octubre 2024", text: "Buen precio y servicio rápido. Tuve un pequeño problema de coordinación al principio pero lo resolvieron de inmediato." },
  ];

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-vibrant-grass text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6">Lo Que Dicen Nuestros Clientes</h1>
        <p className="text-xl opacity-90 max-w-2xl mx-auto font-semibold">
          Nuestra mejor carta de presentación es la satisfacción de miles de familias en el Área Sur.
        </p>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {fullReviews.map((r, i) => (
            <div key={i} className="break-inside-avoid bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex text-yellow-500 mb-4">
                {Array.from({ length: r.stars }).map((_, idx) => <span key={idx}>★</span>)}
              </div>
              <p className="text-ppcs-dark-blue font-semibold italic text-lg mb-6 leading-relaxed">"{r.text}"</p>
              <div className="flex justify-between items-end border-t border-gray-200 pt-6">
                <div>
                  <h4 className="font-heading font-extrabold text-ppcs-dark-blue">{r.name}</h4>
                  <p className="text-xs text-vibrant-grass font-bold uppercase tracking-widest">{r.loc}, PR</p>
                </div>
                <span className="text-[10px] text-gray-400 font-bold uppercase">{r.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button onClick={onBack} className="text-gray-400 hover:text-ppcs-dark-blue font-heading font-extrabold uppercase tracking-widest transition-colors">
            Volver
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsPage;
