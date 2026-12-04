import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaArrowUp,
  FaHeart,
} from "react-icons/fa6";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/Kacanggg",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/alvantrino-zeva",
    icon: FaLinkedin,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/alvantrinozeva29",
    icon: FaInstagram,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-white/10 bg-[#09090d]">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-12">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <a href="#home" className="inline-flex items-center gap-3">
                <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-4xl font-bold text-transparent">
                  AZ
                </span>
                <span className="text-lg font-semibold text-white">
                  Alvantrino Zeva
                </span>
              </a>
              <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
                Exploring technology, building projects, and continuously
                improving my skills.
              </p>
              <p className="mt-4 text-sm font-medium text-blue-400">
                Build. Learn. Improve.
              </p>
            </div>
            <div>
              <h3 className="mb-5 text-sm font-semibold text-white">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-sm text-gray-400 transition duration-300 hover:text-blue-400"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-5 text-sm font-semibold text-white">
                Let's Connect
              </h3>
              <p className="mb-5 text-sm leading-6 text-gray-400">
                Feel free to connect with me through my social media.
              </p>
              <div className="flex gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-400"
                    >
                      <Icon size={19} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="my-10 border-t border-white/10" />
          <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
            <p className="text-center text-xs text-gray-500">
              © {currentYear} Alvantrino Zeva. All rights reserved.
            </p>
            <p className="flex items-center gap-1 text-xs text-gray-500">
              Made with
              <FaHeart size={13} className="fill-cyan-500 text-cyan-500" />
              using React & TypeScript
            </p>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition hover:border-blue-500 hover:text-blue-400"
            >
              <FaArrowUp size={18} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
