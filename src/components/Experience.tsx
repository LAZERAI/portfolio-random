import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    role: "AI/ML & Data Analytics Intern",
    company: "Coderzon",
    location: "Kochi, Kerala",
    period: "10/2025 - Present",
    desc: "Building machine learning models and data analytics pipelines using Python and Scikit-learn. Developing production-ready ML APIs."
  },
  {
    role: "Data Analytics Intern",
    company: "Oracuz Infotech",
    location: "Thiruvananthapuram, Kerala",
    period: "01/2024 - 04/2024",
    desc: "Developed sales forecasting models using ARIMA. Delivered actionable insights to enhance decision-making and drive business growth."
  },
  {
    role: "Business Process Mapping Intern",
    company: "Neptune RMC Pvt. Ltd",
    location: "Edayar, Kerala",
    period: "01/2023 - 02/2023",
    desc: "Conducted business process mapping for concrete production. Identified process improvements resulting in 15% efficiency gains."
  },
  {
    role: "Organizational Study Intern",
    company: "Indo German Carbons Ltd",
    location: "Edayar, Kerala",
    period: "06/2022 - 07/2022",
    desc: "Conducted organizational study at India's largest activated carbon manufacturing facility. Analyzed functional areas including Finance and HR."
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-4"><span className="gradient-text">CAREER</span> JOURNEY</h2>
      </div>

      <div className="relative max-w-4xl mx-auto pl-8 border-l-2 border-[var(--accent-primary)]/20">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.role + exp.company}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="mb-12 relative"
          >
            {/* Dot */}
            <div className="absolute -left-[41px] top-2 w-4 h-4 rounded-full bg-[var(--accent-primary)] border-4 border-[var(--bg-primary)] shadow-[0_0_10px_rgba(0,242,255,0.5)]"></div>
            
            <div className="glass-card p-8 group hover:bg-[var(--accent-primary)]/5 transition-colors">
              <div className="flex flex-col md:flex-row justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-bold group-hover:text-[var(--accent-primary)] transition-colors">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-[var(--accent-secondary)] font-semibold text-sm">
                    <Briefcase size={14} /> {exp.company}
                  </div>
                </div>
                <div className="flex flex-col items-end text-xs text-[var(--text-secondary)]">
                  <div className="flex items-center gap-2">
                    <Calendar size={12} /> {exp.period}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={12} /> {exp.location}
                  </div>
                </div>
              </div>
              
              <p className="text-[var(--text-secondary)] leading-relaxed group-hover:text-white transition-colors">
                {exp.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
