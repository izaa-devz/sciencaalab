import { motion } from 'motion/react';
import ScienceMaps from '@/src/components/ScienceMaps';
import { Microscope, Globe, MapPin, Search } from 'lucide-react';

export default function ScienceMapsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16 border-b-4 border-[#1a1a1a] pb-8">
        <h1 className="text-6xl font-black text-[#1a1a1a] mb-4 uppercase">CARTOGRAFÍA DEL SABER</h1>
        <p className="text-sm italic text-[#1a1a1a]/60 tracking-widest uppercase">
          Explora los centros de investigación y hitos científicos que han cambiado la historia
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Map Section */}
        <div className="lg:col-span-9">
          <ScienceMaps />
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-2 border-[#1a1a1a] p-6 bg-white shadow-[8px_8px_0px_0px_rgba(26,26,26,1)]">
              <h3 className="text-lg font-black mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5" /> EUROPA
              </h3>
              <p className="text-xs leading-relaxed text-justify italic">
                Cuna de la física moderna. El CERN en Ginebra es el laboratorio de física de partículas más grande del mundo.
              </p>
            </div>
            <div className="border-2 border-[#1a1a1a] p-6 bg-white shadow-[8px_8px_0px_0px_rgba(26,26,26,1)]">
              <h3 className="text-lg font-black mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5" /> AMÉRICA
              </h3>
              <p className="text-xs leading-relaxed text-justify italic">
                Líder en exploración espacial y biotecnología. El MIT y la NASA son pilares fundamentales de la innovación global.
              </p>
            </div>
            <div className="border-2 border-[#1a1a1a] p-6 bg-white shadow-[8px_8px_0px_0px_rgba(26,26,26,1)]">
              <h3 className="text-lg font-black mb-4 flex items-center gap-2">
                <Microscope className="w-5 h-5" /> ASIA
              </h3>
              <p className="text-xs leading-relaxed text-justify italic">
                Epicentro de la tecnología de semiconductores y robótica avanzada. Institutos en Japón y China lideran el futuro digital.
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar Section */}
        <div className="lg:col-span-3 space-y-10">
          <div className="border-4 border-double border-[#1a1a1a] p-6 bg-white">
            <h4 className="text-xs font-black uppercase tracking-widest mb-6 border-b border-[#1a1a1a] pb-2">
              LEYENDA DEL MAPA
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-[#1a1a1a] rounded-full"></div>
                <span className="text-[10px] font-bold uppercase">Centro de Investigación</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 border-2 border-[#1a1a1a] rounded-full"></div>
                <span className="text-[10px] font-bold uppercase">Hito Histórico</span>
              </div>
            </div>
          </div>

          <div className="bg-[#1a1a1a] text-[#f4f1ea] p-6">
            <Search className="w-10 h-10 mb-4 opacity-50" />
            <h4 className="text-xl font-black mb-4 leading-none uppercase">BÚSQUEDA GEOGRÁFICA</h4>
            <p className="text-xs leading-relaxed italic opacity-80">
              "La ciencia no tiene fronteras. Cada punto en este mapa representa un esfuerzo colectivo de la humanidad por entender su entorno."
            </p>
          </div>

          <div className="border-2 border-[#1a1a1a] p-4 text-center italic text-[10px]">
            <p>¿Conoces un centro de investigación que falte? Envía una carta a la redacción.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
