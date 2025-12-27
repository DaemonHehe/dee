import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Youtube } from "lucide-react"

export const metadata = {
  title: "Projects | Aung Thu Htet",
  description: "Showcase of my development work in Flutter, Web, and Game Design.",
}

const allProjects = [
  {
    title: "Golf Booking Page",
    category: "Mobile App",
    desc: "A modern and visually customized tee-time booking interface for a golf club.",
    details: [
      "GPS map view integration for course navigation",
      "Image picker for player profiles",
      "International phone input handling",
      "Branded mobile-first UI with Flutter",
    ],
    tags: ["Flutter", "Dart", "UI/UX", "Google Maps API"],
    link: "#",
    youtube: null,
  },
  {
    title: "RSU Executive Management App",
    category: "Cross-Platform App",
    desc: "Cross-platform Flutter app for university executives to manage operations.",
    details: [
      "User authentication with role-based access",
      "Dynamic employee profiles",
      "Live weather and air quality data via OpenWeatherMap",
      "Custom navigation drawer theming",
    ],
    tags: ["Flutter", "Dart", "API", "Auth"],
    link: "#",
    youtube: null,
  },
  {
    title: "RSU Enrollment System",
    category: "Console Application",
    desc: "Console-based enrollment system designed using clear OOP structure.",
    details: [
      "Credit limit validation logic",
      "Semester rules enforcement",
      "Schedule visualization in CLI",
      "UML class diagrams for architecture",
    ],
    tags: ["Java", "OOP", "UML", "CLI"],
    link: "#",
    youtube: null,
  },
  {
    title: "Game Design Prototypes",
    category: "Game Development",
    desc: "A collection of game prototypes exploring different mechanics and genres.",
    details: ["Mage-slayer: Action RPG prototype", "E2-Escape: Puzzle platformer", "CuteCube: Casual mobile game"],
    tags: ["Game Design", "Unity", "C#", "Prototyping"],
    link: "https://youtube.com",
    youtube: true,
  },
  {
    title: "IoT-Based Agent Modeling",
    category: "Research",
    desc: "Undergraduate research on workplace situational awareness.",
    details: [
      "Multi-sensor integration (temperature, motion, noise)",
      "Machine learning models for activity recognition",
      "Real-time data visualization dashboard",
    ],
    tags: ["IoT", "Python", "Data Analytics", "Research"],
    link: "#",
    youtube: null,
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-neutral-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">All Projects</h1>
          <p className="text-neutral-400 max-w-2xl text-lg">
            A deeper dive into my development work, ranging from mobile applications to research and game design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProjects.map((project, i) => (
            <div key={i} className="glass-card rounded-3xl overflow-hidden flex flex-col h-full group">
              <div className="p-8 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-xs font-mono text-teal-400 uppercase tracking-wider bg-teal-950/30 border border-teal-900 px-2 py-1 rounded">
                    {project.category}
                  </span>
                  <div className="flex gap-2">
                    {project.youtube && (
                      <Link
                        href={project.link}
                        className="p-2 rounded-full bg-neutral-800 text-white hover:bg-red-600 transition-colors"
                      >
                        <Youtube className="w-4 h-4" />
                      </Link>
                    )}
                    <Link
                      href={project.link}
                      className="p-2 rounded-full bg-neutral-800 text-white hover:bg-teal-400 hover:text-black transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-neutral-400 text-sm mb-6 leading-relaxed">{project.desc}</p>

                <div className="space-y-2 mb-8 flex-1">
                  {project.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-neutral-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-neutral-700 mt-1.5 shrink-0" />
                      {detail}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-neutral-800">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-neutral-800 rounded text-[10px] text-neutral-400 border border-neutral-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
