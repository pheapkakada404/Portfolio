'use client'

import React from 'react'
import { motion } from 'framer-motion'
interface SectionProps {
  id: string
  className?: string
  children: React.ReactNode
  title?: string
  subtitle?: string
}
export function Section({
  id,
  className = '',
  children,
  title,
  subtitle,
}: SectionProps) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="container mx-auto px-4 md:px-6">
        {(title || subtitle) && (
          <motion.div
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
              margin: '-100px',
            }}
            transition={{
              duration: 0.5,
            }}
            className="mb-12 md:mb-16 text-center max-w-3xl mx-auto"
          >
            {title && (
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                {title}
                <span className="block h-1 w-20 bg-blue-600 mx-auto mt-4 rounded-full"></span>
              </h2>
            )}
            {subtitle && <p className="text-slate-400 text-lg">{subtitle}</p>}
          </motion.div>
        )}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: '-50px',
          }}
          transition={{
            duration: 0.5,
            delay: 0.2,
          }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
