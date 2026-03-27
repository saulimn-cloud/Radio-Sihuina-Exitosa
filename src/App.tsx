import { useState, useEffect, useRef } from 'react';
import { 
  Radio, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Newspaper, 
  Music2, 
  Megaphone, 
  CreditCard, 
  Play, 
  Pause,
  Facebook,
  Instagram,
  Youtube,
  Volume2,
  VolumeX
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const STREAM_URL = 'https://stream.zeno.fm/kpolj2y6j85uv';

const LOGO_URL = 'https://i.ibb.co/Xf8R8pY/logo-radio.jpg'; // URL of the logo provided by the user

const SERVICES = [
  {
    id: 'advertising',
    title: 'Publicidad Radial',
    description: 'Difusión de propagandas publicitarias para negocios y emprendimientos locales.',
    icon: Megaphone,
    color: 'bg-teal-100 text-teal-700'
  },
  {
    id: 'news',
    title: 'Noticias Locales',
    description: 'Información veraz y oportuna sobre lo que acontece en Accha, Paruro y el Cusco.',
    icon: Newspaper,
    color: 'bg-slate-100 text-slate-700'
  },
  {
    id: 'folklore',
    title: 'Folklore y Cultura',
    description: 'Promoción de nuestra música, danzas y tradiciones ancestrales de los pueblos.',
    icon: Music2,
    color: 'bg-emerald-100 text-emerald-700'
  },
  {
    id: 'messages',
    title: 'Mensajes y Comunicados',
    description: 'Servicio social para la difusión de avisos importantes a la comunidad.',
    icon: MessageSquare,
    color: 'bg-rose-100 text-rose-700'
  }
];

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    
    const audio = audioRef.current;
    
    if (isPlaying) {
      audio.src = STREAM_URL;
      audio.load();
      audio.play().catch(err => {
        console.error("Error playing stream:", err);
        setIsPlaying(false);
      });
    } else {
      audio.pause();
      audio.src = "";
    }

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#020617] selection:bg-teal-500/30">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border border-white/20 bg-slate-900">
                <img 
                  src={LOGO_URL} 
                  alt="Logo Radio Sihuina" 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl md:text-2xl tracking-tight text-white">
                Radio Sihuina
              </span>
              <span className="text-teal-400 font-black text-[10px] tracking-[0.4em] uppercase">Exitosa</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-10 text-xs font-bold uppercase tracking-widest text-slate-400">
            <a href="#inicio" className="hover:text-teal-400 transition-colors">Inicio</a>
            <a href="#servicios" className="hover:text-teal-400 transition-colors">Servicios</a>
            <a href="#nosotros" className="hover:text-teal-400 transition-colors">Nosotros</a>
            <a href="#contacto" className="bg-teal-600/10 text-teal-400 border border-teal-500/20 px-8 py-3 rounded-full hover:bg-teal-600 hover:text-white transition-all">Contacto</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Atmospheric background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-teal-600/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[100px]"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 py-2 px-5 rounded-full bg-white/5 border border-white/10 text-teal-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              Transmisión en Vivo desde Accha
            </div>
            <h1 className="text-6xl md:text-[100px] font-display font-extrabold leading-[0.85] mb-10 text-white tracking-tighter">
              LA VOZ QUE <br />
              <span className="text-gradient">UNE</span> A LOS <br />
              PUEBLOS
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-lg leading-relaxed font-light">
              Radio Sihuina Exitosa: Educación, cultura y progreso para nuestra región. Sintoniza la excelencia radial en <span className="text-white font-bold">96.1 FM</span>.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="btn-primary group"
              >
                {isPlaying ? <Pause className="w-6 h-6" fill="currentColor" /> : <Play className="w-6 h-6" fill="currentColor" />}
                <span className="text-lg uppercase tracking-tight">{isPlaying ? 'Detener Radio' : 'Escuchar Ahora'}</span>
              </button>
              <a 
                href="https://wa.me/51961069898" 
                target="_blank"
                className="btn-secondary"
              >
                <Phone className="w-5 h-5 text-teal-400" />
                <span>Publicidad</span>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(20,184,166,0.15)] group">
              <img 
                src="https://picsum.photos/seed/cusco-mountain-dark/1200/1500" 
                alt="Paisaje de Accha" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-90"></div>
              
              <div className="absolute top-10 right-10">
                <div className="glass-light px-6 py-3 rounded-2xl flex items-center gap-3">
                  <Radio className="w-5 h-5 text-teal-400" />
                  <span className="text-sm font-black text-white tracking-widest">96.1 FM</span>
                </div>
              </div>

              <div className="absolute bottom-12 left-12 right-12">
                <div className="p-8 glass rounded-[2rem] border-white/5">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
                      <Music2 className="w-10 h-10 animate-pulse" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-teal-400 uppercase tracking-[0.3em] mb-2">Sintonía Actual</p>
                      <p className="text-2xl font-display font-bold text-white tracking-tight">Cultura y Tradición</p>
                      <p className="text-sm text-slate-400">Accha, Paruro - Cusco</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-teal-500/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute top-20 -left-12 w-24 h-24 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-3xl -z-10 rotate-12 shadow-2xl opacity-50"></div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-40 bg-[#020617] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10">
            <div className="max-w-2xl">
              <div className="text-teal-400 font-black text-[10px] tracking-[0.5em] uppercase mb-4">Servicios Radiales</div>
              <h2 className="text-5xl md:text-7xl font-display font-extrabold text-white tracking-tighter leading-none">NUESTRA <br />PROGRAMACIÓN</h2>
            </div>
            <p className="text-slate-400 text-lg max-w-sm font-light leading-relaxed">
              Contenido de alta calidad diseñado para educar, informar y entretener a nuestra comunidad.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-10 rounded-[3rem] bg-white/5 border border-white/5 hover:bg-white/10 hover:border-teal-500/30 transition-all duration-500"
              >
                <div className={`w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mb-10 group-hover:scale-110 group-hover:bg-teal-500 group-hover:text-white transition-all duration-500`}>
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-5 text-white tracking-tight">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section id="nosotros" className="py-40 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-teal-600/10 rounded-full blur-[150px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-32 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-8">
                <div className="relative rounded-[3rem] overflow-hidden h-96 border border-white/10 group">
                  <img 
                    src="https://picsum.photos/seed/radio-studio-dark/600/800" 
                    alt="Estudio" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60"></div>
                </div>
                <div className="bg-teal-600 p-10 rounded-[3rem] text-center shadow-2xl shadow-teal-900/40">
                  <p className="text-5xl font-display font-black text-white mb-2">100%</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-teal-100">Cultura Local</p>
                </div>
              </div>
              <div className="pt-16 space-y-8">
                <div className="bg-white/5 border border-white/10 p-10 rounded-[3rem] text-center backdrop-blur-md">
                  <Radio className="w-12 h-12 mx-auto mb-6 text-teal-400" />
                  <p className="text-sm font-bold text-white leading-tight">Tecnología de Vanguardia</p>
                </div>
                <div className="relative rounded-[3rem] overflow-hidden h-96 border border-white/10 group">
                  <img 
                    src="https://picsum.photos/seed/cusco-tradition/600/800" 
                    alt="Tradición" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60"></div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="text-teal-400 font-black text-[10px] tracking-[0.5em] uppercase mb-6">Nuestra Identidad</div>
            <h2 className="text-5xl md:text-7xl font-display font-extrabold text-white mb-12 tracking-tighter leading-none">MÁS QUE UNA RADIO, <br /><span className="text-gradient">SOMOS IDENTIDAD</span>.</h2>
            
            <div className="space-y-12">
              {[
                { icon: MapPin, title: 'Ubicación en Accha', desc: 'Transmitimos desde el corazón de Paruro, conectando nuestra tierra con el mundo.' },
                { icon: CreditCard, title: 'Pagos Digitales', desc: 'Aceptamos Yape y efectivo para facilitar la difusión de tus anuncios.' },
                { icon: Radio, title: 'Educación y Cultura', desc: 'Programación enfocada en el desarrollo y fortalecimiento de nuestros pueblos.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-8 group">
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-teal-400 group-hover:bg-teal-500 group-hover:text-white transition-all duration-500">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-2xl mb-3 text-white tracking-tight">{item.title}</h4>
                    <p className="text-slate-400 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-40 bg-[#020617]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative p-16 md:p-24 rounded-[4rem] bg-gradient-to-br from-slate-900 to-slate-950 border border-white/5 overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px]"></div>
            
            <div className="relative z-10 text-center">
              <h2 className="text-5xl md:text-7xl font-display font-extrabold text-white mb-10 tracking-tighter">IMPULSA TU MARCA</h2>
              <p className="text-xl text-slate-400 mb-16 max-w-2xl mx-auto font-light leading-relaxed">
                Llega a miles de hogares con la radio líder en sintonía. Publicidad efectiva para tu negocio.
              </p>
              
              <div className="grid md:grid-cols-2 gap-10">
                <a 
                  href="https://wa.me/51961069898" 
                  target="_blank"
                  className="group bg-white/5 p-12 rounded-[3rem] border border-white/5 hover:border-teal-500/50 hover:bg-white/10 transition-all duration-500 flex flex-col items-center"
                >
                  <div className="w-20 h-20 rounded-3xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-8 group-hover:scale-110 transition-transform">
                    <Phone className="w-10 h-10" />
                  </div>
                  <h4 className="font-display font-bold text-2xl mb-3 text-white">WhatsApp</h4>
                  <p className="text-emerald-400 font-black text-4xl mb-2 tracking-tighter">961 069 898</p>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Atención 24/7</p>
                </a>

                <div className="group bg-white/5 p-12 rounded-[3rem] border border-white/5 hover:border-teal-500/50 hover:bg-white/10 transition-all duration-500 flex flex-col items-center">
                  <div className="w-20 h-20 rounded-3xl bg-teal-500/10 flex items-center justify-center text-teal-400 mb-8 group-hover:scale-110 transition-transform">
                    <CreditCard className="w-10 h-10" />
                  </div>
                  <h4 className="font-display font-bold text-2xl mb-6 text-white">Métodos de Pago</h4>
                  <div className="flex gap-4">
                    <span className="px-6 py-3 bg-teal-500/10 text-teal-400 rounded-2xl font-black text-xs border border-teal-500/20">YAPE</span>
                    <span className="px-6 py-3 bg-white/5 text-slate-400 rounded-2xl font-black text-xs border border-white/10">EFECTIVO</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-white/5 py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-20 mb-24">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-5 mb-10">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-white/20 bg-slate-900">
                  <img 
                    src={LOGO_URL} 
                    alt="Logo Radio Sihuina" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <span className="font-display font-black text-3xl tracking-tighter block leading-none text-white">
                    Radio Sihuina
                  </span>
                  <span className="text-teal-400 font-black text-xs tracking-[0.5em] uppercase">Exitosa</span>
                </div>
              </div>
              <p className="text-slate-400 text-lg leading-relaxed max-w-md font-light">
                Líderes en radiodifusión cultural y educativa en la provincia de Paruro. Conectando corazones, informando pueblos.
              </p>
            </div>
            
            <div>
              <h4 className="font-display font-bold mb-10 text-xs uppercase tracking-[0.3em] text-teal-500">Navegación</h4>
              <ul className="space-y-5 text-slate-400 font-light">
                <li><a href="#inicio" className="hover:text-white transition-colors">Inicio</a></li>
                <li><a href="#servicios" className="hover:text-white transition-colors">Servicios</a></li>
                <li><a href="#nosotros" className="hover:text-white transition-colors">Nosotros</a></li>
                <li><a href="#contacto" className="hover:text-white transition-colors">Contacto</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold mb-10 text-xs uppercase tracking-[0.3em] text-teal-500">Contacto</h4>
              <div className="space-y-8 text-slate-400 font-light">
                <div className="flex gap-5">
                  <MapPin className="w-5 h-5 text-teal-500 flex-shrink-0" />
                  <span>Accha, Paruro, Cusco</span>
                </div>
                <div className="flex gap-5">
                  <Phone className="w-5 h-5 text-teal-500 flex-shrink-0" />
                  <span>+51 961 069 898</span>
                </div>
                <div className="flex gap-8 pt-6">
                  <a href="#" className="text-slate-500 hover:text-teal-400 transition-all transform hover:scale-110"><Facebook className="w-7 h-7" /></a>
                  <a href="#" className="text-slate-500 hover:text-teal-400 transition-all transform hover:scale-110"><Instagram className="w-7 h-7" /></a>
                  <a href="#" className="text-slate-500 hover:text-teal-400 transition-all transform hover:scale-110"><Youtube className="w-7 h-7" /></a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-xs text-slate-500 font-bold uppercase tracking-widest">
            <p>© {new Date().getFullYear()} Radio Sihuina Exitosa. Todos los derechos reservados.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-white transition-colors">Privacidad</a>
              <a href="#" className="hover:text-white transition-colors">Términos</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Player (Mobile/Desktop) */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 left-8 right-8 md:left-auto md:right-8 md:w-[450px] glass rounded-[2.5rem] z-50 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="absolute -inset-2 bg-teal-500/20 rounded-2xl blur-lg animate-pulse"></div>
                  <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-white/20 bg-slate-900">
                    <img 
                      src={LOGO_URL} 
                      alt="Logo Radio Sihuina" 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
                    <p className="text-[10px] font-black text-teal-400 uppercase tracking-[0.3em]">En Vivo Ahora</p>
                  </div>
                  <p className="text-xl font-display font-bold text-white truncate leading-tight">Radio Sihuina Exitosa</p>
                  <p className="text-xs text-slate-400">96.1 FM - Accha, Paruro</p>
                </div>
                <button 
                  onClick={() => setIsPlaying(false)}
                  className="w-14 h-14 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all border border-white/10"
                >
                  <Pause className="w-6 h-6 text-white" fill="currentColor" />
                </button>
              </div>

              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className="text-teal-400 hover:text-teal-300 transition-colors"
                >
                  {isMuted || volume === 0 ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                </button>
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.01" 
                  value={volume} 
                  onChange={(e) => {
                    setVolume(parseFloat(e.target.value));
                    if (isMuted) setIsMuted(false);
                  }}
                  className="flex-1 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
