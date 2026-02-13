
import { Section } from './ui/Section'
import { GraduationCap, BookOpen, CheckCircle2 } from 'lucide-react'
export function Education() {
  const curriculum = [
    'Install and configure work environments',
    'Create user interface mockups',
    'Develop static & dynamic user interfaces',
    'Set up relational databases (SQL)',
    'Develop NoSQL data access components',
    'Develop server-side business components',
    'Document deployment of dynamic webs',
  ]
  return (
    <Section id="education" className="bg-slate-900/30">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="md:w-1/3">
            <div className="sticky top-24">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Education
              </h2>
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-white shadow-xl">
                <GraduationCap className="w-12 h-12 mb-4 text-blue-200" />
                <h3 className="text-2xl font-bold mb-2">
                  Web & App Development
                </h3>
                <p className="text-blue-100 font-medium text-lg mb-4">
                  PSE Institute
                </p>
                <div className="flex items-center text-blue-200 text-sm mb-6">
                  <BookOpen size={16} className="mr-2" />
                  <span>2023 - Present</span>
                </div>
                <p className="text-blue-100/90 leading-relaxed">
                  Currently pursuing a comprehensive degree in software
                  development, focusing on full-stack web and mobile
                  technologies.
                </p>
              </div>
            </div>
          </div>

          <div className="md:w-2/3">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <span className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center mr-3 text-blue-500">
                  <BookOpen size={18} />
                </span>
                Key Curriculum & Achievements
              </h3>
              <div className="grid gap-4">
                {curriculum.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start p-3 rounded-lg hover:bg-slate-900 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
