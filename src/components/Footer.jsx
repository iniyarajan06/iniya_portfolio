import React from 'react';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-deep-navy pt-16 pb-8 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center">
          <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-electric-blue to-cyan-glow mb-6">
            IR.
          </div>
          
          <div className="flex space-x-6 mb-8">
            <a href="https://github.com/iniyarajan06" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-white/10 hover:text-cyan-glow transition-colors text-gray-400">
              <FaGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/iniya-rajan-182000289" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-white/10 hover:text-electric-blue transition-colors text-gray-400">
              <FaLinkedin size={20} />
            </a>
            <a href="mailto:iniyarajan01@gmail.com" className="p-3 bg-white/5 rounded-full hover:bg-white/10 hover:text-violet transition-colors text-gray-400">
              <Mail size={20} />
            </a>
          </div>
          
          <p className="text-gray-500 text-sm flexitems-center gap-1">
            © 2026 Iniya Rajan. Built with React & AI.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
