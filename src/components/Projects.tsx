import { motion } from 'framer-motion';
import { ExternalLink, Github, Code2, Beaker, Brain, Database } from 'lucide-react';

const projects = [
  {
    title: "BioTech AI - Synapse",
    description: "Advanced research platform for molecular biology with ProtGPS for protein localization and 3D visualization.",
    tech: ["Python", "PyTorch", "Next.js", "ML"],
    icon: <Beaker className="text-[var(--accent-primary)]" />,
    link: "https://github.com/BioTech-Ai",
    color: "from-cyan-500/20 to-blue-500/20"
  },
  {
    title: "Bio AI Roadmap",
    description: "Comprehensive 7-stage learning path for developers entering the Biotech AI space.",
    tech: ["Bioinformatics", "MLOps", "Genomics"],
    icon: <Brain className="text-[var(--accent-secondary)]" />,
    link: "https://github.com/LAZERAI",
    color: "from-pink-500/20 to-purple-500/20"
  },
  {
    title: "ML Classification Pipeline",
    description: "Generic machine learning pipeline supporting both classification and regression with automated model comparison.",
    tech: ["Scikit-learn", "Python", "Tableau"],
    icon: <Database className="text-[var(--accent-tertiary)]" />,
    link: "https://github.com/LAZERAI",
    color: "from-yellow-500/20 to-orange-500/20"
  },
  {
    title: "Facial Emotion Recognition",
    description: "Real-time facial emotion recognition using EfficientNetB0 transfer learning and DeepFace.",
    tech: ["OpenCV", "TensorFlow", "CNN"],
    icon: <Brain className="text-green-500" />,
    link: "https://github.com/LAZERAI",
    color: "from-green-500/20 to-emerald-500/20"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-4">SELECTED <span className="gradient-text">PROJECTS</span></h2>
        <p className="text-[var(--text-secondary)]">Exploring the frontiers of AI and Biotechnology.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className={`glass-card p-8 group relative overflow-hidden bg-gradient-to-br ${project.color}`}
          >
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-white/5 rounded-2xl">
                {project.icon}
              </div>
              <div className="flex gap-4">
                <a href={project.link} target="_blank" className="hover:text-[var(--accent-primary)]"><Github size={20} /></a>
                <a href={project.link} target="_blank" className="hover:text-[var(--accent-primary)]"><ExternalLink size={20} /></a>
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
            <p className="text-[var(--text-secondary)] mb-6 text-sm">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span key={t} className="text-[10px] font-bold px-3 py-1 rounded-full bg-white/10 border border-white/5 uppercase tracking-widest">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a href="https://github.com/LAZERAI" target="_blank" className="btn btn-outline group">
          VIEW ALL ON GITHUB <Code2 className="ml-2 group-hover:rotate-12 transition-transform" />
        </a>
      </div>
    </section>
  );
};

export default Projects;
