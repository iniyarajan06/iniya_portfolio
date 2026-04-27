import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNHYtbGgtaDR2NGg0em0yLTh2NGgtdjRoNHYtOGgtdnptMC04djRoNHYtNGgtdnptLTQgMHY0aDR2LTRoLTR6bTQtOHY0aDR2LTRoLTR6bS00IDB2NGgtdjRoNHYtNGh2em0wIDhWMThINnY0aDR6IiBmaWxsPSIjMWUzYTg3IiBmaWxsLW9wYWNpdHk9IjAuMDUiLz48L2c+PC9zdmc+')] opacity-20"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-glow/10 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-left"
          >
            <h2 className="text-cyan-glow font-medium text-lg tracking-wider mb-2">HELLO, I'M</h2>
            <h1 className="text-5xl md:text-7xl font-bold font-sans text-white mb-4">
              Iniya Rajan
            </h1>
            
            <div className="text-2xl md:text-4xl font-semibold mb-6 text-gray-300 h-[40px] md:h-[50px]">
              <span className="mr-3">A</span>
              <TypeAnimation
                sequence={[
                  'AI Engineer',
                  2000,
                  'ML Developer',
                  2000,
                  'Automation Builder',
                  2000,
                  'Full Stack Innovator',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-cyan-glow"
                repeat={Infinity}
              />
            </div>
            
            <p className="text-lg text-gray-400 max-w-xl mb-10 leading-relaxed">
              Building intelligent systems with AI, automation, and scalable solutions. 
              Passionate about solving real-world problems using modern technologies.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="group relative px-6 py-3 font-semibold text-white bg-electric-blue rounded-lg shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all duration-300 flex items-center gap-2">
                View Projects
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#" className="px-6 py-3 font-semibold text-white bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-2 backdrop-blur-sm">
                <Download size={18} />
                Download Resume
              </a>
              <a href="#contact" className="px-6 py-3 p-3 text-gray-300 hover:text-cyan-glow border border-transparent hover:border-cyan-glow/30 rounded-lg transition-all duration-300 flex items-center gap-2">
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
          
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 w-full h-full rounded-full border-2 border-transparent bg-gradient-to-tr from-electric-blue via-violet to-cyan-glow p-[2px] animate-spin-slow glow-cyan" style={{ animationDuration: '8s' }}>
                <div className="w-full h-full bg-deep-navy rounded-full"></div>
              </div>
              <img 
                src="/profile.png" 
                alt="Iniya Rajan" 
                className="absolute inset-[6px] w-[calc(100%-12px)] h-[calc(100%-12px)] object-cover object-top rounded-full border-4 border-deep-navy z-10"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
