import { Microscope, Github, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Microscope className="w-6 h-6 text-emerald-600" />
              <span className="text-xl font-bold tracking-tight text-zinc-900">
                ScienceLab <span className="text-emerald-600">3ro</span>
              </span>
            </div>
            <p className="text-zinc-600 max-w-sm">
              Potenciando la educación científica con Inteligencia Artificial. 
              Diseñado para mentes curiosas de 3ro de secundaria - Minyetty Y Peralta.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-zinc-900 mb-4">Secciones</h4>
            <ul className="space-y-2 text-sm text-zinc-600">
              <li><a href="/" className="hover:text-emerald-600">Inicio</a></li>
              <li><a href="/articulos" className="hover:text-emerald-600">Artículos</a></li>
              <li><a href="/experimentos" className="hover:text-emerald-600">Experimentos</a></li>
              <li><a href="/chat" className="hover:text-emerald-600">IA Chat</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-zinc-900 mb-4">Contacto</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white border border-zinc-200 rounded-full hover:border-emerald-600 transition-colors">
                <Twitter className="w-4 h-4 text-zinc-600" />
              </a>
              <a href="#" className="p-2 bg-white border border-zinc-200 rounded-full hover:border-emerald-600 transition-colors">
                <Github className="w-4 h-4 text-zinc-600" />
              </a>
              <a href="#" className="p-2 bg-white border border-zinc-200 rounded-full hover:border-emerald-600 transition-colors">
                <Mail className="w-4 h-4 text-zinc-600" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-zinc-200 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} ScienceLab 3ro - AI Edition. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
