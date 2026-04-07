import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Sparkles, Loader2, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { getGeminiResponse } from '@/src/services/gemini';
import { cn } from '@/src/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Estimado lector, bienvenido al Consultorio Científico. Soy su asistente Alison. ¿Qué enigma de la naturaleza desea desentrañar hoy? Escriba su misiva a continuación.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await getGeminiResponse(input);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response || 'Lamentamos informar que no pudimos procesar su consulta.'
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Error en la comunicación con el laboratorio central. Inténtelo más tarde.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 h-[calc(100vh-200px)] flex flex-col">
      <div className="border-b-4 border-[#1a1a1a] mb-8 pb-4 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-[#1a1a1a]">CONSULTORIO CIENTÍFICO</h1>
          <p className="text-xs italic text-[#1a1a1a]/60">Cartas al Editor y Consultas de Inteligencia Artificial</p>
        </div>
        <button 
          onClick={() => setMessages([{ id: '1', role: 'assistant', content: 'Nueva sesión iniciada. ¿En qué puedo ayudarle?' }])}
          className="text-xs font-bold uppercase tracking-widest border-b border-[#1a1a1a] hover:opacity-60"
        >
          Limpiar Archivo
        </button>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto pr-4 space-y-8 scrollbar-thin scrollbar-thumb-[#1a1a1a]/20"
      >
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "flex flex-col gap-2 max-w-[90%]",
                m.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
              )}
            >
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#1a1a1a]/60">
                {m.role === 'user' ? <><User className="w-3 h-3" /> Remitente</> : <><Bot className="w-3 h-3" /> Alison</>}
              </div>
              <div className={cn(
                "p-6 border-2 border-[#1a1a1a] text-sm leading-relaxed text-justify",
                m.role === 'user' 
                  ? "bg-[#1a1a1a] text-[#f4f1ea]" 
                  : "bg-white text-[#1a1a1a] italic shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]"
              )}>
                <div className="markdown-body">
                  <ReactMarkdown>{m.content}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <div className="flex flex-col gap-2 mr-auto items-start">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#1a1a1a]/60">
              <Loader2 className="w-3 h-3 animate-spin" /> Procesando misiva...
            </div>
            <div className="p-6 border-2 border-[#1a1a1a] bg-white italic opacity-50">
              <span className="text-sm">La inteligencia artificial está redactando su respuesta...</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 flex gap-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Escriba aquí su consulta científica..."
          className="flex-1 p-4 bg-white border-2 border-[#1a1a1a] font-serif italic focus:outline-none shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className="px-8 bg-[#1a1a1a] text-[#f4f1ea] font-black uppercase tracking-widest hover:opacity-80 disabled:opacity-50 transition-all shadow-[4px_4px_0px_0px_rgba(26,26,26,0.3)]"
        >
          Enviar
        </button>
      </div>
    </div>
  );
}
