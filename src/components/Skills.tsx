import { motion } from 'framer-motion';
import { Code, Database, Brain, Terminal } from 'lucide-react';

const skillCategories = [
  {
    title: "Programming",
    icon: <Code />,
    skills: ["Python", "R", "JavaScript", "SQL", "C++", "HTML/CSS"]
  },
  {
    title: "AI/ML",
    icon: <Brain />,
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "Computer Vision", "NLP", "LLMs"]
  },
  {
    title: "Data Analytics",
    icon: <Database />,
    skills: ["Tableau", "PowerBI", "Pandas", "EDA", "Feature Engineering", "Stat Analysis"]
  },
  {
    title: "DevOps & Tools",
    icon: <Terminal />,
    skills: ["Docker", "Kubernetes", "Git", "FastAPI", "Next.js", "DVC"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase"><span className="gradient-text">Mastered</span> STACK</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {skillCategories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="glass-card p-6 border-t-2 border-t-[var(--accent-primary)]/30"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-2 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] rounded-lg">
                {cat.icon}
              </div>
              <h3 className="font-bold text-lg uppercase tracking-wider">{cat.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {cat.skills.map(skill => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 242, 255, 0.2)' }}
                  className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold text-[var(--text-secondary)] hover:text-white cursor-default transition-colors"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
