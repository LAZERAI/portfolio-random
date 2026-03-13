import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 glass-card p-12 overflow-hidden relative">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent-primary)]/10 blur-[100px] rounded-full"></div>
        
        <div>
          <h2 className="text-4xl font-black mb-6 uppercase">Let's <span className="gradient-text">Connect</span></h2>
          <p className="text-[var(--text-secondary)] mb-12 text-lg">
            Interested in collaborating or have a question about Bio-AI? 
            Reach out via the form or through my social channels.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-6 group">
              <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-[var(--accent-primary)]/20 transition-colors">
                <Mail className="text-[var(--accent-primary)]" />
              </div>
              <div>
                <p className="text-xs uppercase font-bold opacity-50">Email</p>
                <p className="font-semibold">raihanalias475@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-[var(--accent-secondary)]/20 transition-colors">
                <Phone className="text-[var(--accent-secondary)]" />
              </div>
              <div>
                <p className="text-xs uppercase font-bold opacity-50">Phone</p>
                <p className="font-semibold">+91 9061316855</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-[var(--accent-tertiary)]/20 transition-colors">
                <MapPin className="text-[var(--accent-tertiary)]" />
              </div>
              <div>
                <p className="text-xs uppercase font-bold opacity-50">Location</p>
                <p className="font-semibold">Ernakulam, Kerala, India</p>
              </div>
            </div>
          </div>
        </div>

        <motion.form 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="space-y-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" 
              placeholder="YOUR NAME" 
              className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-[var(--accent-primary)] outline-none transition-colors text-xs font-bold" 
            />
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-[var(--accent-primary)] outline-none transition-colors text-xs font-bold" 
            />
          </div>
          <input 
            type="text" 
            placeholder="SUBJECT" 
            className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-[var(--accent-primary)] outline-none transition-colors text-xs font-bold" 
          />
          <textarea 
            rows={5} 
            placeholder="YOUR MESSAGE" 
            className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-[var(--accent-primary)] outline-none transition-colors text-xs font-bold"
          ></textarea>
          
          <button className="btn btn-primary w-full justify-center group">
            SEND MESSAGE <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
