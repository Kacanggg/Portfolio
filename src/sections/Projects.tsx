import { motion } from "framer-motion";
import { TbArrowUpRight, TbBrandGithub } from "react-icons/tb";

const projects = [
  {
    title: "Huniart",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing.",
    category: "Frontend Development",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    // github: "https://github.com/Kacanggg/portfolio",
    demo: "https://huniart-studio.vercel.app/",
    number: "01",
    // },
    // {
    //   title: "Top Up",
    //   description:
    //     "An analysis project exploring rice price increases and decreases using statistical methods.",
    //   category: "Data Analysis",
    //   technologies: ["React", "TypeScript", "Tailwind CSS"],
    //   github: "https://github.com/Kacanggg/TopUp",
    //   demo: "https://top-up-kacang-store.vercel.app/",
    //   number: "02",
    // },
    // {
    //   title: "Linux Home Server",
    //   description:
    //     "A personal cloud storage project using Linux, CasaOS, and Syncthing.",
    //   category: "System Administration",
    //   technologies: ["Linux", "CasaOS", "Syncthing"],
    //   github: "https://github.com/Kacanggg/home-server",
    //   demo: "#",
    //   number: "03",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#090D18] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            My Works
          </p>
          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Featured{" "}
            <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="mt-5 max-w-2xl text-gray-400">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nihil,
            optio ullam expedita in assumenda eos!
          </p>
        </motion.div>
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111827] transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50"
            >
              <div className="relative flex h-48 items-center justify-center overflow-hidden bg-linear-to-br from-blue-950 via-[#111827] to-cyan-950">
                <span className="text-7xl font-bold text-white/10 transition-transform duration-500 group-hover:scale-125">
                  {project.number}
                </span>
                <span className="absolute bottom-4 left-5 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                  {project.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-3 text-xl font-bold text-white transition-colors group-hover:text-blue-400">
                  {project.title}
                </h3>
                <p className="mb-6 flex-1 text-sm leading-7 text-gray-400">
                  {project.description}
                </p>
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/5 px-2.5 py-1.5 text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 border-t border-white/10 pt-5">
                  <a
                    // href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-blue-400"
                  >
                    <TbBrandGithub size={19} />
                    Source Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto flex items-center gap-1 text-sm text-blue-400 transition-colors hover:text-cyan-300"
                  >
                    Live Demo
                    <TbArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
