import { motion } from "framer-motion";
import { TbCode, TbShieldLock, TbBook2, TbRocket } from "react-icons/tb";

const interests = [
  {
    icon: TbCode,
    title: "Web Development",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aut, quas?",
  },
  {
    icon: TbShieldLock,
    title: "Cybersecurity",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Totam, porro.",
  },
  {
    icon: TbBook2,
    title: "Continuous Learning",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis, adipisci?",
  },
  {
    icon: TbRocket,
    title: "Building Projects",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea, dolor.",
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
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure
              incidunt ullam totam perferendis, quibusdam magnam?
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
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Ipsam beatae, totam tempora eveniet maxime sapiente! Ipsam
                  quam totam enim delectus similique voluptas inventore illum
                  incidunt?
                </p>
                <p>
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Fugit optio reiciendis quidem cumque qui id nesciunt, quo non
                  voluptates ex magni molestiae illum, accusamus fugiat?
                </p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Excepturi, autem sed. Laborum ut dolorum similique explicabo
                  odit consectetur quia delectus laudantium. Reiciendis, rem!
                  Quaerat, aspernatur?
                </p>
              </div>
              <div className="mt-8 border-l-2 border-blue-500 pl-5">
                <p className="text-sm italic text-gray-300">
                  "Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Esse, sunt."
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
