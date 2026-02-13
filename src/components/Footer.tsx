'use client'

import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">Pheap Kakada</h2>
            <p className="text-slate-500">Web & Mobile Application Developer</p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com"
              className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-900 rounded-full"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com"
              className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-900 rounded-full"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:Pheapkakada404@gmail.com"
              className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-900 rounded-full"
            >
              <Mail size={20} />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-3 bg-slate-900 text-slate-400 hover:text-white hover:bg-blue-600 rounded-lg transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-900 text-center text-slate-600 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Pheap Kakada. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
