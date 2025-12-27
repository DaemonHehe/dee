import Link from "next/link"
import { ArrowLeft, FileText, Mail } from "lucide-react"

export const metadata = {
  title: "Resume | Aung Thu Htet",
  description: "View my CV and professional background.",
}

export default function ResumePage() {
  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-neutral-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>

        <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Decorative background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-[100px] -z-10" />

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 border-b border-neutral-800 pb-8">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-teal-400 text-xs font-mono font-medium">
                <FileText className="w-4 h-4" /> CV
              </div>
              <h1 className="text-4xl font-bold text-white">Aung Thu Htet</h1>
              <p className="text-xl text-neutral-400">Developer | UI/UX & Software</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-teal-400" /> Professional Summary
                </h3>
                <p className="text-neutral-400 leading-relaxed">
                  An ICT student at Rangsit University with a strong passion for UI/UX design and software development.
                  Experienced in user-centered design, AI-driven solutions, and real-world project work. Comfortable
                  with both front-end and back-end technologies and eager to grow in dynamic environments.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-bold text-white mb-4">Education</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-1">
                      <h4 className="font-semibold text-white">
                        Bachelor of Information and Communications Technology
                      </h4>
                      <span className="text-sm text-neutral-500">2023 - Present</span>
                    </div>
                    <div className="text-teal-400 text-sm mb-2">Rangsit University</div>
                    <p className="text-sm text-neutral-400">Focus on UI/UX, Software Development, Data Analytics</p>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <h4 className="font-semibold text-white">Bachelor of Arts, Russian Specialized</h4>
                      <span className="text-sm text-neutral-500">2016 - 2020</span>
                    </div>
                    <div className="text-teal-400 text-sm">University of Foreign Language</div>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-lg font-bold text-white mb-4">Experience</h3>
                <div>
                  <div className="flex justify-between mb-1">
                    <h4 className="font-semibold text-white">Basic Worker to General Manager</h4>
                    <span className="text-sm text-neutral-500">2019 - 2022</span>
                  </div>
                  <div className="text-teal-400 text-sm mb-3">P & Y Palace Company Limited (Citiwide Logistics)</div>
                  <ul className="list-disc list-inside text-sm text-neutral-400 space-y-1">
                    <li>Sorting & organizing warehouse operations</li>
                    <li>Customer service & office administration</li>
                    <li>Route planning & personnel management</li>
                  </ul>
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <section>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-neutral-800 pb-2">
                  Contact
                </h3>
                <ul className="space-y-3 text-sm text-neutral-400">
                  <li className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-teal-400" /> aungthuhtet31@gmail.com
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 text-teal-400 font-bold flex items-center justify-center text-xs border border-teal-400 rounded-full">
                      L
                    </span>{" "}
                    Pathum Thani, Bangkok
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-neutral-800 pb-2">
                  Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Flutter", "Dart", "React", "Next.js", "Tailwind CSS", "Java", "Python", "SQL", "Git", "Figma"].map(
                    (skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-neutral-800 text-neutral-300 text-xs rounded border border-neutral-700"
                      >
                        {skill}
                      </span>
                    ),
                  )}
                </div>
              </section>

              <section>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-neutral-800 pb-2">
                  Languages
                </h3>
                <ul className="space-y-2 text-sm text-neutral-400">
                  <li className="flex justify-between">
                    <span>Burmese</span> <span className="text-white">Native</span>
                  </li>
                  <li className="flex justify-between">
                    <span>English</span> <span className="text-white">Proficient</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Thai</span> <span className="text-white">Basic</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Russian</span> <span className="text-white">Basic</span>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
