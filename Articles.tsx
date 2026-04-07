import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breaking News Ticker */}
      <div className="mb-8 border-y-2 border-[#1a1a1a] py-2 overflow-hidden bg-white">
        <div className="flex whitespace-nowrap animate-ticker">
          {[
            "ÚLTIMA HORA: DESCUBREN AGUA EN MARTE",
            "CIENCIA HOY: NUEVO AVANCE EN FUSIÓN NUCLEAR",
            "TECNOLOGÍA: IA DE GEMINI REVOLUCIONA EL AULA",
            "ESPACIO: EL TELESCOPIO WEBB CAPTA UNA SUPERNOVA",
            "BIOLOGÍA: NUEVA ESPECIE DE RANA EN EL AMAZONAS"
          ].map((text, i) => (
            <span key={i} className="text-xs font-black uppercase tracking-widest mx-8">
              {text}
            </span>
          ))}
        </div>
      </div>

      <div className="newspaper-grid">
        
        {/* Main Headline Section */}
        <div className="col-span-12 lg:col-span-8 border-b lg:border-b-0 lg:border-r border-[#1a1a1a]/20 pb-10 lg:pb-0 lg:pr-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a] mb-4 block border-b border-[#1a1a1a] pb-1 w-fit">
              Gran Reportaje
            </span>
            <Link to="/articulos" className="group">
              <h2 className="text-5xl md:text-7xl font-black text-[#1a1a1a] mb-6 leading-[0.9] group-hover:opacity-80 transition-opacity">
                EL FUTURO DE LA ENERGÍA SE ESCRIBE CON ÁTOMOS Y SOL
              </h2>
            </Link>
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-2/3">
                <div className="overflow-hidden border border-[#1a1a1a] mb-4">
                  <img 
                    src="https://picsum.photos/seed/energy/800/500" 
                    alt="Energía" 
                    className="w-full grayscale hover:grayscale-0 transition-all duration-500 mb-0 img-magnify"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-lg leading-relaxed text-justify drop-cap">
                  La humanidad se encuentra en una encrucijada energética sin precedentes. Mientras los combustibles fósiles 
                  comienzan su declive inevitable, nuevas tecnologías emergen para iluminar nuestro camino. Desde la fusión 
                  nuclear hasta paneles solares de perovskita, el laboratorio del mundo no descansa. En esta edición especial, 
                  analizamos cómo los estudiantes de hoy serán los ingenieros que dominen estas fuerzas mañana.
                </p>
              </div>
              <div className="w-full md:w-1/3 space-y-6">
                <div className="bg-[#1a1a1a] text-[#f4f1ea] p-6">
                  <h3 className="text-xl font-bold mb-4 border-b border-[#f4f1ea]/20 pb-2">EDITORIAL</h3>
                  <p className="text-sm leading-relaxed italic">
                    "La curiosidad es el motor que mueve la ciencia. Sin preguntas, no hay respuestas; y sin respuestas, 
                    estamos condenados a la oscuridad del desconocimiento."
                  </p>
                  <p className="text-xs mt-4 font-bold text-right">— El Editor</p>
                </div>
                <div className="border-t-2 border-[#1a1a1a] pt-4">
                  <h4 className="text-sm font-bold mb-2">EN ESTA EDICIÓN:</h4>
                  <ul className="text-xs space-y-2 font-bold uppercase tracking-tighter">
                    <li>• IA: ¿Amiga o Enemiga? (Pág. 4)</li>
                    <li>• Experimentos con Sal (Pág. 7)</li>
                    <li>• El Clima en Cifras (Pág. 12)</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sidebar Section */}
        <div className="col-span-12 lg:col-span-4 space-y-10">
          {/* AI Chat Promo */}
          <div className="border-b-2 border-[#1a1a1a] pb-8">
            <h3 className="text-2xl font-black mb-4">CONSULTORIO IA</h3>
            <div className="p-4 border border-[#1a1a1a] bg-white">
              <p className="text-sm mb-4">
                ¿Dudas con la tabla periódica? ¿No entiendes la Ley de Ohm? 
                Alison, nuestra asistente basada en Gemini AI, responde a tus cartas al instante.
              </p>
              <Link to="/chat" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest border-b-2 border-[#1a1a1a] hover:opacity-60">
                Consultar a Alison <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* News Snippets */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] bg-[#1a1a1a] text-[#f4f1ea] px-2 py-1 w-fit">
              ÚLTIMA HORA
            </h3>
            {[
              { tag: "Espacio", title: "Nuevo telescopio detecta galaxias de hace 13 mil millones de años" },
              { tag: "Biología", title: "Descubren una nueva especie de rana que brilla en la oscuridad" },
              { tag: "Tecnología", title: "Baterías de sal: La nueva promesa para el almacenamiento" }
            ].map((news, i) => (
              <div key={i} className="border-b border-[#1a1a1a]/20 pb-4 last:border-0">
                <span className="text-[10px] font-bold uppercase text-[#1a1a1a]/60">{news.tag}</span>
                <h4 className="text-md font-bold leading-tight hover:underline cursor-pointer">
                  {news.title}
                </h4>
              </div>
            ))}
          </div>

          {/* Ad Space */}
          <div className="border-4 border-double border-[#1a1a1a] p-6 text-center">
            <Sparkles className="w-8 h-8 mx-auto mb-4 text-[#1a1a1a]" />
            <h4 className="text-lg font-black mb-2">SUSCRÍBETE AL SABER</h4>
            <p className="text-xs italic">Recibe ScienceLab en tu correo cada semana.</p>
          </div>

          {/* Classifieds Section */}
          <div className="border-2 border-[#1a1a1a] p-4 bg-white">
            <h3 className="text-xs font-black uppercase tracking-widest border-b border-[#1a1a1a] mb-4 pb-1">
              AVISOS CLASIFICADOS
            </h3>
            <div className="space-y-4 text-[10px] leading-tight">
              <div className="border-b border-dotted border-[#1a1a1a]/40 pb-2">
                <span className="font-black uppercase">SE BUSCA:</span> Estudiantes con curiosidad insaciable para proyecto de robótica. Contactar en Lab 302.
              </div>
              <div className="border-b border-dotted border-[#1a1a1a]/40 pb-2">
                <span className="font-black uppercase">PERDIDO:</span> Microscopio de bolsillo. Recompensa: un set de diapositivas de bacterias.
              </div>
              <div className="border-b border-dotted border-[#1a1a1a]/40 pb-2">
                <span className="font-black uppercase">VENTA:</span> Calculadora científica semi-nueva. Solo 10 créditos escolares.
              </div>
              <div>
                <span className="font-black uppercase">CURSO:</span> Introducción a la Astrofísica. Sábados 10:00 AM.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="mt-20 border-t-4 border-[#1a1a1a] pt-10 text-center">
        <div className="inline-block border-2 border-[#1a1a1a] px-10 py-4">
          <span className="text-sm font-bold uppercase tracking-[0.5em]">
            CIENCIA • TECNOLOGÍA • FUTURO
          </span>
        </div>
      </div>
    </div>
  );
}
