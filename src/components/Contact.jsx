import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-[#060a16] relative overflow-hidden">
      <div className="absolute right-0 top-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNHYtbGgtaDR2NGg0em0yLTh2NGgtdjRoNHYtOGgtdnptMC04djRoNHYtNGgtdnptLTQgMHY0aDR2LTRoLTR6bTQtOHY0aDR2LTRoLTR6bS00IDB2NGgtdjRoNHYtNGh2em0wIDhWMThINnY0aDR6IiBmaWxsPSIjMWUzYTg3IiBmaWxsLW9wYWNpdHk9IjAuMDUiLz48L2c+PC9zdmc+')] opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-cyan-glow">Touch</span></h2>
          <div className="w-20 h-1 bg-electric-blue mx-auto rounded-full glow-blue"></div>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            I'm currently open for highly technical roles in AI, Machine Learning, and Automation. Let's build something extraordinary together.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 space-y-8"
          >
            <div className="glass p-6 rounded-2xl flex items-start gap-4 border border-white/5">
              <div className="p-4 bg-electric-blue/10 rounded-full text-electric-blue">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Location</h3>
                <p className="text-gray-400">Chennai, India</p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl flex items-start gap-4 border border-white/5">
              <div className="p-4 bg-cyan-glow/10 rounded-full text-cyan-glow">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Email</h3>
                <a href="mailto:iniyarajan01@gmail.com" className="text-gray-400 hover:text-cyan-glow transition-colors">iniyarajan01@gmail.com</a>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl flex items-start gap-4 border border-white/5">
              <div className="p-4 bg-violet/10 rounded-full text-violet">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Phone</h3>
                <p className="text-gray-400">+91 6381074604</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <form className="glass-card p-8 rounded-2xl flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="Your Name"
                  className="w-full bg-deep-navy/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="Your Email"
                  className="w-full bg-deep-navy/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows="4" 
                  placeholder="How can I help you?"
                  className="w-full bg-deep-navy/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition-colors resize-none"
                ></textarea>
              </div>
              
              <button className="w-full py-4 bg-gradient-to-r from-electric-blue to-cyan-glow text-white font-bold rounded-lg mt-2 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 flex items-center justify-center gap-2 group">
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
