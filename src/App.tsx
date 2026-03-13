import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[var(--accent-primary)] selection:text-black">
      <Navbar />
      
      <main className="container mx-auto px-4 md:px-8">
        <Hero />
        
        <div id="about" className="py-20 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="max-w-3xl text-center"
          >
            <h2 className="text-3xl font-black mb-8 uppercase tracking-widest"><span className="gradient-text">About</span> THE VISION</h2>
            <p className="text-xl text-[var(--text-secondary)] leading-relaxed italic">
              "My mission is to engineer software and AI solutions that accelerate biological discovery. 
              By combining robust engineering practices with advanced machine learning, I aim to solve 
              the most complex challenges in genomics, proteomics, and drug discovery."
            </p>
          </motion.div>
        </div>

        <Skills />
        <Projects />
        <Experience />
        <Gallery />
        <Contact />
      </main>

      <footer className="py-12 text-center border-t border-white/5 bg-[var(--bg-secondary)] mt-20">
        <p className="text-[var(--text-secondary)] text-sm font-medium">
          © {new Date().getFullYear()} RAIHAN ALI A.S. BUILT WITH REACT & PASSION.
        </p>
        <p className="text-[var(--accent-primary)] text-xs mt-2 uppercase tracking-[0.2em] font-black">
          BIO-AI SOFTWARE ENGINEER
        </p>
      </footer>
    </div>
  );
}

export default App;
