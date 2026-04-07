import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Experiments from './pages/Experiments';
import Articles from './pages/Articles';
import Infographic from './pages/Infographic';
import ScienceMapsPage from './pages/ScienceMapsPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900">
        <Navbar />
        
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
              <Route path="/chat" element={<PageWrapper><Chat /></PageWrapper>} />
              <Route path="/experimentos" element={<PageWrapper><Experiments /></PageWrapper>} />
              <Route path="/articulos" element={<PageWrapper><Articles /></PageWrapper>} />
              <Route path="/infografia" element={<PageWrapper><Infographic /></PageWrapper>} />
              <Route path="/mapa" element={<PageWrapper><ScienceMapsPage /></PageWrapper>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h1 className="text-9xl font-bold text-zinc-200">404</h1>
      <p className="text-2xl font-semibold text-zinc-900 mt-4">¡Ups! Experimento fallido</p>
      <p className="text-zinc-500 mt-2 mb-8">No pudimos encontrar la página que buscas.</p>
      <a 
        href="/" 
        className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-500 transition-all"
      >
        Volver al Inicio
      </a>
    </div>
  );
}
