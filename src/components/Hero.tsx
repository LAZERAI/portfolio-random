import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const roles = [
  "Bio-AI Software Engineer",
  "ML Engineer",
  "Data Analyst",
  "Problem Solver"
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 pt-32">
      <div className="flex-1 space-y-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-xl font-bold text-[var(--accent-primary)] mb-2">HI, I AM</h2>
          <h1 className="text-6xl md:text-8xl font-black leading-tight">
            RAIHAN <br />
            <span className="gradient-text">ALI A.S</span>
          </h1>
          
          <div className="h-12 mt-4 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={roles[index]}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="text-2xl md:text-3xl font-bold text-[var(--text-secondary)] flex items-center gap-3"
              >
                <span className="w-8 h-[2px] bg-[var(--accent-secondary)]"></span>
                {roles[index]}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg text-[var(--text-secondary)] max-w-xl"
        >
          Bridging the gap between <strong>Artificial Intelligence</strong> and <strong>Life Sciences</strong>. 
          Building intelligent systems for molecular biology, protein research, and data-driven insights.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex gap-4"
        >
          <a href="#projects" className="btn btn-primary group">
            VIEW PROJECTS <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#contact" className="btn btn-outline">
            CONTACT ME
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="flex-1 flex justify-center items-center relative"
      >
        <div className="w-[300px] h-[400px] md:w-[400px] md:h-[500px] relative glass-card p-4 rotate-3 hover:rotate-0 transition-transform duration-500 overflow-hidden group">
          <div className="w-full h-full bg-[var(--bg-secondary)] rounded-xl flex items-center justify-center relative">
            <img 
              src="/portfolio-random/images/profile.jpg" 
              alt="Raihan Ali A.S" 
              className="w-full h-full object-cover rounded-xl"
              onError={(e) => {
                (e.target as any).src = 'https://via.placeholder.com/400x500?text=Profile+Image';
              }}
            />
            {/* Holographic Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] to-transparent opacity-60"></div>
            <div className="absolute bottom-4 left-4 right-4 p-4 glass-card border-none bg-black/40 text-xs">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[var(--accent-primary)] font-bold">BIO-AI ENGINEER</span>
                <span className="opacity-60">LOC: KERALA, IN</span>
              </div>
              <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "95%" }}
                  transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                  className="h-full bg-[var(--accent-primary)]"
                ></motion.div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating elements */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -top-4 -right-4 w-24 h-24 glass-card flex items-center justify-center rotate-12"
        >
          <div className="text-3xl">🧬</div>
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute -bottom-8 -left-8 w-32 h-32 glass-card flex items-center justify-center -rotate-12"
        >
          <div className="text-4xl">💻</div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;
