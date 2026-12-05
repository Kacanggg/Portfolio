import { motion } from "framer-motion";
import { TbArrowDown, TbArrowUpRight, TbDownload } from "react-icons/tb";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import Terminal from "../components/Terminal";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#09090d] px-6 pt-28 pb-20 lg:px-12"
    >
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-cyan-600/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-xs font-medium text-blue-300">
              Available for Opportunities
            </span>
          </div>
          <p className="mb-3 text-lg text-gray-400">Halo, Saya</p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl xl:text-7xl">
            Alvantrino
            <span className="block bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Zeva Zamora
            </span>
          </h1>
          <h2 className="mt-6 text-xl font-semibold text-gray-200 sm:text-2xl">
            Web Developer & Cyber Security
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-8 text-gray-400 sm:text-base">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquam,
            dolor aliquid tempora doloremque, nobis recusandae impedit laborum
            pariatur, tenetur deleniti harum sapiente. Voluptates expedita qui
            facilis mollitia asperiores iure minima!
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/20"
            >
              View Project
              <TbArrowUpRight
                size={18}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
            <a
              href="/cv.pdf"
              download
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-gray-300 transition hover:-translate-y-1 hover:border-blue-500/50 hover:text-white"
            >
              Download CV
              <TbDownload size={18} />
            </a>
          </div>
          <div className="mt-10 flex items-center gap-5">
            <span className="text-xs text-gray-500">FIND ME ON</span>
            <a
              href="https://github.com/Kacanggg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-400 transition hover:text-white"
            >
              <FaGithub size={21} />
            </a>
            <a
              href="https://linkedin.com/in/alvantrino-zeva"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 transition hover:text-[#0A66C2]"
            >
              <FaLinkedin size={21} />
            </a>
            <a
              href="https://instagram.com/alvantrinozeva29"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-gray-400 transition hover:text-cyan-400"
            >
              <FaInstagram size={21} />
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="mt-12">
            <Terminal />
          </div>
          {/* <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111116] shadow-2xl shadow-blue-500/10">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <TbTerminal2 size={14} />
                terminal — bash
              </div>
              <div className="w-10" />
            </div>
            <div className="min-h-[310px] space-y-4 p-6 font-mono text-xs leading-7 sm:text-sm">
              <p className="text-gray-500"># Welcome to my digital workspace</p>
              <p>
                <span className="text-green-400">visitor@portfolio</span>
                <span className="text-gray-500">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-white">$ whoami</span>
              </p>
              <p className="text-gray-300">Alvantrino Zeva</p>
              <p>
                <span className="text-green-400">visitor@portfolio</span>
                <span className="text-gray-500">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-white">$ cat skills.txt</span>
              </p>
              <div className="text-gray-300">
                <p>
                  <span className="text-green-400">[+]</span> Web Development
                </p>
                <p>
                  <span className="text-green-400">[+]</span> JavaScript /
                  TypeScript
                </p>
                <p>
                  <span className="text-green-400">[+]</span> React & Frontend
                </p>
                <p>
                  <span className="text-green-400">[+]</span> Cybersecurity
                </p>
                <p>
                  <span className="text-green-400">[+]</span> Linux Environment
                </p>
              </div>
              <p>
                <span className="text-green-400">visitor@portfolio</span>
                <span className="text-gray-500">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-white">$ echo "Keep Learning"</span>
              </p>
              <p className="text-cyan-400">
                Keep Learning. Keep Building.
                <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-green-400 align-middle" />
              </p>
            </div>
          </div> 
          <div className="absolute -bottom-6 -left-6 hidden rounded-xl border border-white/10 bg-[#17171f] px-5 py-3 shadow-xl sm:block">
            <p className="text-xs text-gray-500">CURRENT FOCUS</p>
            <p className="mt-1 text-sm font-semibold text-blue-300">
              Building & Learning
            </p>
          </div> */}
        </motion.div>
      </div>
      <a
        href="#about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gray-500 transition hover:text-blue-400 md:flex"
      >
        <span className="text-[10px] tracking-[0.3em]">SCROLL DOWN</span>
        <TbArrowDown size={17} className="animate-bounce" />
      </a>
    </section>
  );
}
