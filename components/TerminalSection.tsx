'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import TypeWriter from './TypeWriter';

interface TerminalSectionProps {
  command: string;
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function TerminalSection({ 
  command, 
  children, 
  delay = 0, 
  className = "" 
}: TerminalSectionProps) {
  const [showContent, setShowContent] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: delay }}
      viewport={{ once: true, margin: "-100px" }}
      className={`mb-8 ${className}`}
    >
      <div className="flex items-center mb-4">
        <span className="terminal-prompt mr-2">victor@portfolio:~$</span>
        <TypeWriter 
          text={command}
          speed={30}
          delay={delay * 1000}
          onComplete={() => setShowContent(true)}
          className="terminal-input"
        />
      </div>
      
      {showContent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="terminal-output ml-6 pl-4 border-l border-green-500"
        >
          {children}
        </motion.div>
      )}
    </motion.div>
  );
} 