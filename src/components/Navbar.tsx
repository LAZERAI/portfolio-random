import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center glass-card m-4 mt-6 border-none"
    >
      <div className="text-xl font-black gradient-text">RAIHAN ALI</div>
      
      <div className="hidden md:flex gap-8 font-medium text-sm tracking-wider">
        <a href="#about" className="hover:text-[var(--accent-primary)]">ABOUT</a>
        <a href="#projects" className="hover:text-[var(--accent-primary)]">PROJECTS</a>
        <a href="#experience" className="hover:text-[var(--accent-primary)]">EXPERIENCE</a>
        <a href="#contact" className="hover:text-[var(--accent-primary)]">CONTACT</a>
      </div>

      <div className="flex items-center gap-4">
        <a href="https://github.com/LAZERAI" target="_blank" className="hover:text-[var(--accent-primary)]"><Github size={20} /></a>
        <a href="https://linkedin.com/in/raihan-ali-as" target="_blank" className="hover:text-[var(--accent-primary)]"><Linkedin size={20} /></a>
        <a href="mailto:raihanalias475@gmail.com" className="hover:text-[var(--accent-primary)]"><Mail size={20} /></a>
        <a 
          href="/portfolio-random/resume.pdf" 
          download 
          className="btn btn-primary !py-2 !px-4 !text-xs"
        >
          <Download size={14} /> RESUME
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
