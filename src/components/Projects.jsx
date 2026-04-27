import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: "GoCampus Indoor Navigation",
    description: "Multi-floor routing system using BLE RSSI localization, KNN algorithm, and A* pathfinding.",
    tags: ["Python", "KNN", "BLE", "A*"],
    github: "#",
    demo: "#"
  },
  {
    title: "QR + Face Attendance System",
    description: "Robust dual-factor attendance tracking combining strict face recognition and dynamic QR validation in real-time.",
    tags: ["OpenCV", "Python", "Face Recognition"],
    github: "#",
    demo: "#"
  },
  {
    title: "Virtual Legal Bot",
    description: "LLM-driven legal chatbot powered by LangChain and customized RAG pipeline for accurate query resolution.",
    tags: ["LLM", "LangChain", "RAG"],
    github: "#",
    demo: "#"
  },
  {
    title: "Retail Insight ML Model",
    description: "Advanced demand forecasting using Random Forest algorithms to optimize retail supply chains.",
    tags: ["Machine Learning", "Random Forest"],
    github: "#",
    demo: "#"
  },
  {
    title: "Email Automation System",
    description: "End-to-end n8n workflow automation to handle, categorize, and respond to bulk email queries.",
    tags: ["n8n", "Workflow Automation"],
    github: "#",
    demo: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-[#060a16] relative">
      <div className="absolute right-0 top-1/2 w-96 h-96 bg-cyan-glow/10 rounded-full blur-[100px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-cyan-glow">Projects</span></h2>
          <div className="w-20 h-1 bg-electric-blue mx-auto rounded-full glow-blue"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300 border border-white/5 hover:border-cyan-glow/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-electric-blue/10 rounded-lg text-electric-blue group-hover:text-cyan-glow transition-colors">
                  <FolderGit2 size={32} />
                </div>
                <div className="flex gap-3">
                  <a href={project.github} className="text-gray-400 hover:text-white transition-colors"><FaGithub size={20} /></a>
                  <a href={project.demo} className="text-gray-400 hover:text-cyan-glow transition-colors"><ExternalLink size={20} /></a>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-electric-blue transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs font-mono text-cyan-glow bg-cyan-glow/10 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
