'use client'

import { Section } from './ui/Section'
import { Button } from './ui/Button'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
export function Contact() {
  return (
    <Section
      id="contact"
      title="Get In Touch"
      subtitle="Let's build something together"
      className="bg-slate-900/50"
    >
      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Contact Info */}
        <div className="space-y-8">
          <h3 className="text-2xl font-bold text-white mb-6">
            Contact Information
          </h3>
          <p className="text-slate-400 mb-8">
            I'm currently looking for new opportunities. Whether you have a
            question or just want to say hi, I'll try my best to get back to
            you!
          </p>

          <div className="space-y-6">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-blue-900/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <Phone className="text-blue-400" size={24} />
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">
                  Telegram / Phone
                </h4>
                <p className="text-slate-400">+855 889868103</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-blue-900/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <Mail className="text-blue-400" size={24} />
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Email</h4>
                <a
                  href="mailto:Pheapkakada404@gmail.com"
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Pheapkakada404@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-blue-900/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <MapPin className="text-blue-400" size={24} />
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Location</h4>
                <p className="text-slate-400">Phnom Penh, Cambodia</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 shadow-xl">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-slate-300"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-slate-300"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="subject"
                className="text-sm font-medium text-slate-300"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white transition-all"
                placeholder="Project Inquiry"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="text-sm font-medium text-slate-300"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white transition-all resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <Button className="w-full">
              Send Message
              <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </Section>
  )
}
