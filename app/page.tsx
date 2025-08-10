'use client';

import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import TypeWriter from '../components/TypeWriter';
import TerminalSection from '../components/TerminalSection';
import ScrollProgress from '../components/ScrollProgress';

export default function Home() {
  const [headerInView, setHeaderInView] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const [headerAnimated, setHeaderAnimated] = useState(false);
  const [footerAnimated, setFooterAnimated] = useState(false);
  const [currentSection, setCurrentSection] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.01
  });

  return (
    <>
      <ScrollProgress scaleX={scaleX} />
      <div className="min-h-screen bg-white text-gray-800 py-12 px-6 md:py-20 md:px-12">
        <div className="max-w-5xl mx-auto space-y-16 md:space-y-24">
          
          {/* Terminal Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: headerAnimated ? 1 : 0 }}
            transition={{ duration: 1 }}
            onViewportEnter={() => {
              setHeaderInView(true);
              setCurrentSection('header');
              if (!headerAnimated) setHeaderAnimated(true);
            }}
            onViewportLeave={() => setHeaderInView(false)}
            viewport={{ margin: "-100px" }}
            className="text-center md:text-left"
          >
            <div className="flex items-center justify-center md:justify-start mb-8 p-4">
              <span className="terminal-prompt mr-3 text-sm md:text-base ">victor@portfolio:~$</span>
              <TypeWriter
                text="whoami"
                speed={100}
                showCursor={currentSection === 'header'}
                className="text-sm md:text-base"
                isVisible={headerInView}
              />
            </div>
            <div className="terminal-output ml-0 md:ml-8 text-3xl md:text-5xl font-bold mb-4 tracking-wide text-gray-900">
              Victor Wu
            </div>
            <div className="terminal-output ml-0 md:ml-8 text-lg md:text-2xl opacity-70 mb-8 text-gray-700">
              Software Engineer | Computer Science @ University of Waterloo
            </div>
            <div className="terminal-output ml-0 md:ml-8 text-sm md:text-base opacity-60 max-w-2xl text-gray-600">
              Building the future one line of code at a time
            </div>
          </motion.div>

          {/* About Section */}
          <TerminalSection 
            command="cat about.txt" 
            delay={0.5}
            sectionId="about"
            currentSection={currentSection}
            setCurrentSection={setCurrentSection}
          >
            <div className="space-y-6 text-base md:text-lg leading-relaxed max-w-3xl">
              <p className="opacity-90">
                Computer Science student at University of Waterloo with hands-on experience
                as a Software Engineer at Versa Networks. Passionate about building scalable
                front-end infrastructure and creating innovative developer tools.
              </p>
              <p className="opacity-90">
                Recipient of the President&apos;s Scholarship of Distinction, with expertise in
                full-stack development, UI/UX design, and AI/ML applications.
              </p>
            </div>
          </TerminalSection>

          {/* Experience Section */}
          <TerminalSection 
            command="ls -la experience/" 
            delay={0.5}
            sectionId="experience"
            currentSection={currentSection}
            setCurrentSection={setCurrentSection}
          >
            <div className="space-y-8 md:space-y-12 p-4">
              <div className="border border-gray-300 p-6 md:p-8 rounded-lg bg-gray-50">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2 md:mb-0">Software Engineer</h3>
                  <span className="text-sm md:text-base text-gray-600 font-mono">May 2025 - Present</span>
                </div>
                <div className="text-green-600 mb-3 text-base md:text-lg font-medium">Versa Networks | California, United States</div>
                <div className="text-sm md:text-base mb-6 text-gray-700 font-mono bg-green-100 px-3 py-2 rounded inline-block">
                  TypeScript • JavaScript • React • CSS • Storybook
                </div>
                <ul className="space-y-3 text-sm md:text-base text-gray-700 leading-relaxed">
                  <li className="flex items-start"><span className="text-green-600 mr-3">▸</span>Built internal developer tool streamlining UI deployment across 3000+ screens</li>
                  <li className="flex items-start"><span className="text-green-600 mr-3">▸</span>Improved front-end infrastructure scalability, reducing deployment time by 40%</li>
                  <li className="flex items-start"><span className="text-green-600 mr-3">▸</span>Led development of 50+ complex UI components across 2 product teams</li>
                </ul>
              </div>

              <div className="border border-gray-300 p-6 md:p-8 rounded-lg bg-gray-50">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2 md:mb-0">Software Engineer Intern</h3>
                  <span className="text-sm md:text-base text-gray-600 font-mono">May 2023 - Aug 2023 | May 2024 - Aug 2024</span>
                </div>
                <div className="text-green-600 mb-3 text-base md:text-lg font-medium">Versa Networks | California, United States</div>
                <div className="text-sm md:text-base mb-6 text-gray-700 font-mono bg-green-100 px-3 py-2 rounded inline-block">
                  JavaScript • HTML • CSS • PHP • Bootstrap 5 • WordPress • AJAX
                </div>
                <ul className="space-y-3 text-sm md:text-base text-gray-700 leading-relaxed">
                  <li className="flex items-start"><span className="text-green-600 mr-3">▸</span>Engineered full-stack search infrastructure indexing 400+ dynamic resources</li>
                  <li className="flex items-start"><span className="text-green-600 mr-3">▸</span>Integrated Versa&apos;s GPT AI API for natural language query responses</li>
                  <li className="flex items-start"><span className="text-green-600 mr-3">▸</span>Led website redesign improving user engagement and organic traffic by 20%</li>
                </ul>
              </div>
            </div>
          </TerminalSection>

          {/* Education Section */}
          <TerminalSection 
            command="cat education.log" 
            delay={0.5}
            sectionId="education"
            currentSection={currentSection}
            setCurrentSection={setCurrentSection}
          >
            <div className="border border-gray-300 p-6 md:p-8 rounded-lg bg-gray-50">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2 md:mb-0">Bachelor of Computer Science (Co-op)</h3>
                <span className="text-sm md:text-base text-gray-600 font-mono">Sept 2021 - April 2026</span>
              </div>
              <div className="text-green-600 mb-4 text-base md:text-lg font-medium">University of Waterloo</div>
              <div className="text-sm md:text-base mb-6 text-gray-800 bg-green-100 px-3 py-2 rounded inline-block">
                🏆 Recipient of President&apos;s Scholarship of Distinction
              </div>
              <div className="text-sm md:text-base text-gray-700">
                <strong className="text-gray-900">Coursework:</strong> Object Oriented Programming, Data Structures, Algorithms, 
                Operating Systems, Artificial Intelligence, Machine Learning, Computer Networks, Systems Design
              </div>
            </div>
          </TerminalSection>

          {/* Projects Section */}
          <TerminalSection 
            command="ls -la projects/" 
            delay={0.5}
            sectionId="projects"
            currentSection={currentSection}
            setCurrentSection={setCurrentSection}
          >
            <div className="space-y-8 md:space-y-12">
              <div className="border border-gray-300 p-6 md:p-8 rounded-lg bg-gray-50">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                  <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2 md:mb-0">Financial Analysis and Automation LLM</h3>
                  <a href="#" className="text-green-600 hover:text-gray-900 transition-colors text-sm md:text-base font-mono">
                    Live Demo →
                  </a>
                </div>
                <ul className="space-y-3 text-sm md:text-base text-gray-700 leading-relaxed">
                  <li className="flex items-start"><span className="text-green-600 mr-3">▸</span>Engineered real-time RAG over Kaggle financial dataset for S&P 500 stocks</li>
                  <li className="flex items-start"><span className="text-green-600 mr-3">▸</span>Processed live Yahoo Finance API data with automated multi-source news scraping</li>
                  <li className="flex items-start"><span className="text-green-600 mr-3">▸</span>Leveraged Google Gemini 1.5 Flash for AI-powered sentiment analysis</li>
                </ul>
              </div>

              <div className="border border-gray-300 p-6 md:p-8 rounded-lg bg-gray-50">
                <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">Brain Tumor Classifier</h3>
                <ul className="space-y-3 text-sm md:text-base text-gray-700 leading-relaxed">
                  <li className="flex items-start"><span className="text-green-600 mr-3">▸</span>Developed custom CNN in Python achieving 98% accuracy on 1000 MRI scans</li>
                  <li className="flex items-start"><span className="text-green-600 mr-3">▸</span>Leveraged Gemini 1.5 Flash for multimodal MRI inputs</li>
                  <li className="flex items-start"><span className="text-green-600 mr-3">▸</span>Optimized model for inference under 200ms per classification</li>
                </ul>
              </div>
            </div>
          </TerminalSection>

          {/* Skills Section */}
          <TerminalSection 
            command="cat skills.json | jq ." 
            delay={0.5}
            sectionId="skills"
            currentSection={currentSection}
            setCurrentSection={setCurrentSection}
          >
            <div className="space-y-8">
              <div>
                <h4 className="text-lg md:text-xl font-semibold text-gray-900 mb-4 md:mb-6">Languages:</h4>
                <div className="flex flex-wrap gap-3 md:gap-4">
                  {['C++', 'C', 'JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'PHP', 'HTML', 'CSS'].map((skill) => (
                    <span key={skill} className="px-4 py-2 md:px-5 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base bg-gray-100 hover:bg-green-100 transition-colors text-gray-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-lg md:text-xl font-semibold text-gray-900 mb-4 md:mb-6">Frameworks & Tools:</h4>
                <div className="flex flex-wrap gap-3 md:gap-4">
                  {['React', 'Bootstrap 5', 'WordPress', 'Storybook', 'NumPy', 'Pandas'].map((skill) => (
                    <span key={skill} className="px-4 py-2 md:px-5 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base bg-gray-100 hover:bg-green-100 transition-colors text-gray-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </TerminalSection>

          {/* Contact Section */}
          <TerminalSection 
            command="cat contact.sh" 
            delay={0.5}
            sectionId="contact"
            currentSection={currentSection}
            setCurrentSection={setCurrentSection}
          >
            <div className="space-y-6 md:space-y-8">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl">
                Ready to connect? Reach out through any of these channels:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                <a href="mailto:victor@example.com" className="flex items-center p-4 md:p-6 border border-gray-300 rounded-lg bg-gray-50 hover:bg-green-100 transition-colors group">
                  <span className="text-green-600 mr-4 text-xl">📧</span>
                  <span className="group-hover:text-gray-900 transition-colors text-sm md:text-base text-gray-700">Email</span>
                </a>
                <a href="https://www.linkedin.com/in/victorwua634911b5/" className="flex items-center p-4 md:p-6 border border-gray-300 rounded-lg bg-gray-50 hover:bg-green-100 transition-colors group">
                  <span className="text-green-600 mr-4 text-xl">💼</span>
                  <span className="group-hover:text-gray-900 transition-colors text-sm md:text-base text-gray-700">LinkedIn</span>
                </a>
                <a href="https://github.com/VictorWu03" className="flex items-center p-4 md:p-6 border border-gray-300 rounded-lg bg-gray-50 hover:bg-green-100 transition-colors group">
                  <span className="text-green-600 mr-4 text-xl">💻</span>
                  <span className="group-hover:text-gray-900 transition-colors text-sm md:text-base text-gray-700">GitHub</span>
                </a>
              </div>
            </div>
          </TerminalSection>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: footerAnimated ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            onViewportEnter={() => {
              setFooterInView(true);
              setCurrentSection('footer');
              if (!footerAnimated) setFooterAnimated(true);
            }}
            onViewportLeave={() => setFooterInView(false)}
            viewport={{ margin: "-100px" }}
            className="text-center pt-12 md:pt-16 border-t border-gray-300"
          >
            <div className="flex items-center justify-center mb-8">
              <span className="terminal-prompt mr-3 text-sm md:text-base">victor@portfolio:~$</span>
              <TypeWriter 
                text="exit" 
                speed={100}
                delay={500}
                showCursor={currentSection === 'footer'}
                className="text-sm md:text-base"
                isVisible={footerInView}
              />
            </div>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              © 2025 Victor Wu. Built with Next.js, React
            </p>
          </motion.div>
        </div>
      </div>
    </>
  );
}

