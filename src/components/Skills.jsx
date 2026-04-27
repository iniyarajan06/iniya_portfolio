import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  {
    category: "Programming",
    skills: [
      { name: "Python", level: 95 },
      { name: "Java", level: 85 },
      { name: "SQL", level: 90 },
      { name: "C++", level: 80 },
      { name: "JavaScript", level: 85 },
    ]
  },
  {
    category: "AI / ML",
    skills: [
      { name: "Machine Learning", level: 90 },
      { name: "Deep Learning", level: 85 },
      { name: "NLP / LLM", level: 85 },
      { name: "LangChain / RAG", level: 80 },
      { name: "OpenCV", level: 75 },
      { name: "Scikit-learn", level: 90 },
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "FastAPI", level: 90 },
      { name: "Flask", level: 85 },
      { name: "REST APIs", level: 90 },
    ]
  },
  {
    category: "Database & Tools",
    skills: [
      { name: "PostgreSQL / MongoDB / MySQL", level: 85 },
      { name: "Git / VS Code / Jupyter", level: 95 },
      { name: "n8n (Automation)", level: 90 },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-[#060a16] relative">
      <div className="absolute left-0 top-1/4 w-72 h-72 bg-electric-blue/10 rounded-full blur-[100px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-glow to-electric-blue">Skills</span></h2>
          <div className="w-20 h-1 bg-cyan-glow mx-auto rounded-full glow-cyan"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {skillsData.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card p-8 rounded-2xl"
            >
              <h3 className="text-2xl font-semibold mb-6 text-white flex items-center gap-3">
                <span className="w-2 h-8 bg-electric-blue rounded-full glow-blue"></span>
                {category.category}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm font-medium mb-2 pr-1">
                      <span className="text-gray-200">{skill.name}</span>
                      <span className="text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2.5 overflow-hidden border border-white/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                        className="bg-gradient-to-r from-electric-blue to-cyan-glow h-2.5 rounded-full relative"
                      >
                        <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]"></div>
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
