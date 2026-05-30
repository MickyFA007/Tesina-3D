import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ThesisSection } from '../data';

interface SectionProps {
  key?: string | number;
  section: ThesisSection;
  index: number;
}

const themeColors = [
  { text: "text-rose-500", bg: "bg-rose-500", border: "border-rose-500", shadow: "shadow-rose-400/20", light: "bg-rose-50" },
  { text: "text-indigo-500", bg: "bg-indigo-500", border: "border-indigo-500", shadow: "shadow-indigo-400/20", light: "bg-indigo-50" },
  { text: "text-emerald-500", bg: "bg-emerald-500", border: "border-emerald-500", shadow: "shadow-emerald-400/20", light: "bg-emerald-50" },
  { text: "text-amber-500", bg: "bg-amber-500", border: "border-amber-500", shadow: "shadow-amber-400/20", light: "bg-amber-50" },
  { text: "text-cyan-500", bg: "bg-cyan-500", border: "border-cyan-500", shadow: "shadow-cyan-400/20", light: "bg-cyan-50" },
  { text: "text-violet-500", bg: "bg-violet-500", border: "border-violet-500", shadow: "shadow-violet-400/20", light: "bg-violet-50" },
];

export function ContentSection({ section, index }: SectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const theme = themeColors[index % themeColors.length];
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const bentoY1 = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const bentoY2 = useTransform(scrollYProgress, [0, 1], [60, -60]);

  // Animazioni forme base allo scorrimento (come presentazioni Google)
  const shapeConfigsPx = [
    { out: "200px 200px 200px 200px", in: "40px 40px 40px 40px" }, 
    { out: "40px 40px 40px 40px", in: "200px 200px 200px 200px" },
    { out: "200px 200px 40px 40px", in: "40px 40px 40px 40px" }, 
    { out: "40px 40px 200px 200px", in: "40px 40px 40px 40px" }, 
    { out: "200px 40px 200px 40px", in: "40px 40px 40px 40px" }, 
    { out: "40px 200px 40px 200px", in: "40px 40px 40px 40px" }, 
  ];

  const config1 = shapeConfigsPx[index % shapeConfigsPx.length];
  const config2 = shapeConfigsPx[(index + 3) % shapeConfigsPx.length];

  const borderRadius1 = useTransform(scrollYProgress, [0.1, 0.4, 0.6, 0.9], [config1.out, config1.in, config1.in, config1.out]);
  const borderRadius2 = useTransform(scrollYProgress, [0.1, 0.4, 0.6, 0.9], [config2.out, config2.in, config2.in, config2.out]);

  return (
    <motion.div 
      id={`section-${section.id}`}
      ref={containerRef}
      initial={{ opacity: 0, y: 80, filter: 'blur(15px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="w-full relative scroll-mt-32 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 auto-rows-[minmax(250px,auto)]">
        
        {/* Box 1: Title and Subject */}
        <motion.div 
          style={{ y: bentoY1 }}
          className="md:col-span-8 lg:col-span-8 relative overflow-hidden bg-gradient-to-br from-white/90 via-white/70 to-white/50 backdrop-blur-3xl border border-white/80 shadow-[0_24px_50px_rgba(0,0,0,0.1),inset_0_4px_10px_rgba(255,255,255,0.9),inset_0_-3px_5px_rgba(0,0,0,0.05)] rounded-[48px] p-10 md:p-14 flex flex-col justify-between group transition-all duration-700"
        >
          {/* Glass glare */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] duration-[2s] ease-in-out"></div>
          
          {/* Numero */}
          <div className="absolute -top-12 -right-8 text-[200px] lg:text-[280px] font-sans font-black text-gray-200/50 leading-none z-0 pointer-events-none tracking-tighter mix-blend-multiply transition-transform duration-700 group-hover:scale-110">
            {section.id}
          </div>
          
          <div className="relative z-10 flex flex-col items-start gap-6">
            <span className={`px-6 py-3 ${theme.bg} text-white rounded-full text-[12px] uppercase tracking-[0.3em] font-bold shadow-[0_8px_16px_rgba(0,0,0,0.2)] transition-colors duration-500`}>
              {section.subject}
            </span>
            <h2 className={`font-sans text-3xl md:text-5xl lg:text-[4.2rem] ${theme.text} leading-[1.05] font-bold tracking-tight transition-colors duration-500 drop-shadow-sm`}>
              {section.title}
            </h2>
          </div>
        </motion.div>

        {/* Box 2: Image 1 */}
        <motion.div 
          style={{ y: bentoY2, borderRadius: borderRadius1 }}
          className="md:col-span-4 lg:col-span-4 relative overflow-hidden bg-gray-100 min-h-[350px] group shadow-[0_24px_50px_rgba(0,0,0,0.1),inset_0_4px_10px_rgba(255,255,255,0.4)] cursor-pointer transform-gpu will-change-transform border border-white/50"
        >
          <motion.img 
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            src={section.images[0]?.url} 
            alt={section.images[0]?.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end opacity-0 group-hover:opacity-100 transition-opacity duration-700">
             <div className="bg-white/20 backdrop-blur-xl text-white px-5 py-2.5 mx-auto rounded-full text-[11px] uppercase tracking-widest font-bold border border-white/40 shadow-xl truncate max-w-full">
              {section.images[0]?.label}
            </div>
          </div>
        </motion.div>

        {/* Box 3: Description */}
        <motion.div 
          style={{ y: bentoY2 }}
          className={`md:col-span-12 lg:col-span-5 relative overflow-hidden bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-3xl border border-white/80 shadow-[0_24px_50px_rgba(0,0,0,0.1),inset_0_4px_10px_rgba(255,255,255,0.9),inset_0_-3px_5px_rgba(0,0,0,0.05)] rounded-[48px] p-10 md:p-12 flex flex-col justify-center group transition-all duration-700`}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] duration-[2s] ease-in-out"></div>
          <p className="font-sans text-[18px] md:text-[22px] text-gray-800 leading-[1.6] font-medium relative z-10">
            {section.description}
          </p>
        </motion.div>

        {/* Box 4: Image 2 */}
        <motion.div 
          style={{ y: bentoY1, borderRadius: borderRadius2 }}
          className="md:col-span-6 lg:col-span-7 relative overflow-hidden bg-gray-100 min-h-[350px] group shadow-[0_24px_50px_rgba(0,0,0,0.1),inset_0_4px_10px_rgba(255,255,255,0.4)] cursor-pointer transform-gpu will-change-transform border border-white/50"
        >
          <motion.img 
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            src={section.images[1]?.url || section.images[0]?.url} 
            alt={section.images[1]?.alt}
            className="w-full h-full object-cover bg-gray-200"
          />
          <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="bg-white/20 backdrop-blur-xl text-white px-5 py-2.5 rounded-full mx-auto text-[11px] uppercase tracking-widest font-bold border border-white/40 shadow-xl truncate max-w-full">
              {section.images[1]?.label || section.images[0]?.label}
            </div>
          </div>
        </motion.div>

        {/* Dynamic Detail Boxes */}
        {section.details.map((detail, idx) => {
          // Calculate column span based on index to create a varied bento layout
          const colSpan = (idx % 3 === 0) ? "md:col-span-12 lg:col-span-6" : (idx % 3 === 1) ? "md:col-span-6 lg:col-span-3" : "md:col-span-6 lg:col-span-3";
          const yAnim = idx % 2 === 0 ? bentoY1 : bentoY2;

          return (
            <motion.div 
              key={idx}
              style={{ y: yAnim }}
              className={`${colSpan} relative overflow-hidden bg-gradient-to-br from-white/90 to-white/50 backdrop-blur-3xl border border-white/80 shadow-[0_20px_40px_rgba(0,0,0,0.08),inset_0_4px_10px_rgba(255,255,255,0.9),inset_0_-3px_5px_rgba(0,0,0,0.03)] rounded-[32px] p-8 md:p-10 flex flex-col justify-start group hover:bg-white/95 hover:-translate-y-2 transition-all duration-500`}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] duration-[1.5s] ease-in-out"></div>
              <div className={`flex-shrink-0 w-3 h-3 rounded-full ${theme.bg} mb-4 shadow-[0_4px_8px_rgba(0,0,0,0.2)] group-hover:scale-150 transition-transform duration-500`} />
              <span className="text-[15px] md:text-[17px] font-sans text-gray-700 font-medium leading-relaxed relative z-10">
                {detail}
              </span>
            </motion.div>
          );
        })}

      </div>
    </motion.div>
  );
}
