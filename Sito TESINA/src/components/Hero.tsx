import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="relative h-[85vh] min-h-[600px] flex flex-col items-center justify-center overflow-hidden mx-4 xl:mx-8 mt-4 lg:mt-6 p-6 md:p-12 z-10">
      
      {/* Background Decorativo */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-40">
        <div className="w-[80vw] h-[80vw] lg:w-[40vw] lg:h-[40vw] rounded-full bg-blue-50/50 blur-3xl absolute -top-[10%] -left-[10%] mix-blend-multiply" />
        <div className="w-[60vw] h-[60vw] lg:w-[30vw] lg:h-[30vw] rounded-full bg-slate-50/50 blur-3xl absolute bottom-[10%] -right-[5%] mix-blend-multiply" />
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="z-10 text-center px-4 md:px-12 max-w-6xl w-full"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(20px)', y: 40 }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="bg-gradient-to-br from-white/80 via-white/50 to-white/30 backdrop-blur-3xl border border-white/60 shadow-[0_24px_50px_rgba(0,0,0,0.1),inset_0_4px_10px_rgba(255,255,255,0.9),inset_0_-3px_5px_rgba(0,0,0,0.05)] rounded-[48px] p-12 md:p-20 flex flex-col gap-8 relative overflow-hidden group"
        >
          {/* Glass glare effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] duration-[2s] ease-in-out"></div>

          <h1 className="flex flex-col select-none relative z-10 items-center justify-center text-center py-4">
            <span className="font-elegant text-7xl md:text-9xl lg:text-[140px] text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 leading-[0.8] py-2 drop-shadow-sm font-medium">
              Il progresso
            </span>
            <span className="font-handwriting text-5xl md:text-7xl lg:text-[90px] text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 font-bold tracking-wide -mt-2 transform -rotate-1 drop-shadow-sm">
              scientifico e tecnologico
            </span>
          </h1>
        </motion.div>
      </motion.div>

      {/* Indicatore Scroll */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 lg:bottom-12 flex flex-col items-center gap-3 text-[#5a5a5a] z-10"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase font-semibold">Esplora</span>
        <motion.div
           animate={{ y: [0, 8, 0] }}
           transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 opacity-70" />
        </motion.div>
      </motion.div>
    </div>
  );
}
