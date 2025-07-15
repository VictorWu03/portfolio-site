'use client';

import { motion } from 'framer-motion';
import TypeWriter from '../components/TypeWriter';
import TerminalSection from '../components/TerminalSection';
import ScrollProgress from '../components/ScrollProgress';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <div className="min-h-screen bg-black text-green-500 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Terminal Header */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-12"
        >
          <div className="flex items-center mb-4">
            <span className="terminal-prompt mr-2">victor@portfolio:~$</span>
            <TypeWriter 
              text="whoami" 
              speed={100}
              showCursor={true}
            />
          </div>
          <div className="terminal-output ml-6 text-2xl md:text-4xl font-bold mb-2">
            Victor Wu
          </div>
          <div className="terminal-output ml-6 text-lg md:text-xl opacity-80">
            Software Engineer | Computer Science @ University of Waterloo
          </div>
        </motion.div>

        {/* About Section */}
        <TerminalSection command="cat about.txt" delay={0.5}>
          <div className="space-y-4">
            <p>
              Computer Science student at University of Waterloo with hands-on experience 
              as a Software Engineer at Versa Networks. Passionate about building scalable 
              front-end infrastructure and creating innovative developer tools.
            </p>
            <p>
              Recipient of the President&apos;s Scholarship of Distinction, with expertise in 
              full-stack development, UI/UX design, and AI/ML applications.
            </p>
          </div>
        </TerminalSection>

        {/* Experience Section */}
        <TerminalSection command="ls -la experience/" delay={0.8}>
          <div className="space-y-6">
            <div className="border border-green-500 p-4 rounded">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                <h3 className="text-xl font-semibold text-white">Software Engineer</h3>
                <span className="text-sm opacity-80">May 2025 - Present</span>
              </div>
              <div className="text-green-400 mb-2">Versa Networks | California, United States</div>
              <div className="text-sm mb-3 opacity-80">
                Skills: TypeScript, JavaScript, React, CSS, Storybook
              </div>
              <ul className="space-y-2 text-sm">
                <li>• Built internal developer tool streamlining UI deployment across 3000+ screens</li>
                <li>• Improved front-end infrastructure scalability, reducing deployment time by 40%</li>
                <li>• Led development of 50+ complex UI components across 2 product teams</li>
                <li>• Collaborated on 200+ components used across 3000-4000 screens</li>
                <li>• Accelerated UI development cycles by 25%</li>
              </ul>
            </div>

            <div className="border border-green-500 p-4 rounded">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                <h3 className="text-xl font-semibold text-white">Software Engineer Intern</h3>
                <span className="text-sm opacity-80">May 2023 - Aug 2023 | May 2024 - Aug 2024</span>
              </div>
              <div className="text-green-400 mb-2">Versa Networks | California, United States</div>
              <div className="text-sm mb-3 opacity-80">
                Skills: JavaScript, HTML, CSS, PHP, Bootstrap 5, WordPress, AJAX
              </div>
              <ul className="space-y-2 text-sm">
                <li>• Engineered full-stack search infrastructure indexing 400+ dynamic resources</li>
                <li>• Integrated Versa&apos;s GPT AI API for natural language query responses</li>
                <li>• Led website redesign improving user engagement and organic traffic by 20%</li>
                <li>• Enhanced mobile experience and improved SEO by 30% across 400+ pages</li>
              </ul>
            </div>
          </div>
        </TerminalSection>

        {/* Education Section */}
        <TerminalSection command="cat education.log" delay={1.1}>
          <div className="border border-green-500 p-4 rounded">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
              <h3 className="text-xl font-semibold text-white">Bachelor of Computer Science (Co-op)</h3>
              <span className="text-sm opacity-80">Sept 2021 - April 2026</span>
            </div>
            <div className="text-green-400 mb-2">University of Waterloo</div>
            <div className="text-sm mb-3 opacity-80">
              Recipient of President&apos;s Scholarship of Distinction
            </div>
            <div className="text-sm">
              <strong>Coursework:</strong> Object Oriented Programming, Data Structures, Algorithms, 
              Operating Systems, Artificial Intelligence, Machine Learning, Computer Networks, Systems Design
            </div>
          </div>
        </TerminalSection>

        {/* Projects Section */}
        <TerminalSection command="ls -la projects/" delay={1.4}>
          <div className="space-y-6">
            <div className="border border-green-500 p-4 rounded">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                <h3 className="text-xl font-semibold text-white">Financial Analysis and Automation LLM</h3>
                <a href="#" className="text-green-400 hover:text-white transition-colors">Live Demo →</a>
              </div>
              <ul className="space-y-2 text-sm">
                <li>• Engineered real-time RAG over Kaggle financial dataset for S&P 500 stocks</li>
                <li>• Processed live Yahoo Finance API data with automated multi-source news scraping</li>
                <li>• Leveraged Google Gemini 1.5 Flash for AI-powered sentiment analysis</li>
                <li>• Implemented lazy loading and strategic caching for minimal latency</li>
              </ul>
            </div>

            <div className="border border-green-500 p-4 rounded">
              <h3 className="text-xl font-semibold text-white mb-2">Brain Tumor Classifier</h3>
              <ul className="space-y-2 text-sm">
                <li>• Developed custom CNN in Python achieving 98% accuracy on 1000 MRI scans</li>
                <li>• Leveraged Gemini 1.5 Flash for multimodal MRI inputs</li>
                <li>• Optimized model for inference under 200ms per classification</li>
              </ul>
            </div>
          </div>
        </TerminalSection>

        {/* Skills Section */}
        <TerminalSection command="cat skills.json | jq ." delay={1.7}>
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-white mb-2">Languages:</h4>
              <div className="flex flex-wrap gap-2">
                {['C++', 'C', 'JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'PHP', 'HTML', 'CSS'].map((skill) => (
                  <span key={skill} className="px-3 py-1 border border-green-500 rounded text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-2">Frameworks & Tools:</h4>
              <div className="flex flex-wrap gap-2">
                {['React', 'Bootstrap 5', 'WordPress', 'Storybook', 'NumPy', 'Pandas'].map((skill) => (
                  <span key={skill} className="px-3 py-1 border border-green-500 rounded text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </TerminalSection>

        {/* Contact Section */}
        <TerminalSection command="cat contact.sh" delay={2.0}>
          <div className="space-y-4">
            <p className="text-lg">Ready to connect? Reach out through any of these channels:</p>
            <div className="space-y-2">
              <div className="flex items-center">
                <span className="text-green-400 mr-2">📧</span>
                <a href="mailto:victor@example.com" className="hover:text-white transition-colors">
                  Email
                </a>
              </div>
              <div className="flex items-center">
                <span className="text-green-400 mr-2">💼</span>
                <a href="#" className="hover:text-white transition-colors">
                  LinkedIn
                </a>
              </div>
              <div className="flex items-center">
                <span className="text-green-400 mr-2">💻</span>
                <a href="#" className="hover:text-white transition-colors">
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </TerminalSection>

        {/* Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2.3 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-green-500 text-center"
        >
          <div className="flex items-center justify-center">
            <span className="terminal-prompt mr-2">victor@portfolio:~$</span>
            <TypeWriter 
              text="exit" 
              speed={100}
              delay={2300}
              showCursor={true}
            />
          </div>
          <p className="mt-4 text-sm opacity-60">
            © 2025 Victor Wu. Built with Next.js, React, and lots of ☕
          </p>
        </motion.div>

      </div>
    </div>
    </>
  );
}
