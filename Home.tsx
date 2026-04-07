import { Link, useLocation } from 'react-router-dom';
import { Microscope, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Portada', path: '/' },
    { name: 'Artículos', path: '/articulos' },
    { name: 'Laboratorio', path: '/experimentos' },
    { name: 'Infografía 3D', path: '/infografia' },
    { name: 'Cartografía', path: '/mapa' },
    { name: 'Consultorio IA', path: '/chat' },
  ];

  const today = new Date().toLocaleDateString('es-ES', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <header className="w-full bg-[#f4f1ea] border-b-4 border-double border-[#1a1a1a] py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Masthead */}
        <div className="text-center border-b border-[#1a1a1a]/20 pb-4 mb-4">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#1a1a1a]/60 mb-2">
            <span>Vol. LXIV ... No. 312</span>
            <span className="hidden sm:inline">Edición Especial de Ciencias</span>
            <span>Precio: 2.50 €</span>
          </div>
          
          <Link to="/" className="inline-block group">
            <h1 className="text-6xl sm:text-8xl md:text-9xl font-black tracking-tighter text-[#1a1a1a] leading-none mb-2">
              SCIENCELAB
            </h1>
            <div className="flex items-center justify-center gap-4">
              <div className="h-[2px] flex-1 bg-[#1a1a1a]"></div>
              <span className="text-sm font-serif italic text-[#1a1a1a]/80">La Verdad a través del Método Científico</span>
              <div className="h-[2px] flex-1 bg-[#1a1a1a]"></div>
            </div>
          </Link>
        </div>

        {/* Date and Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-[#1a1a1a] py-2 gap-4">
          <div className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a]">
            {today}
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "text-xs font-bold uppercase tracking-widest transition-all hover:opacity-60",
                  location.pathname === item.path ? "underline underline-offset-4" : ""
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block text-xs font-bold uppercase tracking-widest text-[#1a1a1a]">
            3RO DE SECUNDARIA - Minyetty Y Peralta
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-[#1a1a1a]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4 border-b border-[#1a1a1a]">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block text-center text-sm font-bold uppercase tracking-widest",
                  location.pathname === item.path ? "underline" : ""
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
