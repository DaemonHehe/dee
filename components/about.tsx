import { MapPin, Briefcase, Heart, GraduationCap } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-white flex flex-wrap items-center gap-3">
          About <span className="flex-1 h-px bg-neutral-800 min-w-[120px] hidden sm:block"></span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Bio */}
          <div className="md:col-span-2 glass-card p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl -z-10 group-hover:bg-teal-500/10 transition-colors duration-500" />

            <h3 className="text-xl font-bold text-white mb-4">Hello, I&apos;m Aung Thu Htet.</h3>
            <div className="space-y-4 text-neutral-400 leading-relaxed">
              <p>
                I'm an ICT student at Rangsit University who enjoys turning ideas into intuitive digital experiences. I
                focus on{" "}
                <span className="text-teal-400 font-medium">UI/UX, Flutter, and full-stack web development</span>, and
                I'm also interested in data analytics and AI-driven applications.
              </p>
              <p>
                I value clean interfaces, thoughtful interaction design, and collaborative problem-solving. Whether it's
                building a mobile app or designing a complex system, I aim for efficiency and user delight.
              </p>
            </div>
          </div>

          {/* Quick Facts */}
          <div className="glass-card p-8 rounded-3xl flex flex-col justify-center gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-neutral-800 text-teal-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Location</h4>
                <p className="text-sm text-neutral-400">Pathum Thani, Bangkok</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-neutral-800 text-teal-400">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Role</h4>
                <p className="text-sm text-neutral-400">Developer / ICT Student</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-neutral-800 text-teal-400">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Interests</h4>
                <p className="text-sm text-neutral-400">UI/UX | Flutter | Full-Stack</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-neutral-800 text-teal-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Education</h4>
                <p className="text-sm text-neutral-400">BSc.ICT at Rangsit University</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
