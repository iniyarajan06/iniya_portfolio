import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Code, GraduationCap } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <GraduationCap size={24} className="text-electric-blue" />, value: "9.28", label: "CGPA" },
    { icon: <Code size={24} className="text-violet" />, value: "5+", label: "Projects" },
    { icon: <Award size={24} className="text-cyan-glow" />, value: "8+", label: "Certifications" },
    { icon: <BookOpen size={24} className="text-electric-blue" />, value: "3+", label: "Internships" },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-cyan-glow">Me</span></h2>
          <div className="w-20 h-1 bg-electric-blue mx-auto rounded-full glow-blue"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute -right-20 -top-20 w-40 h-40 bg-violet/20 rounded-full blur-3xl"></div>
            <div className="text-lg text-gray-300 leading-relaxed relative z-10 space-y-4">
              <p>Hi, I’m Iniya 👋</p>
              <p>An AI & Data Science student passionate about building real-world AI projects, not just learning theory.</p>
              <p>I actively work with agentic AI tools to automate workflows, simplify complex tasks, and boost productivity. Along with strong prompt engineering skills, I continuously explore emerging AI trends and how they can be modeled into practical, impactful solutions.</p>
              <p>With experience from 3+ internships, hands-on projects, and constant experimentation, I believe in using AI not to complicate work, but to make life and systems smarter, faster, and more efficient.</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="glass p-6 rounded-xl text-center hover:-translate-y-2 transition-transform duration-300 shadow-lg border border-white/5"
              >
                <div className="flex justify-center mb-4">{stat.icon}</div>
                <h3 className="text-3xl font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-gray-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
