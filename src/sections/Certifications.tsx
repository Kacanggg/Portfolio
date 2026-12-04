import { motion } from "framer-motion";
import { TbCertificate, TbExternalLink, TbCalendar } from "react-icons/tb";

const certifications = [
  {
    title: "Web Development",
    issuer: "Course Provider",
    date: "2026",
    description: "Learning frontend and backend web development fundamentals.",
    credential: "#",
  },
  {
    title: "Cybersecurity Fundamentals",
    issuer: "Course Provider",
    date: "2026",
    description:
      "Learning cybersecurity fundamentals, networking, and system security.",
    credential: "#",
  },
  {
    title: "Programming Fundamentals",
    issuer: "Course Provider",
    date: "2026",
    description:
      "Learning programming logic and fundamental software development.",
    credential: "#",
  },
];

export default function Certifications() {
  return (
    <>
      <section id="certifications" className="bg-[#090D18] px-6 py-24 md:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Achievements
            </p>
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              My{" "}
              <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Certifications
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Courses and certifications that support my continuous learning and
              professional development.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((certificate, index) => (
              <motion.div
                key={certificate.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group rounded-2xl border border-white/10 bg-[#111827] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                  <TbCertificate size={30} />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white transition-colors group-hover:text-blue-400">
                  {certificate.title}
                </h3>
                <p className="mb-4 text-sm text-gray-400">
                  {certificate.issuer}
                </p>
                <p className="mb-6 text-sm leading-7 text-gray-500">
                  {certificate.description}
                </p>
                <div className="flex items-center justify-between border-t border-white/10 pt-5">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <TbCalendar size={17} />
                    {certificate.date}
                  </div>
                  <a
                    href={certificate.credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-blue-400 transition-colors hover:text-cyan-300"
                  >
                    View Certificate
                    <TbExternalLink size={17} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
