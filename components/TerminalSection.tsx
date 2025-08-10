'use client';

import { motion } from 'framer-motion';
import { forwardRef, useState } from 'react';
import TypeWriter from './TypeWriter';

interface TerminalSectionProps {
  command: string;
  children: React.ReactNode;
  delay?: number;
  className?: string;
  isVisible?: boolean;
  sectionId: string;
  currentSection: string;
  setCurrentSection: (section: string) => void;
}

const TerminalSection = forwardRef<HTMLDivElement, TerminalSectionProps>(({ 
  command, 
  children, 
  delay = 0, 
  className = "", 
  isVisible = true,
  sectionId,
  currentSection,
  setCurrentSection
}, ref) => {
  const [showContent, setShowContent] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={{ 
        opacity: hasAnimated ? 1 : 0, 
        y: hasAnimated ? 0 : 50
      }}
      transition={{ duration: 0.6, delay: delay }}
      onViewportEnter={() => {
        setCurrentSection(sectionId);
        if (!hasAnimated) {
          setHasAnimated(true);
          setShowContent(false); // Reset content visibility for new animations
        }
      }}
      viewport={{ margin: "-50px" }}
      className={`${className}`}
    >
      <div className="flex items-center mb-6 md:mb-8">
        <span className="terminal-prompt mr-3 text-sm md:text-base">victor@portfolio:~$</span>
        <TypeWriter 
          text={command}
          speed={30}
          delay={delay * 1000}
          onComplete={() => setShowContent(true)}
          className="terminal-input text-sm md:text-base"
          isVisible={isVisible}
          showCursor={currentSection === sectionId}
        />
      </div>
      
      {showContent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="terminal-output ml-0 md:ml-8 pl-0 md:pl-6 border-l-0 md:border-l border-gray-300"
        >
          {children}
        </motion.div>
      )}
    </motion.div>
  );
});

TerminalSection.displayName = 'TerminalSection';

export default TerminalSection;