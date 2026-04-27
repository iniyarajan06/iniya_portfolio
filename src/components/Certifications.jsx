import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const certifications = [
  "Deloitte Data Analytics",
  "Microsoft Azure AI",
  "Google Data Analytics",
  "IBM SQL",
  "AWS DevOps",
  "Infosys AI",
  "NPTEL Java",
  "NPTEL Python for Data Science"
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 relative">
      <div className="absolute left-1/4 bottom-0 w-80 h-80 bg-violet/10 rounded-full blur-[100px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet to-electric-blue">Certifications</span></h2>
          <div className="w-20 h-1 bg-violet mx-auto rounded-full glow-violet"></div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="glass p-6 rounded-xl flex flex-col items-center justify-center text-center gap-4 border border-white/5 hover:border-violet/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all cursor-default"
            >
              <div className="p-3 bg-violet/10 text-violet rounded-full">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-sm font-semibold text-gray-200">{cert}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
