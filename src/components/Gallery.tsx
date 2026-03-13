import { motion } from 'framer-motion';

const images = [
  { src: "/portfolio-random/images/coding.jpg", title: "Innovating", desc: "Software development sessions" },
  { src: "/portfolio-random/images/teaching-1.jpg", title: "Sharing Knowledge", desc: "Mentoring sessions" },
  { src: "/portfolio-random/images/pointing.jpg", title: "Strategic Vision", desc: "Project planning" },
  { src: "/portfolio-random/images/teaching-2.jpg", title: "Continuous Learning", desc: "Team collaboration" }
];

const Gallery = () => {
  return (
    <section className="py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase">ACTION <span className="gradient-text">SNAPSHOTS</span></h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {images.map((img, idx) => (
          <motion.div
            key={img.src}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="glass-card p-2 group relative h-64 overflow-hidden"
          >
            <div className="w-full h-full bg-[var(--bg-secondary)] rounded-2xl overflow-hidden relative">
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  (e.target as any).src = `https://via.placeholder.com/400x400?text=${img.title.replace(' ', '+')}`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white font-bold text-lg">{img.title}</h3>
                <p className="text-[var(--text-secondary)] text-sm">{img.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
