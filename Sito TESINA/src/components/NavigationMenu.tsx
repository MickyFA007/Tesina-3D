import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { thesisSections } from '../data';

function SpotlightTextButton({ text, onClick, dark = false, className = '' }: { text: string, onClick: () => void, dark?: boolean, className?: string }) {
  const [mouseX, setMouseX] = useState(-100);
  const [mouseY, setMouseY] = useState(-100);
  const [isHovered, setIsHovered] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    setMouseX(e.clientX - rect.left);
    setMouseY(e.clientY - rect.top);
  };

  return (
    <button 
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className={`group relative outline-none transition-transform duration-500 hover:scale-[1.12] font-bold uppercase tracking-[0.4em] cursor-pointer ${className}`}
      style={{ borderRadius: '40px 100px 40px 100px' }}
    >
      <span className="opacity-0">{text}</span>

      {/* Bordo fisso base visibile in stato normale */}
      <span 
        className="absolute inset-0 flex items-center justify-center text-transparent pointer-events-none z-0 transition-opacity duration-500"
        style={{ borderRadius: 'inherit', WebkitTextStroke: `1px ${dark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.5)'}` }}
      >
        {text}
      </span>

      {/* Luce del bordo testo animata dal mouse (Liquid glass style glow) */}
      <span 
        className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-500 z-10 opacity-0 group-hover:opacity-100"
        style={{
          borderRadius: 'inherit',
          background: `radial-gradient(80px circle at ${mouseX}px ${mouseY}px, rgba(127, 255, 212, 0.9), rgba(64, 224, 208, 0.4), transparent 80%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          WebkitTextStroke: '1px transparent',
        }}
      >
        {text}
      </span>

      {/* Ripieno interno coprente con colore base (Liquid glass style) */}
      <span 
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 transition-colors duration-500 shadow-[inset_0_2px_4px_rgba(255,255,255,0.35),0_8px_20px_rgba(0,0,0,0.1)] border"
        style={{
          borderRadius: 'inherit',
          backgroundColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.22)',
          borderColor: dark ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.4)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)'
        }}
      >
        {/* Testo effettivo sopra tutto */}
      </span>

      {/* Luce extra (testo solido sopra che cambia in bianco/nero su hover) */}
      <span className="absolute inset-0 flex items-center justify-center pointer-events-none z-30 transition-all duration-500" style={{ borderRadius: 'inherit' }}>
        <span className={`${dark ? 'text-white/80 group-hover:text-white' : 'text-gray-800 group-hover:text-black drop-shadow-[0_1px_2px_rgba(255,255,255,0.4)]'} transition-all duration-500`}>
          {text}
        </span>
      </span>
    </button>
  );
}

const cardThemeColors = [
  { text: "text-rose-400", bg: "bg-rose-500", border: "border-rose-400/40", glow: "rgba(244, 63, 94, 0.4)", rawColor: "#f43f5e", bgLight: "rgba(244, 63, 94, 0.15)" },
  { text: "text-indigo-400", bg: "bg-indigo-500", border: "border-indigo-400/40", glow: "rgba(99, 102, 241, 0.4)", rawColor: "#6366f1", bgLight: "rgba(99, 102, 241, 0.15)" },
  { text: "text-emerald-400", bg: "bg-emerald-500", border: "border-emerald-400/40", glow: "rgba(16, 185, 129, 0.4)", rawColor: "#10b981", bgLight: "rgba(16, 185, 129, 0.15)" },
  { text: "text-amber-400", bg: "bg-amber-500", border: "border-amber-400/40", glow: "rgba(245, 158, 11, 0.4)", rawColor: "#f59e0b", bgLight: "rgba(245, 158, 11, 0.15)" },
  { text: "text-cyan-400", bg: "bg-cyan-500", border: "border-cyan-400/40", glow: "rgba(6, 182, 212, 0.4)", rawColor: "#06b6d4", bgLight: "rgba(6, 182, 212, 0.15)" },
  { text: "text-violet-400", bg: "bg-violet-500", border: "border-violet-400/40", glow: "rgba(139, 92, 246, 0.4)", rawColor: "#8b5cf6", bgLight: "rgba(139, 92, 246, 0.15)" },
];

interface LiquidGlassIndexCardProps {
  section: typeof thesisSections[0];
  idx: number;
  onClick: (e: React.MouseEvent) => void;
}

function LiquidGlassIndexCard({ section, idx, onClick }: LiquidGlassIndexCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [shineX, setShineX] = useState(50);
  const [shineY, setShineY] = useState(50);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const relativeX = (e.clientX - rect.left) / width - 0.5;
    const relativeY = (e.clientY - rect.top) / height - 0.5;
    setRotateX(-relativeY * 8);
    setRotateY(relativeX * 8);
    setShineX(((e.clientX - rect.left) / width) * 100);
    setShineY(((e.clientY - rect.top) / height) * 100);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const isEven = idx % 2 === 0;
  const theme = cardThemeColors[idx % cardThemeColors.length];

  return (
    <a 
      id={`menu-item-${section.id}`}
      href={`#section-${section.id}`}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      className="group w-full max-w-4xl mx-auto block cursor-pointer transition-all"
      style={{ perspective: "1000px" }}
    >
      <motion.div 
        ref={cardRef}
        animate={{ 
          rotateX: isHovered ? rotateX : 0, 
          rotateY: isHovered ? rotateY : 0,
          scale: isHovered ? 1.015 : 1,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 20, mass: 0.8 }}
        className="w-full relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] p-[2px]"
        style={{
          transformStyle: "preserve-3d",
          borderRadius: isHovered 
            ? (isEven ? '60px 120px 60px 120px' : '120px 60px 120px 60px') 
            : (isEven ? '40px 80px 40px 80px' : '80px 40px 80px 40px'),
        }}
      >
        {/* Rotating colored border background */}
        <div 
          className={`absolute inset-[-150%] origin-center pointer-events-none transition-opacity duration-[800ms] ${isHovered ? 'opacity-100' : 'opacity-20'}`}
          style={{
            background: isHovered
              ? `conic-gradient(from 0deg, ${theme.rawColor}, transparent 20%, ${theme.rawColor}, transparent 60%, ${theme.rawColor})`
              : 'rgba(255, 255, 255, 0.1)',
            animation: isHovered ? 'glass-spin 4s linear infinite' : 'none',
          }}
        />

        {/* High-contrast volumetric 3D dark backplate */}
        <div 
          className={`w-full h-full relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 justify-between backdrop-blur-3xl transition-all duration-[600ms] ease-out
            ${isHovered 
              ? 'bg-[#050507]/96 shadow-[0_30px_60px_-10px_rgba(0,0,0,0.8),inset_0_2px_4px_rgba(255,255,255,0.25),inset_0_-2px_4px_rgba(0,0,0,0.8)]' 
              : 'bg-[#08080a]/88 shadow-[0_15px_35px_rgba(0,0,0,0.45),inset_0_1.5px_2px_rgba(255,255,255,0.15),inset_0_-1px_2px_rgba(0,0,0,0.5)]'
            }`}
          style={{
            borderRadius: 'inherit',
            backdropFilter: 'blur(35px) saturate(170%) brightness(0.85)',
            WebkitBackdropFilter: 'blur(35px) saturate(170%) brightness(0.85)',
          }}
        >
          {/* shine spotlight highlight */}
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
            style={{
              background: isHovered 
                ? `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255, 255, 255, 0.08) 0%, transparent 50%)` 
                : 'none',
              mixBlendMode: 'overlay',
            }}
          />

          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 w-full text-center md:text-left relative z-20" style={{ transform: "translateZ(30px)" }}>
            
            {/* Subject Specific Glass Lens Blob Number */}
            <div 
              className={`transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-center font-sans font-black flex-shrink-0 relative overflow-hidden border
                ${isHovered 
                  ? `w-16 h-16 md:w-20 md:h-20 bg-white/10 shadow-[inset_0_3px_6px_rgba(255,255,255,0.45),0_0_25px_${theme.glow}]` 
                  : 'w-12 h-12 md:w-16 md:h-16 bg-white/[0.06] border-white/20 shadow-[inset_0_1.5px_3px_rgba(255,255,255,0.2)]'
                }`}
              style={{
                 borderRadius: isHovered 
                   ? (isEven ? '30% 70% 70% 30% / 30% 30% 70% 70%' : '70% 30% 30% 70% / 70% 70% 30% 30%') 
                   : (isEven ? '40% 60% 60% 40% / 40% 40% 60% 60%' : '60% 40% 40% 60% / 60% 60% 40% 40%'),
                 backdropFilter: 'blur(20px) saturate(145%) brightness(1.2)',
                 WebkitBackdropFilter: 'blur(20px) saturate(145%) brightness(1.2)',
                 borderColor: isHovered ? theme.rawColor : 'rgba(255, 255, 255, 0.25)',
                 color: '#ffffff',
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-[35%] bg-gradient-to-b from-white/25 to-transparent pointer-events-none" />
              <span className={`transition-all duration-300 ${isHovered ? 'scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] font-black' : 'scale-100 font-bold opacity-90'}`} style={{ color: '#ffffff' }}>
                {section.id}
              </span>
            </div>

            <div className="flex flex-col flex-1">
              <span 
                className={`text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-extrabold transition-colors duration-500 mb-2 drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.8)]`}
                style={{
                  color: isHovered ? theme.rawColor : 'rgba(255,255,255,0.75)'
                }}
              >
                {section.subject}
              </span>
              <h3 
                className={`font-sans font-black tracking-tight text-2xl md:text-3xl lg:text-4xl transition-all duration-500 leading-[1.15] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]
                  ${isHovered 
                    ? 'text-white' 
                    : 'text-white/90'
                  }`}
              >
                {section.title}
              </h3>
            </div>
          </div>

          {/* Arrow indicator */}
          <div 
            className={`transition-all duration-[600ms] flex items-center justify-center absolute md:relative bottom-8 right-8 md:bottom-auto md:right-auto z-20
              ${isHovered ? 'opacity-100 md:translate-x-0 rotate-0' : 'opacity-0 md:-translate-x-8 -rotate-45'}`}
            style={{ transform: "translateZ(40px)" }}
          >
            <div 
              className="w-12 h-12 rounded-full border flex items-center justify-center bg-white/5 backdrop-blur-md transition-colors duration-500 shadow-[inset_0_2px_4px_rgba(255,255,255,0.15)]"
              style={{
                borderColor: isHovered ? `${theme.rawColor}80` : 'rgba(255, 255, 255, 0.2)',
                boxShadow: isHovered ? `0 0 15px ${theme.glow}, inset 0 2px 4px rgba(255,255,255,0.15)` : 'none'
              }}
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>
    </a>
  );
}

export function NavigationMenu({ activeSubject, activeSectionId }: { activeSubject: string, activeSectionId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const prevSubject = useRef<string | null>(null);

  useEffect(() => {
    prevSubject.current = activeSubject;
  }, [activeSubject]);

  useEffect(() => {
    if (isOpen && activeSectionId) {
      setTimeout(() => {
        const activeLink = document.getElementById(`menu-item-${activeSectionId}`);
        if (activeLink && scrollContainerRef.current) {
          activeLink.scrollIntoView({ behavior: 'instant', block: 'center' });
        }
      }, 50);
    }
  }, [isOpen, activeSectionId]);

  // Tracking del mouse per gli effetti
  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);

  const smoothX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const [winProps, setWinProps] = useState({ w: 1000, h: 800 });
  useEffect(() => {
    setWinProps({ w: window.innerWidth, h: window.innerHeight });
    const handleResize = () => setWinProps({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const parallaxX = useTransform(smoothX, [0, winProps.w], [-1, 1]);
  const parallaxY = useTransform(smoothY, [0, winProps.h], [-1, 1]);

  // Movimento leggero per i numeri liquid glass (verso il mouse)
  const numX = useTransform(parallaxX, [-1, 1], [-30, 30]);
  const numY = useTransform(parallaxY, [-1, 1], [-30, 30]);
  
  // Movimento opposto molto leggero per l'ombra dei riquadri centrali
  const shadowX = useTransform(parallaxX, [-1, 1], [15, -15]);
  const shadowY = useTransform(parallaxY, [-1, 1], [15, -15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const activeIdx = thesisSections.findIndex(s => s.id === activeSectionId);
  const currentTheme = cardThemeColors[Math.max(0, activeIdx) % cardThemeColors.length] || cardThemeColors[0];

  return (
    <>
      <motion.div 
        initial={{ y: -50, opacity: 0, filter: 'blur(10px)' }}
        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
        transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.1 }}
        className="fixed top-6 right-6 md:right-12 z-50 pointer-events-auto"
      >
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center justify-center transition-all duration-300 hover:scale-[1.03] outline-none"
        >
          {/* Soft Breathing Ambient Glow - Smoothly morphs background colors */}
          <motion.div 
            className="absolute inset-0 blur-xl pointer-events-none rounded-full"
            animate={{ 
              opacity: [0.12, 0.28, 0.12],
              scale: [0.94, 1.06, 0.94],
              backgroundColor: currentTheme.rawColor
            }}
            transition={{
              opacity: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
              scale: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
              backgroundColor: { duration: 0.8, ease: "easeInOut" }
            }}
          />

          {/* Symmetrical Hyper-Realistic 3D Glass Dock Container - Floating on a colored drop shadow */}
          <motion.div 
            animate={{
              borderColor: 'rgba(255, 255, 255, 0.85)',
              boxShadow: `0 24px 48px -12px ${currentTheme.glow}, inset 0 4px 6px rgba(255,255,255,0.95), inset 0 -3px 6px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.08)`
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="relative z-10 flex items-center gap-3 pl-2 pr-5 py-2 bg-gradient-to-b from-white/95 via-white/80 to-white/45 backdrop-blur-2xl border rounded-full transition-all duration-500"
          >
            {/* Gloss specular reflection overlay - Creates the curved glass shell look */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-white/5 to-transparent rounded-full pointer-events-none z-20" />
            <div className="absolute top-[1.5px] inset-x-4 h-[35%] bg-gradient-to-b from-white/40 to-transparent rounded-full pointer-events-none z-20" />
            
            {/* Active Subject ID in 3D Spherical Gemstone Badge */}
            <AnimatePresence mode="popLayout">
              <motion.div
                key={`nav-id-${activeSectionId}`}
                initial={{ opacity: 0, scale: 0.7, rotate: -25 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  rotate: 0,
                  background: `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 70%), ${currentTheme.rawColor}`,
                  boxShadow: `0 4px 14px ${currentTheme.glow}, inset 0 2px 4px rgba(255,255,255,0.65), inset 0 -2px 4px rgba(0,0,0,0.2)`
                }}
                exit={{ opacity: 0, scale: 0.7, rotate: 25 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 180, 
                  damping: 18,
                  background: { duration: 0.8, ease: "easeInOut" },
                  boxShadow: { duration: 0.8, ease: "easeInOut" }
                }}
                className="w-10 h-10 rounded-full flex items-center justify-center font-sans font-black text-[15px] text-white select-none border border-white/25 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-[30%] bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
                <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">{activeSectionId}</span>
              </motion.div>
            </AnimatePresence>

            {/* Active Subject Label - High contrast solid black for maximum readability */}
            <div className="flex items-center gap-2">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={`nav-subj-${activeSubject}`}
                  initial={{ opacity: 0, y: 8, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
                  transition={{ type: "spring", stiffness: 150, damping: 18 }}
                  className="font-sans font-black uppercase tracking-[0.25em] text-[11px] md:text-[12px] text-[#121214] drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]"
                >
                  {activeSubject}
                </motion.span>
              </AnimatePresence>
              
              {/* Dynamic Glowing Micro-LED status dot */}
              <motion.span 
                animate={{ 
                  backgroundColor: currentTheme.rawColor,
                  boxShadow: `0 0 8px ${currentTheme.rawColor}`
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full"
              />
            </div>

            {/* Asymmetric Elegant Menu Drawer Icon */}
            <div className="flex flex-col gap-[3px] w-3.5 items-end justify-center ml-1 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
              <span className="h-[2px] w-3.5 bg-gray-900 rounded-full transition-all duration-300 group-hover:w-2" />
              <span className="h-[2px] w-2 bg-gray-900 rounded-full transition-all duration-300 group-hover:w-3.5" />
              <span className="h-[2px] w-3.5 bg-gray-900 rounded-full transition-all duration-300 group-hover:w-2.5" />
            </div>
          </motion.div>
        </button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: "100%", borderRadius: "100px 40px 100px 40px", scale: 0.9 }}
            animate={{ opacity: 1, y: "0%", borderRadius: "60px 20px 60px 20px", scale: 1 }}
            exit={{ opacity: 0, y: "100%", borderRadius: "100px 40px 100px 40px", scale: 0.9 }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="fixed inset-2 md:inset-4 z-50 flex flex-col justify-center items-center text-white overflow-hidden bg-[#07070a]/85 backdrop-blur-3xl border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.8)]"
            onMouseMove={handleMouseMove}
          >
            {/* Spotlight che segue il mouse */}
            <motion.div 
              style={{ x: smoothX, y: smoothY }}
              className="absolute top-0 left-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-[80px] pointer-events-none z-0 -translate-x-1/2 -translate-y-1/2 mix-blend-overlay"
            />

            <div className="fixed top-6 right-6 md:right-12 z-[60]">
              <SpotlightTextButton 
                text="Chiudi"
                onClick={() => setIsOpen(false)}
                dark={true}
                className="text-[12px] md:text-[14px] px-8 py-4"
              />
            </div>

             <div ref={scrollContainerRef} className="w-full max-w-6xl px-4 flex flex-col gap-6 h-[80vh] overflow-y-auto scrollbar-hide items-center justify-start pt-32 relative z-10 pb-48">
              {thesisSections.map((section, idx) => (
                <LiquidGlassIndexCard 
                  key={section.id}
                  section={section}
                  idx={idx}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen(false);
                    // Add smooth scrolling programmatically to ensure it goes beautifully
                    setTimeout(() => {
                        const el = document.getElementById(`section-${section.id}`);
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 800); // wait for menu exit animation
                  }}
                />
              ))}
            </div>
            
            {/* White vignette overlay for glass effect edge reflection */}
            <div className="absolute inset-0 rounded-b-[0%] pointer-events-none shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)] z-20" />
            
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
