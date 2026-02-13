
import { Section } from './ui/Section'
import { User, Code2, Database, Smartphone } from 'lucide-react'
export function About() {
  return (
    <Section id="about" title="About Me" className="bg-slate-950">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-slate-300 leading-relaxed text-lg">
          <p>
            I am a motivated web and mobile application development student with
            a strong interest in{' '}
            <span className="text-blue-400 font-medium">
              full-stack development
            </span>
            . My journey in technology has been driven by a passion for solving
            problems and creating intuitive user experiences.
          </p>
          <p>
            Currently studying at{' '}
            <span className="text-white font-medium">PSE Institute</span>, I
            have gained hands-on experience with a wide range of technologies
            including Java Spring Boot, Node.js, and React. I am eager to gain
            real-world experience and continuously improve my technical skills.
          </p>
          <p>
            Beyond coding, I have a diverse background including volunteer work
            with children and experience in the construction industry, which has
            taught me the value of hard work, teamwork, and adaptability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: Code2,
              label: 'Frontend Dev',
              desc: 'React, Next.js, Tailwind',
            },
            {
              icon: Database,
              label: 'Backend Dev',
              desc: 'Node.js, Java, SQL',
            },
            {
              icon: Smartphone,
              label: 'Mobile Dev',
              desc: 'Responsive Design',
            },
            {
              icon: User,
              label: 'Soft Skills',
              desc: 'Teamwork, Problem Solving',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="p-6 bg-slate-900 rounded-xl border border-slate-800 hover:border-blue-500/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-blue-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                <item.icon
                  className="text-blue-400 group-hover:text-white transition-colors"
                  size={24}
                />
              </div>
              <h3 className="text-white font-semibold mb-1">{item.label}</h3>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
