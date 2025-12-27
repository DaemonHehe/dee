import { ArrowUpRight, Github, Smartphone } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "Golf Booking Page",
    desc: "A modern, branded mobile-first golf booking interface with GPS map view and player profiles.",
    tags: ["Flutter", "Dart", "UI/UX", "Mobile"],
    link: "#",
  },
  {
    title: "RSU Executive App",
    desc: "Cross-platform app for executives featuring auth, employee profiles, and live weather data.",
    tags: ["Flutter", "API", "Mobile", "Auth"],
    link: "#",
  },
  {
    title: "RSU Enrollment System",
    desc: "Java OOP console system with credit validation and schedule visualization.",
    tags: ["Java", "OOP", "UML", "CLI"],
    link: "#",
  },
  {
    title: "Game Prototypes",
    desc: "A collection of game design projects including Mage-slayer and CuteCube.",
    tags: ["Game Design", "Unity", "Prototyping"],
    link: "https://youtube.com",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-neutral-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-2">
            Selected Projects <span className="w-12 h-px bg-neutral-800 ml-4 hidden md:block"></span>
          </h2>
          <Link
            href="/projects"
            className="text-sm font-medium text-teal-400 hover:text-white flex items-center gap-1 transition-colors self-start sm:self-auto"
          >
            View All Projects <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div key={i} className="glass-card p-6 rounded-3xl group flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-neutral-800 rounded-md text-xs font-medium text-neutral-300 border border-neutral-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={project.link}
                  className="p-2 rounded-full bg-neutral-800 text-white hover:bg-teal-400 hover:text-black transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-teal-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-neutral-400 leading-relaxed mb-6 flex-1">{project.desc}</p>

              <div className="pt-4 border-t border-neutral-800 flex items-center gap-4 text-sm text-neutral-500">
                {project.tags.includes("Mobile") ? <Smartphone className="w-4 h-4" /> : <Github className="w-4 h-4" />}
                <span>View Details</span>
              </div>
            </div>
          ))}

          {/* Research Highlight */}
          <div className="md:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-900/20 to-blue-900/20 border border-neutral-800 p-8 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-teal-500/30 transition-all">
            <div className="space-y-2 z-10">
              <div className="text-xs font-mono text-teal-400 uppercase tracking-wider">Research Highlight</div>
              <h3 className="text-2xl font-bold text-white">IoT-Based Agent Modeling</h3>
              <p className="text-neutral-400 max-w-xl">
                Undergraduate research exploring multi-sensor integration and machine learning for real-time workplace
                situational awareness.
              </p>
            </div>
            <div className="z-10">
              <button className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-teal-400 transition-colors">
                Read Paper
              </button>
            </div>

            {/* Abstract Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[200%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  )
}
