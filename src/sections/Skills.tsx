import { motion } from "framer-motion";
import { TbCode, TbLayout, TbShieldLock, TbDatabase } from "react-icons/tb";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: TbLayout,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Backend Development",
    icon: TbCode,
    skills: ["JavaScript", "PHP", "Go", "Node.js", "Express.js", "Laravel"],
  },
  {
    title: "Cybersecurity",
    icon: TbShieldLock,
    skills: ["Linux", "Networking"],
  },
  {
    title: "Database",
    icon: TbDatabase,
    skills: ["MySQL", "SQL"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-[#090D18] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            My Expertise
          </p>
          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Skills &{" "}
            <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus
            dicta pariatur, laborum iste cupiditate cumque.
          </p>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-2xl border border-white/10 bg-[#111827] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50"
              >
                <div className="mb-6 flex items-center gap-4">
                  <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                    <Icon size={26} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300 transition-colors hover:border-blue-500/40 hover:text-blue-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
