import React, { useRef } from 'react';
import { motion } from "motion/react";
import { 
  Instagram, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  ShieldCheck,
  Clock,
  Sparkles,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Logo } from "./components/Logo";

const LOCATIONS = [
  { 
    name: "Nordelta", 
    address: "Avenida del Mirador 430", 
    mapUrl: "https://maps.app.goo.gl/NfPPFCbuJR1AvA6d7",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3291.606243876024!2d-58.6481267!3d-34.411326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bca3f6e5223387%3A0x889895088c4995f!2sAv.%20del%20Mirador%20430%2C%20B1670%20Nordelta%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1709038000000!5m2!1ses-419!2sar"
  },
  { 
    name: "Lomas de Zamora", 
    address: "Manuel Acevedo 83", 
    mapUrl: "https://maps.app.goo.gl/kYsn3RP8UMgPURKt8",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3278.472145321456!2d-58.402123!3d-34.761234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcd29555555555%3A0x5555555555555555!2sManuel%20Acevedo%2083%2C%20B1832%20Lomas%20de%20Zamora%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1709038000000!5m2!1ses-419!2sar"
  },
  { 
    name: "Flores", 
    address: "Avenida Gaona 3707", 
    mapUrl: "https://maps.app.goo.gl/va5aCFVEYVa6Jt2k6",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.456789012345!2d-58.476543!3d-34.623456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcc98765432109%3A0x1234567890abcdef!2sAv.%20Gaona%203707%2C%20C1407%20CABA!5e0!3m2!1ses-419!2sar!4v1709038000000!5m2!1ses-419!2sar"
  }
];

interface Treatment {
  title: string;
  description: string;
  image?: string;
  video?: string;
}

const TREATMENTS: Treatment[] = [
  {
    title: "Ácido Hialurónico",
    description: "Rellenos faciales para labios, ojeras y surcos, devolviendo volumen y juventud.",
    image: "https://clinicaityos.com/storage/2020/10/Diseno-sin-titulo-21-1.jpg"
  },
  {
    title: "Toxina Botulínica",
    description: "Suaviza arrugas de expresión y previene líneas de tiempo con resultados naturales.",
    image: "https://ramirezgalvez.com/wp-content/uploads/2025/02/toxina-butolinica.png"
  },
  {
    title: "Bioestimuladores",
    description: "Estimula la producción propia de colágeno para mejorar la firmeza y calidad de la piel.",
    image: "https://innovacionclinica.com/wp-content/uploads/2025/09/image-30.jpg"
  },
  {
    title: "Hilos Tensores",
    description: "Efecto lifting sin cirugía para redefinir el contorno facial y tensar la piel.",
    image: "https://carmenjguerra.com/wp-content/uploads/2022/05/BBF6848.jpg"
  },
  {
    title: "Láser",
    description: "Tecnología avanzada para manchas, cicatrices y rejuvenecimiento cutáneo profundo.",
    image: "https://draarana.com/wp-content/uploads/2024/06/laser-co2-o-radiofrecuencia-3-994x663.jpg"
  },
  {
    title: "Armonización Facial",
    description: "Abordaje integral para equilibrar las facciones y resaltar tu belleza natural.",
    image: "https://www.aclinica.es/wp-content/uploads/2025/04/armonizacion-facial.jpg"
  }
];

const TESTIMONIALS = [
  {
    name: "María G.",
    text: "Excelente atención de la Dra. Burgos. Me hice un relleno de labios y el cambio fue increíble pero muy natural.",
    stars: 5
  },
  {
    name: "Julieta R.",
    text: "Las sedes son hermosas y el equipo médico es súper profesional. Muy conforme con mis labios.",
    stars: 5
  },
  {
    name: "Sofía M.",
    text: "Buscaba algo sutil y la Dra. entendió perfecto lo que quería. Súper recomendada.",
    stars: 5
  }
];

export default function App() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation Header */}
      <nav className="bg-black text-white py-4 sticky top-0 z-50 border-b border-white/10">
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Logo className="h-16 w-auto" />
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-[10px] font-bold tracking-[0.2em] uppercase">
            <a href="#" className="text-gold hover:text-white transition-colors">Inicio</a>
            <a href="#tratamientos" className="hover:text-gold transition-colors">Tratamientos</a>
            <a href="https://wa.me/5491168891414" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Contacto</a>
            <a href="#sedes" className="hover:text-gold transition-colors">Sedes</a>
          </div>

          <div className="md:hidden w-10" /> {/* Spacer for mobile balance */}
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-black py-12">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://grupolecaros.com/constructora/wp-content/uploads/2024/07/Escena5_2-1.jpg" 
            alt="Background" 
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-white flex flex-col items-center justify-center"
          >
            {/* Typographic Logo */}
            <div className="relative flex items-center justify-center w-full mb-6">
              <Logo className="w-full max-w-3xl h-auto drop-shadow-[0_0_40px_rgba(209,190,168,0.15)]" />
              <div className="absolute inset-0 flex items-center justify-center -z-10">
                <div className="w-full max-w-lg h-32 bg-gold/5 blur-[100px] rounded-full" />
              </div>
            </div>

            <h1 className="text-sm md:text-base font-bold tracking-[0.25em] text-gold uppercase max-w-xl leading-relaxed opacity-90">
              Resaltamos tu belleza sin cambiar tu esencia. Resultados naturales sin cirugía en minutos!
            </h1>
          </motion.div>
        </div>
      </header>

      {/* Value Proposition - Transformations */}
      <section id="tratamientos" className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-bordeaux mb-6">Nuestros Tratamientos</h2>
              <p className="text-lg text-stone-600">
                Excelencia médica y resultados naturales en cada procedimiento.
              </p>
            </div>
          </div>

          {/* Navigation Buttons - Positioned Left and Right */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 z-10 flex justify-between pointer-events-none px-2 md:-mx-4">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full bg-white/80 backdrop-blur border border-stone-200 flex items-center justify-center text-bordeaux hover:bg-bordeaux hover:text-white transition-all shadow-lg pointer-events-auto"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full bg-white/80 backdrop-blur border border-stone-200 flex items-center justify-center text-bordeaux hover:bg-bordeaux hover:text-white transition-all shadow-lg pointer-events-auto"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div 
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {TREATMENTS.map((t, idx) => (
              <motion.div 
                key={idx}
                className="min-w-[300px] md:min-w-[400px] snap-start bg-light-gray rounded-3xl overflow-hidden shadow-sm border border-stone-100"
              >
                <div className="h-64 overflow-hidden relative bg-stone-200">
                  <img src={t.image} alt={t.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-bordeaux">
                    Resultados
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3 text-bordeaux">{t.title}</h3>
                  <p className="text-stone-600 mb-6 leading-relaxed h-20 overflow-hidden">{t.description}</p>
                  <a 
                    href="https://wa.me/5491168891414" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-bordeaux font-bold flex items-center gap-2 hover:gap-3 transition-all uppercase text-xs tracking-widest"
                  >
                    Consultar <ArrowRight size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Quality Section */}
      <section className="py-24 text-white overflow-hidden relative bg-[#121212]">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-20 pointer-events-none">
          <Sparkles size={400} className="text-gold" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                ¿Por qué elegir a la <br/><span className="text-gold italic drop-shadow-[0_2px_10px_rgba(212,175,55,0.3)]">Dra. Cintia Burgos?</span>
              </h2>
              <div className="space-y-6">
                {[
                  { icon: <ShieldCheck className="text-gold" />, title: "Seguridad Médica", desc: "Todos los procedimientos son realizados por médicos especialistas certificados." },
                  { icon: <Sparkles className="text-gold" />, title: "Insumos Premium", desc: "Utilizamos marcas líderes como Belotero, Juvederm, Radiesse, Sculptra y más!" },
                  { icon: <Clock className="text-gold" />, title: "Atención Personalizada", desc: "Cada rostro es único. Diseñamos un plan a tu medida." },
                  { icon: <CheckCircle2 className="text-gold" />, title: "Resultados Naturales", desc: "Nuestra filosofía es 'menos es más'. Buscamos tu mejor versión." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="mt-1 transform group-hover:scale-110 transition-transform">{item.icon}</div>
                    <div>
                      <h4 className="text-xl font-bold text-gold group-hover:text-white transition-colors">{item.title}</h4>
                      <p className="text-stone-300 group-hover:text-stone-100 transition-colors">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="absolute -inset-4 bg-gold/10 blur-3xl rounded-full" />
              <div className="relative border border-gold/20 rounded-3xl overflow-hidden p-1 bg-gradient-to-br from-gold/20 to-transparent">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop" 
                  alt="Medical Excellence" 
                  className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof - Testimonials */}
      <section className="py-24 bg-light-gray">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-bordeaux mb-4">Lo que dicen nuestros pacientes</h2>
            <div className="flex justify-center gap-1 text-gold">
              <Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" />
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm relative">
                <div className="text-gold mb-4 flex">
                  {Array.from({length: t.stars}).map((_, s) => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <p className="text-stone-600 italic mb-6">"{t.text}"</p>
                <p className="font-bold text-bordeaux">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section id="sedes" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-bordeaux mb-4">Nuestras Sedes</h2>
            <p className="text-stone-600">Encontranos en los puntos más exclusivos de Buenos Aires.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {LOCATIONS.map((loc, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-100 flex flex-col">
                <div className="h-64 w-full">
                  <iframe 
                    src={loc.embedUrl} 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title={loc.name}
                  ></iframe>
                </div>
                <div className="p-6 text-center flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-bordeaux mb-2">{loc.name}</h3>
                    <p className="text-stone-500 text-xs mb-4">{loc.address}</p>
                  </div>
                  <a 
                    href={loc.mapUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-xs font-bold uppercase tracking-widest text-gold border-b border-gold pb-1 hover:text-bordeaux hover:border-bordeaux transition-colors inline-block self-center"
                  >
                    Ampliar el mapa
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-stone-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://picsum.photos/seed/texture/1920/1080" className="w-full h-full object-cover grayscale" alt="Texture" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">¿Lista para dar el primer paso?</h2>
          <p className="text-xl text-stone-300 mb-12 max-w-2xl mx-auto">
            Agendá tu consulta de evaluación y descubrí el tratamiento ideal para vos.
          </p>
          <a 
            href="https://wa.me/5491168891414" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block gold-gradient text-bordeaux font-bold px-12 py-5 rounded-full text-lg hover:scale-105 transition-transform shadow-2xl uppercase tracking-widest"
          >
            Quiero agendar mi turno ahora
          </a>
        </div>
      </section>

      {/* Footer - Legal Transparency */}
      <footer className="bg-[#550000] text-white py-16 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Logo className="h-20 w-auto brightness-0 invert" />
              </div>
              <p className="text-stone-300 text-sm max-w-md mb-6 leading-relaxed">
                Especialistas en medicina estética avanzada. Brindamos tratamientos seguros y efectivos para resaltar tu belleza natural en nuestras sedes de Nordelta, Lomas de Zamora y Flores.
              </p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/dra.burgos_equipomedico/?hl=es" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gold hover:bg-gold hover:text-bordeaux transition-all">
                  <Instagram size={20} />
                </a>
                <a href="https://www.instagram.com/dra.burgos/?hl=es" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gold hover:bg-gold hover:text-bordeaux transition-all">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-gold mb-6 uppercase text-xs tracking-widest">Contacto</h4>
              <ul className="space-y-4 text-sm text-stone-300">
                <li className="flex items-center gap-2">
                  <Phone size={14} className="text-gold" /> 
                  <a href="tel:+541178264729" className="hover:text-gold transition-colors">+54 117826-4729</a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={14} className="text-gold" /> 
                  <a href="tel:+541168891414" className="hover:text-gold transition-colors">+54 116889-1414</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={14} className="text-gold" /> 
                  <a href="mailto:dra.burgos10@gmail.com" className="hover:text-gold transition-colors">Mail: dra.burgos10@gmail.com</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gold mb-6 uppercase text-xs tracking-widest">Legal</h4>
              <ul className="space-y-4 text-sm text-stone-300">
                <li><a href="#" className="hover:text-gold transition-colors">Política de Privacidad</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Términos y Condiciones</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 text-center">
            <p className="text-[10px] text-stone-300 uppercase tracking-widest mb-4">
              © {new Date().getFullYear()} Dra. Cintia Burgos - Todos los derechos reservados
            </p>
            <p className="text-[10px] text-stone-400 max-w-3xl mx-auto leading-relaxed">
              DISCLAIMER: Este sitio no forma parte de Meta Platforms, Inc. ni de Google LLC. Además, este sitio NO está avalado por Meta ni Google de ninguna manera. Los resultados pueden variar de persona a persona. Toda la información médica proporcionada tiene fines informativos y no sustituye la consulta profesional.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
