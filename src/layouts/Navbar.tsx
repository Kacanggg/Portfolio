import { useState } from "react";
import { TbMenu2, TbX, TbArrowUpRight } from "react-icons/tb";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#09090d]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
          <a href="#home" className="flex items-center gap-3">
            <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-3xl font-bold text-transparent">
              AZZ
            </span>
            {/* <span className="text-sm font-semibold text-white sm:text-base">
              Alvantrino Zeva Zamora
            </span> */}
          </a>
          <div className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-gray-400 transition hover:text-blue-400"
              >
                {item.name}
              </a>
            ))}
          </div>
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="https://github.com/Kacanggg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-400 transition hover:text-white"
            >
              <FaGithub size={19} />
            </a>
            <a
              href="https://linkedin.com/in/alvantrino-zeva"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 transition hover:text-[#0A66C2]"
            >
              <FaLinkedin size={19} />
            </a>
            <a
              href="https://instagram.com/alvantrinozeva29"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-gray-400 transition hover:text-cyan-400"
            >
              <FaInstagram size={19} />
            </a>
            <a
              href="#contact"
              className="ml-2 flex items-center gap-2 rounded-lg bg-linear-to-r from-blue-500 to-cyan-500 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
            >
              Let's Talk
              <TbArrowUpRight size={16} />
            </a>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-300 transition hover:text-white lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <TbX size={25} /> : <TbMenu2 size={25} />}
          </button>
        </nav>
        {isOpen && (
          <div className="border-t border-white/10 bg-[#09090d] px-6 py-6 lg:hidden">
            <div className="flex flex-col gap-5">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm text-gray-400 transition hover:text-blue-400"
                >
                  {item.name}
                </a>
              ))}
              <div className="flex items-center gap-5 border-t border-white/10 pt-5">
                <a href="https://github.com/yourusername" aria-label="GitHub">
                  <FaGithub
                    size={20}
                    className="text-gray-400 hover:text-white"
                  />
                </a>
                <a
                  href="https://linkedin.com/in/yourusername"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin
                    size={20}
                    className="text-gray-400 hover:text-[#0A66C2]"
                  />
                </a>
                <a
                  href="https://instagram.com/yourusername"
                  aria-label="Instagram"
                >
                  <FaInstagram
                    size={20}
                    className="text-gray-400 hover:text-cyan-400"
                  />
                </a>
              </div>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-blue-500 to-cyan-500 px-4 py-3 text-sm font-medium text-white"
              >
                Let's Talk
                <TbArrowUpRight size={16} />
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
