import React from 'react';

interface FooterProps {
  setView: (view: 'home' | 'about' | 'services' | 'services2' | 'services3' | 'testimonials' | 'contact') => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="bg-ppcs-dark-blue text-white pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
          {/* Brand Info */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <span className="bg-white text-ppcs-dark-blue font-heading font-extrabold px-3 py-1 rounded-sm text-xl">PPCS</span>
              <span className="font-heading font-bold text-lg uppercase tracking-tight">Professional Services</span>
            </div>
            <p className="text-white/60 font-body leading-relaxed text-sm font-semibold">
              Sirviendo a Ponce, Guayama, Coamo y todo el Área Sur con soluciones de control de plagas licenciadas. Tu salud y ambiente son nuestra prioridad.
            </p>
            <div className="flex gap-4">
              {['FB', 'IG', 'WA'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-vibrant-grass transition-colors font-bold text-xs">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="font-heading font-extrabold text-sm uppercase tracking-[0.3em] text-tropical-cyan">Navegación</h4>
            <ul className="space-y-4 font-body font-bold text-sm opacity-70">
              <li><button onClick={() => setView('home')} className="hover:text-vibrant-grass transition-colors">Inicio</button></li>
              <li><button onClick={() => setView('about')} className="hover:text-vibrant-grass transition-colors">Sobre Nosotros</button></li>
              <li><button onClick={() => setView('services')} className="hover:text-vibrant-grass transition-colors">Servicios</button></li>
              <li><button onClick={() => setView('services2')} className="hover:text-vibrant-grass transition-colors">Service/2</button></li>
              <li><button onClick={() => setView('services3')} className="hover:text-vibrant-grass transition-colors">Service/3</button></li>
              <li><button onClick={() => setView('testimonials')} className="hover:text-vibrant-grass transition-colors">Testimonios</button></li>
              <li><button onClick={() => setView('contact')} className="hover:text-vibrant-grass transition-colors">Contacto</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <h4 className="font-heading font-extrabold text-sm uppercase tracking-[0.3em] text-tropical-cyan">Contacto</h4>
            <div className="space-y-6 font-body text-sm font-bold">
              <div className="flex gap-4">
                <span className="text-vibrant-grass text-xl">📍</span>
                <p className="opacity-70 leading-relaxed">Área Sur, Puerto Rico <br />Benjamín Guzmán</p>
              </div>
              <div className="flex gap-4">
                <span className="text-vibrant-grass text-xl">📞</span>
                <div className="opacity-70">
                   <p>(787) 547-2946</p>
                   <p>(787) 437-2153</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-vibrant-grass text-xl">✉️</span>
                <p className="opacity-70">ppcscontroldeplagas@gmail.com</p>
              </div>
            </div>
          </div>

          {/* License Info */}
          <div className="space-y-8">
             <h4 className="font-heading font-extrabold text-sm uppercase tracking-[0.3em] text-tropical-cyan">Certificación</h4>
            <div className="bg-white/5 p-8 rounded-[30px] border border-white/10 text-center">
              <div className="text-4xl font-heading font-extrabold mb-2 text-vibrant-grass">#3840</div>
              <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Licencia Dept. Salud y Agricultura</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between text-center gap-8 opacity-40 text-[10px] font-bold uppercase tracking-widest">
          <p>© 2025 PPCS - Professional Pest Control Services. All rights reserved.</p>
          <p className="italic font-bold text-vibrant-grass">"Protegiendo tu salud y el ambiente que te rodea"</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;