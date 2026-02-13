'use client'

import { Section } from './ui/Section'
import { Github, ExternalLink, Folder } from 'lucide-react'
import { motion } from 'framer-motion'
export function Projects() {
  const projects = [
    {
      title: 'Mother Care Autism Web App',
      description:
        'A comprehensive management system for a special needs school. Features include student tracking, parent communication portal, and administrative dashboards.',
      tags: ['React', 'Node.js', 'MongoDB', 'Express'],
      links: {
        demo: '#',
        github: '#',
      },
      image: 'bg-gradient-to-br from-blue-900 to-slate-900', // Placeholder for image
    },
    {
      title: 'Personal Portfolio',
      description:
        'A modern, responsive portfolio website built with Next.js and Tailwind CSS to showcase my skills and projects. Features dark mode and smooth animations.',
      tags: ['Next.js', 'TypeScript', 'Tailwind', 'Framer Motion'],
      links: {
        demo: '#',
        github: '#',
      },
      image: 'bg-gradient-to-br from-indigo-900 to-slate-900',
    },
    {
      title: 'E-Commerce Platform',
      description:
        'A full-stack shopping platform with product catalog, cart functionality, and user authentication. Demonstrates complex state management and API integration.',
      tags: ['Vue.js', 'Java Spring Boot', 'MySQL'],
      links: {
        demo: '#',
        github: '#',
      },
      image: 'bg-gradient-to-br from-slate-800 to-slate-950',
    },
  ]
  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="Some of my recent work"
      className="bg-slate-950"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{
              y: -5,
            }}
            className="group bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-blue-500/50 transition-all duration-300 shadow-lg hover:shadow-blue-500/10"
          >
            {/* Project Thumbnail Placeholder */}
            <div
              className={`h-48 w-full ${project.image} relative flex items-center justify-center overflow-hidden`}
            >
              <Folder className="text-white/10 w-20 h-20 transform group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
                <a
                  href={project.links.github}
                  className="p-2 bg-white/10 rounded-full text-white hover:bg-blue-600 transition-colors"
                  title="View Code"
                >
                  <Github size={20} />
                </a>
                <a
                  href={project.links.demo}
                  className="p-2 bg-white/10 rounded-full text-white hover:bg-blue-600 transition-colors"
                  title="Live Demo"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-800 text-blue-300 border border-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
