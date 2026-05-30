import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { ContentSection } from './components/ContentSection';
import { NavigationMenu } from './components/NavigationMenu';
import { thesisSections } from './data';
import { motion, useScroll, useSpring, AnimatePresence, useMotionValueEvent } from 'motion/react';

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState(thesisSections[0].id);

  const { scrollYProgress, scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", () => {
    let currentId = activeSectionId;
    const triggerPoint = window.innerHeight * 0.4; // 40% from the top

    thesisSections.forEach((section) => {
      const el = document.getElementById(`section-${section.id}`);
      if (el) {
        const rect = el.getBoundingClientRect();
        // Check if the trigger point is inside this section's rect
        if (rect.top <= triggerPoint && rect.bottom >= triggerPoint) {
           currentId = section.id;
        }
      }
    });

    if (currentId !== activeSectionId) {
      setActiveSectionId(currentId);
    }
  });

  const activeSection = thesisSections.find((s) => s.id === activeSectionId) || thesisSections[0];

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="font-sans min-h-screen selection:bg-emerald-100 selection:text-emerald-900 flex flex-col relative w-full overflow-x-hidden bg-[#fafaf9]">
      
      {/* Barra di progresso in alto */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gray-900/40 origin-left z-50 pointer-events-none"
        style={{ scaleX }}
      />

      {/* Indicatore della materia attiva ora unito nel menu in alto */}
      
      <NavigationMenu activeSubject={activeSection.subject} activeSectionId={activeSection.id} />

      {/* Main Layout */}
      <div className="flex w-full mx-auto max-w-[1600px]">
        {/* Scrollable Content */}
        <main className="flex-1 flex flex-col min-w-0 pb-32">
          <Hero />
          
          <div className="flex flex-col px-4 md:px-8 mt-12 gap-24 md:gap-40">
            {thesisSections.map((section, idx) => (
              <ContentSection 
                key={section.id} 
                section={section} 
                index={idx} 
              />
            ))}
          </div>
          
          <footer className="pt-32 pb-24 text-center text-gray-500 font-mono text-[10px] tracking-widest uppercase flex flex-col items-center gap-4">
            <div className="w-12 h-[1px] bg-gray-300"></div>
            <p>Conclusione Elaborato</p>
            <p className="opacity-50 text-[9px]">Generato con eleganza e animazioni fluide</p>
          </footer>
        </main>
      </div>

    </div>
  );
}
