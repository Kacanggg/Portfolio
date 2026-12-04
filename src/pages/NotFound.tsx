import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { TbArrowLeft, TbAlertTriangle, TbHome } from "react-icons/tb";
import SEO from "../components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO
        title="404 - Page Not Found | Alvantrino Zeva"
        description="The page you are looking for could not be found."
      />
      <section className="flex min-h-screen items-center justify-center bg-[#090D18] px-6">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400"
          >
            <TbAlertTriangle size={32} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-8xl font-black tracking-tighter md:text-9xl"
          >
            <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              404
            </span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h2 className="mt-6 text-2xl font-bold text-white md:text-3xl">
              Page Not Found
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-7 text-gray-400">
              Sorry, the page you are looking for doesn't exist or has been
              moved to another location.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-9 flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/"
              className="flex items-center gap-2 rounded-lg bg-linear-to-r from-blue-600 to-cyan-500 px-6 py-3 font-semibold text-white transition-all hover:brightness-110"
            >
              <TbHome size={19} />
              Back to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-6 py-3 font-semibold text-gray-300 transition-all hover:border-blue-500/50 hover:text-blue-400"
            >
              <TbArrowLeft size={19} />
              Go Back
            </button>
          </motion.div>
          <p className="mt-12 font-mono text-xs text-gray-600">
            ERROR_CODE: 404_PAGE_NOT_FOUND
          </p>
        </div>
      </section>
    </>
  );
}
