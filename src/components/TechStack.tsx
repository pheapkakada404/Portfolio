'use client'

import { Section } from './ui/Section'
import { motion } from 'framer-motion'
const skills = {
  Frontend: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React.js',
    'Next.js',
    'Vue.js',
    'Tailwind CSS',
    'Bootstrap',
  ],
  Backend: ['Node.js', 'Express', 'Java Spring Boot', 'REST APIs'],
  Database: ['MongoDB', 'MySQL', 'PostgreSQL', 'NoSQL'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma'],
}
export function TechStack() {
  return (
    <Section
      id="skills"
      title="Technical Skills"
      subtitle="Technologies I work with"
      className="bg-slate-900/50"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {Object.entries(skills).map(([category, items], categoryIndex) => (
          <motion.div
            key={category}
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: categoryIndex * 0.1,
            }}
            className="bg-slate-950 p-6 rounded-xl border border-slate-800"
          >
            <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-800 pb-2">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm font-medium text-slate-300 bg-slate-900 rounded-md border border-slate-800 hover:border-blue-500/50 hover:text-blue-400 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
