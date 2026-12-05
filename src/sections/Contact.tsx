import { motion } from "framer-motion";
import {
  TbMail,
  TbBrandGithub,
  TbBrandLinkedin,
  TbArrowUpRight,
  TbSend,
} from "react-icons/tb";

const contacts = [
  {
    name: "Email",
    value: "alvantrinozeva27@gmail.com",
    href: "mailto:alvantrinozeva27@gmail.com",
    icon: TbMail,
  },
  {
    name: "GitHub",
    value: "github.com/Kacanggg",
    href: "https://github.com/Kacanggg",
    icon: TbBrandGithub,
  },
  {
    name: "LinkedIn",
    value: "linkedin.com/in/alvantrino-zeva",
    href: "https://linkedin.com/in/alvantrino-zeva",
    icon: TbBrandLinkedin,
  },
];

export default function Contact() {
  return (
    <>
      <section id="contact" className="bg-[#090D18] px-6 py-24 md:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Get In Touch
            </p>
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              Let's{" "}
              <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Connect
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus
              deserunt fuga amet. Officiis sapiente eaque mollitia.
            </p>
          </motion.div>
          <div className="grid gap-10 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="mb-5 text-2xl font-bold text-white">
                Let's work together.
              </h3>
              <p className="mb-8 max-w-md leading-8 text-gray-400">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Dolorem alias libero fuga possimus cum earum facilis culpa
                accusantium maiores ratione.
              </p>
              <div className="space-y-4">
                {contacts.map((contact) => {
                  const Icon = contact.icon;
                  return (
                    <a
                      key={contact.name}
                      href={contact.href}
                      target={contact.name === "Email" ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#111827] p-5 transition-all duration-300 hover:border-blue-500/50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="rounded-lg bg-blue-500/10 p-3 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                          <Icon size={23} />
                        </div>
                        <div>
                          <p className="mb-1 text-sm text-gray-500">
                            {contact.name}
                          </p>
                          <p className="text-sm text-white">{contact.value}</p>
                        </div>
                      </div>
                      <TbArrowUpRight
                        size={20}
                        className="text-gray-500 transition-colors group-hover:text-blue-400"
                      />
                    </a>
                  );
                })}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-white/10 bg-[#111827] p-7 md:p-9"
            >
              <div className="mb-7 flex items-center gap-3">
                <div className="rounded-lg bg-blue-500/10 p-3 text-blue-400">
                  <TbSend size={23} />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Send Me a Message
                </h3>
              </div>
              <form
                action="https://formsubmit.co/alvantrinozeva27@gmail.com"
                method="POST"
                className="space-y-5"
              >
                <input
                  type="hidden"
                  name="_subject"
                  value="New Portfolio Message"
                />
                <input type="hidden" name="_captcha" value="true" />
                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-white/10 bg-[#090D18] px-4 py-3 text-white outline-none transition-colors placeholder:text-gray-600 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-white/10 bg-[#090D18] px-4 py-3 text-white outline-none transition-colors placeholder:text-gray-600 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Write your message..."
                    className="w-full resize-none rounded-lg border border-white/10 bg-[#090D18] px-4 py-3 text-white outline-none transition-colors placeholder:text-gray-600 focus:border-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-blue-600 to-cyan-500 px-6 py-3 font-semibold text-white transition-all duration-300 hover:brightness-110"
                >
                  Send Message
                  <TbArrowUpRight size={19} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
