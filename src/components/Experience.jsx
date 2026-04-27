import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "AI Intern",
      company: "Infosys Springboard",
      duration: "Dec 2024 - Present",
      bullets: [
        "Built crop yield prediction ML model.",
        "Improved tracking accuracy by 18% optimizing model inferences."
      ]
    },
    {
      role: "AI Intern",
      company: "Magnion Technology Factory",
      duration: "Aug 2024 - Oct 2024",
      bullets: [
        "Built QR + Face Recognition Attendance system scalable for 200+ users.",
        "Integrated computer vision modules natively connected to secured tracking DB."
      ]
    },
    {
      role: "AI Automation Intern",
      company: "DoorBox (US)",
      duration: "May 2024 - Jul 2024",
      bullets: [
        "Built comprehensive automation workflows using n8n.",
        "Reduced manual operational work by 40% globally."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet to-electric-blue">Experience</span></h2>
          <div className="w-20 h-1 bg-violet mx-auto rounded-full glow-violet"></div>
        </motion.div>

        <div className="relative border-l border-white/10 ml-3 md:ml-0 md:border-l-0">
          {/* Vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-white/10"></div>
          
          {experiences.map((exp, index) => (
            <div key={index} className="mb-12 relative md:w-1/2 md:even:ml-auto md:odd:mr-auto md:odd:pr-10 md:even:pl-10 pb-4">
              {/* Dot */}
              <div className="absolute w-6 h-6 bg-deep-navy border-2 border-violet rounded-full -left-[15px] top-4 md:left-auto md:odd:-right-[12px] md:even:-left-[12px] z-10 glow-violet flex items-center justify-center">
                <div className="w-2 h-2 bg-electric-blue rounded-full"></div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-card p-8 rounded-2xl ml-6 md:ml-0 hover:-translate-y-1 transition-transform border border-white/5 hover:border-violet/30"
              >
                <div className="flex items-center gap-3 mb-2 text-violet">
                  <Briefcase size={20} />
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                </div>
                <h4 className="text-lg font-medium text-electric-blue mb-1">{exp.company}</h4>
                <p className="text-sm text-gray-500 mb-4">{exp.duration}</p>
                <ul className="space-y-2 text-gray-300">
                  {exp.bullets.map((bullet, bidx) => (
                    <li key={bidx} className="flex gap-2 text-sm">
                      <span className="text-cyan-glow mt-1">▹</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
