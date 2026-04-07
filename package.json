import { useState, useCallback, useEffect } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useMap, useMapsLibrary } from '@vis.gl/react-google-maps';
import { Globe, Microscope, FlaskConical, MapPin } from 'lucide-react';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== '';

const SCIENCE_LANDMARKS = [
  { id: 'cern', name: 'CERN', position: { lat: 46.233, lng: 6.055 }, description: 'Organización Europea para la Investigación Nuclear.' },
  { id: 'mit', name: 'MIT', position: { lat: 42.360, lng: -71.094 }, description: 'Instituto de Tecnología de Massachusetts.' },
  { id: 'nasa', name: 'NASA Kennedy Space Center', position: { lat: 28.572, lng: -80.648 }, description: 'Centro de lanzamiento espacial.' },
  { id: 'oxford', name: 'Universidad de Oxford', position: { lat: 51.754, lng: -1.254 }, description: 'Cuna de grandes descubrimientos científicos.' },
  { id: 'galapagos', name: 'Islas Galápagos', position: { lat: -0.953, lng: -90.965 }, description: 'Laboratorio natural de la evolución de Darwin.' }
];

function MapContent() {
  const [selected, setSelected] = useState<typeof SCIENCE_LANDMARKS[0] | null>(null);
  const map = useMap();

  return (
    <>
      {SCIENCE_LANDMARKS.map((landmark) => (
        <AdvancedMarker
          key={landmark.id}
          position={landmark.position}
          onClick={() => {
            setSelected(landmark);
            map?.panTo(landmark.position);
          }}
        >
          <Pin background="#1a1a1a" glyphColor="#f4f1ea" borderColor="#1a1a1a" />
        </AdvancedMarker>
      ))}

      {selected && (
        <InfoWindow
          position={selected.position}
          onCloseClick={() => setSelected(null)}
        >
          <div className="p-2 max-w-[200px]">
            <h3 className="font-black uppercase text-sm mb-1">{selected.name}</h3>
            <p className="text-xs italic text-[#1a1a1a]/80">{selected.description}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export default function ScienceMaps() {
  if (!hasValidKey) {
    return (
      <div className="flex items-center justify-center min-h-[400px] bg-white border-2 border-[#1a1a1a] p-8 text-center">
        <div className="max-w-md">
          <MapPin className="w-12 h-12 mx-auto mb-4 text-[#1a1a1a]" />
          <h2 className="text-2xl font-black mb-4">MAPA CIENTÍFICO REQUERIDO</h2>
          <p className="text-sm mb-6">
            Para visualizar los centros de investigación mundial, se requiere una clave de Google Maps.
          </p>
          <div className="text-left space-y-4 bg-zinc-50 p-4 border border-[#1a1a1a]/20">
            <p className="text-[10px] font-bold uppercase tracking-widest">Instrucciones de configuración:</p>
            <ol className="text-[10px] space-y-2 list-decimal pl-4">
              <li>Obtén una API Key en Google Cloud Console.</li>
              <li>Abre <strong>Settings</strong> (⚙️) → <strong>Secrets</strong>.</li>
              <li>Agrega <code>GOOGLE_MAPS_PLATFORM_KEY</code> con tu clave.</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[600px] bg-white border-2 border-[#1a1a1a] shadow-[12px_12px_0px_0px_rgba(26,26,26,0.1)] relative overflow-hidden">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-xl font-black uppercase tracking-tight bg-[#1a1a1a] text-[#f4f1ea] px-3 py-1">
          Cartografía del Saber
        </h3>
        <p className="text-[10px] font-bold uppercase tracking-widest mt-2 text-[#1a1a1a]/60">
          Centros de investigación y hitos científicos globales
        </p>
      </div>

      <APIProvider apiKey={API_KEY} version="weekly">
        <Map
          {...({
            defaultCenter: { lat: 20, lng: 0 },
            defaultZoom: 2,
            mapId: "SCIENCE_MAP_ID",
            internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
            style: { width: '100%', height: '100%' },
            gestureHandling: 'greedy',
            disableDefaultUI: true,
          } as any)}
        >
          <MapContent />
        </Map>
      </APIProvider>

      <div className="absolute bottom-4 right-4 z-10 bg-white border border-[#1a1a1a] p-2 text-[8px] font-black uppercase tracking-tighter">
        Proyección Mercator • Datos de Alison
      </div>
    </div>
  );
}
