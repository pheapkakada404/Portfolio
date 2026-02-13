
import { Section } from './ui/Section'
import { Briefcase, Heart } from 'lucide-react'
export function Experience() {
  const experiences = [
    {
      title: 'Web App Developer Intern',
      company: 'Mother Care Autism',
      period: '2024 - 2025',
      location: 'Phnom Penh',
      type: 'work',
      description: [
        'Developed a comprehensive data management system for the school.',
        'Built the front-end system for the Mother Care Autism program.',
        'Improved communication and information access for teachers and parents.',
        'Created a user-friendly website supporting children with autism.',
      ],
    },
    {
      title: 'Summer Camp Monitor',
      company: 'PSE Institute',
      period: '2025',
      location: 'Phnom Penh',
      type: 'volunteer',
      description: [
        'Organized and led activities for children aged 13-15.',
        'Managed safety and resolved conflicts effectively.',
        'Mentored children and helped solve their problems.',
        'Ensured a safe and engaging environment for all participants.',
      ],
    },
    {
      title: 'Construction Worker',
      company: 'Self-Employed',
      period: '2020 - 2021',
      location: 'Phnom Penh',
      type: 'work',
      description: [
        'Collaborated with team members to complete construction tasks.',
        'Organized the construction site for efficiency and safety.',
        'Demonstrated strong work ethic and physical endurance.',
        'Gained valuable experience in teamwork and communication.',
      ],
    },
  ]
  return (
    <Section id="experience" title="Experience" className="bg-slate-950">
      <div className="max-w-4xl mx-auto space-y-8">
        {experiences.map((exp, index) => (
          <div key={index} className="relative pl-8 md:pl-0">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2"></div>

            <div
              className={`md:flex items-center justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Icon */}
              <div className="absolute left-0 md:left-1/2 w-8 h-8 bg-slate-900 border-2 border-blue-500 rounded-full flex items-center justify-center -translate-x-[11px] md:-translate-x-1/2 z-10">
                {exp.type === 'work' ? (
                  <Briefcase size={14} className="text-blue-400" />
                ) : (
                  <Heart size={14} className="text-pink-400" />
                )}
              </div>

              {/* Content Card */}
              <div className="md:w-[45%] mb-8 md:mb-0">
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-colors">
                  <div className="flex flex-wrap items-center justify-between mb-2 gap-2">
                    <h3 className="text-xl font-bold text-white">
                      {exp.title}
                    </h3>
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-blue-400 font-medium mb-4">
                    {exp.company} • {exp.location}
                  </p>
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="text-slate-400 text-sm flex items-start"
                      >
                        <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-slate-600 rounded-full flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Empty space for the other side */}
              <div className="md:w-[45%]"></div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
