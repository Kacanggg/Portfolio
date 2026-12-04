import { motion } from "framer-motion";
import { TbCode, TbShieldLock, TbBook2, TbRocket } from "react-icons/tb";

const interests = [
  {
    icon: TbCode,
    title: "Web Development",
    description:
      "Building modern, responsive, and user-friendly web applications.",
  },
  {
    icon: TbShieldLock,
    title: "Cybersecurity",
    description:
      "Exploring security concepts, Linux environments, and digital protection.",
  },
  {
    icon: TbBook2,
    title: "Continuous Learning",
    description: "Learning new technologies and improving my technical skills.",
  },
  {
    icon: TbRocket,
    title: "Building Projects",
    description:
      "Turning ideas into practical projects and real-world experiences.",
  },
];

export default function About() {
  return (
    <>
      <section
        id="about"
        className="relative overflow-hidden bg-[#0d0d13] px-6 py-28 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 text-center"
          >
            <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-blue-400">
              GET TO KNOW ME
            </p>
            <h2 className="text-4xl font-bold text-white sm:text-5xl">
              About{" "}
              <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Me
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
              A little introduction about who I am, what I do, and what I'm
              passionate about.
            </p>
          </motion.div>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="mb-4 text-sm font-medium text-blue-400">WHO I AM</p>
              <h3 className="text-2xl font-bold leading-relaxed text-white sm:text-3xl">
                Exploring Technology,
                <span className="text-blue-400"> Creating Possibilities.</span>
              </h3>
              <div className="mt-6 space-y-5 text-sm leading-8 text-gray-400 sm:text-base">
                <p>
                  Hello! I'm Alvantrino Zeva, a technology enthusiast interested
                  in software development and cybersecurity. I enjoy learning
                  how technology works and discovering new ways to solve
                  problems.
                </p>
                <p>
                  Currently, I'm focusing on developing my skills in frontend
                  development, programming, and computer security. I believe
                  that every project is an opportunity to learn something new.
                </p>
                <p>
                  My goal is to continuously grow as a developer, build
                  meaningful projects, and gain experience through practical
                  learning.
                </p>
              </div>
              <div className="mt-8 border-l-2 border-blue-500 pl-5">
                <p className="text-sm italic text-gray-300">
                  "Learn continuously, build consistently, and improve every
                  day."
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {interests.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-blue-500/[0.05]"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                      <Icon size={25} />
                    </div>
                    <h4 className="mb-3 text-base font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="text-sm leading-7 text-gray-400">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
