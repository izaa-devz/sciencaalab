import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Sparkles, Loader2, BookOpen, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { simplifyConcept, summarizeText } from '@/src/services/gemini';

const ARTICLES = [
  {
    id: 1,
    title: "El misterio de la materia oscura",
    excerpt: "Representa el 85% de la materia del universo, pero no podemos verla. ¿Qué es exactamente?",
    content: "La materia oscura es una forma de materia que no emite, absorbe ni refleja luz, lo que la hace invisible para los telescopios convencionales. Su existencia se infiere a través de sus efectos gravitacionales en la materia visible, como las galaxias y los cúmulos de galaxias. Los científicos creen que actúa como un 'pegamento' cósmico que mantiene unidas a las galaxias.",
    image: "https://picsum.photos/seed/space/600/400"
  },
  {
    id: 2,
    title: "La revolución de la edición genética",
    excerpt: "CRISPR-Cas9 está cambiando la forma en que entendemos la biología y la medicina.",
    content: "CRISPR-Cas9 es una herramienta molecular que permite a los científicos editar el ADN de organismos vivos con una precisión sin precedentes. Funciona como unas 'tijeras moleculares' que pueden cortar secuencias específicas de ADN y reemplazarlas por otras. Esto tiene el potencial de curar enfermedades genéticas, pero también plantea importantes dilemas éticos.",
    image: "https://picsum.photos/seed/dna/600/400"
  },
  {
    id: 3,
    title: "Energías renovables: El futuro es hoy",
    excerpt: "Cómo el sol, el viento y el agua están reemplazando a los combustibles fósiles.",
    content: "Las energías renovables son aquellas que se obtienen de fuentes naturales virtualmente inagotables. La energía solar utiliza paneles fotovoltaicos para convertir la luz del sol en electricidad. La energía eólica aprovecha la fuerza del viento mediante aerogeneradores. Estas tecnologías son clave para combatir el cambio climático y reducir nuestra huella de carbono.",
    image: "https://picsum.photos/seed/energy/600/400"
  }
];

export default function Articles() {
  const [selectedArticle, setSelectedArticle] = useState<typeof ARTICLES[0] | null>(null);
  const [aiResult, setAiResult] = useState<{ type: 'simple' | 'summary', content: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSimplify = async (text: string) => {
    setIsLoading(true);
    try {
      const result = await simplifyConcept(text);
      setAiResult({ type: 'simple', content: result || '' });
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSummarize = async (text: string) => {
    setIsLoading(true);
    try {
      const result = await summarizeText(text);
      setAiResult({ type: 'summary', content: result || '' });
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="border-b-4 border-[#1a1a1a] mb-12 pb-4">
        <h1 className="text-4xl font-black text-[#1a1a1a]">SECCIÓN: CIENCIA Y SOCIEDAD</h1>
        <p className="text-sm italic text-[#1a1a1a]/60">Crónicas del conocimiento humano en el siglo XXI</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {ARTICLES.map((article) => (
          <motion.div
            key={article.id}
            className="flex flex-col border-b border-[#1a1a1a]/20 pb-8 last:border-0"
          >
            <img 
              src={article.image} 
              alt={article.title} 
              className="w-full h-48 object-cover grayscale hover:grayscale-0 transition-all mb-4 border border-[#1a1a1a]"
              referrerPolicy="no-referrer"
            />
            <h3 className="text-2xl font-black text-[#1a1a1a] mb-3 leading-tight hover:underline cursor-pointer" onClick={() => setSelectedArticle(article)}>
              {article.title}
            </h3>
            <p className="text-sm leading-relaxed text-justify mb-6 flex-1">
              {article.excerpt}
            </p>
            <button
              onClick={() => setSelectedArticle(article)}
              className="text-xs font-black uppercase tracking-widest border-b-2 border-[#1a1a1a] w-fit hover:opacity-60 transition-all"
            >
              Leer Crónica Completa
            </button>
          </motion.div>
        ))}
      </div>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#f4f1ea]/95 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-[#f4f1ea] w-full max-w-5xl min-h-screen md:min-h-0 border-x-8 border-[#1a1a1a] p-8 md:p-16 shadow-2xl relative"
            >
              <button 
                onClick={() => {
                  setSelectedArticle(null);
                  setAiResult(null);
                }}
                className="absolute top-8 right-8 p-2 text-[#1a1a1a] hover:rotate-90 transition-transform"
              >
                <X className="w-8 h-8" />
              </button>

              <div className="max-w-3xl mx-auto">
                <div className="text-center mb-10">
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1a1a1a]/60 mb-4 block">
                    Reportaje Especial
                  </span>
                  <h2 className="text-4xl md:text-6xl font-black text-[#1a1a1a] mb-6 leading-none">
                    {selectedArticle.title}
                  </h2>
                  <div className="h-[1px] bg-[#1a1a1a] w-24 mx-auto"></div>
                </div>

                <div className="newspaper-columns md:columns-2 gap-10">
                  <p className="text-lg leading-relaxed text-justify drop-cap mb-6">
                    {selectedArticle.content}
                  </p>
                  <p className="text-lg leading-relaxed text-justify">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                </div>

                {/* AI Tools Bar */}
                <div className="mt-12 border-t-4 border-double border-[#1a1a1a] pt-8">
                  <div className="flex items-center gap-2 text-[#1a1a1a] font-black text-xs uppercase tracking-widest mb-6">
                    <Sparkles className="w-4 h-4" />
                    Servicios de Inteligencia Artificial
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <button
                      onClick={() => handleSimplify(selectedArticle.content)}
                      disabled={isLoading}
                      className="px-6 py-3 border-2 border-[#1a1a1a] text-xs font-black uppercase tracking-widest hover:bg-[#1a1a1a] hover:text-[#f4f1ea] transition-all flex items-center gap-2"
                    >
                      {isLoading && aiResult?.type === 'simple' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                      Explicación para Jóvenes
                    </button>
                    <button
                      onClick={() => handleSummarize(selectedArticle.content)}
                      disabled={isLoading}
                      className="px-6 py-3 bg-[#1a1a1a] text-[#f4f1ea] text-xs font-black uppercase tracking-widest hover:opacity-80 transition-all flex items-center gap-2"
                    >
                      {isLoading && aiResult?.type === 'summary' ? <Loader2 className="w-4 h-4 animate-spin" /> : <BookOpen className="w-4 h-4" />}
                      Resumen Ejecutivo
                    </button>
                  </div>
                </div>

                {/* AI Result Area */}
                <AnimatePresence mode="wait">
                  {aiResult && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-8 p-8 border border-[#1a1a1a] bg-white italic"
                    >
                      <div className="flex items-center gap-2 mb-4 text-[#1a1a1a] font-black text-[10px] uppercase tracking-widest">
                        <Sparkles className="w-3 h-3" />
                        {aiResult.type === 'simple' ? 'Traducción Simple' : 'Extracto de la IA'}
                      </div>
                      <div className="markdown-body text-sm">
                        <ReactMarkdown>{aiResult.content}</ReactMarkdown>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
