import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1800;
    const intervalTime = 20;
    const increment = (100 / duration) * intervalTime;

    const interval = setInterval(() => {
      setProgress((previous) => {
        const next = Math.min(previous + increment, 100);

        if (next >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            setLoading(false);
          }, 300);
        }

        return next;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-200 flex flex-col items-center justify-center bg-[#090D18]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 to-cyan-400 text-3xl font-bold text-white shadow-lg shadow-blue-500/20"
            >
              AZ
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-3 text-xl font-bold text-white"
            >
              Alvantrino Zeva Zamora
            </motion.h1>
            <p className="mb-8 font-mono text-xs text-green-400">
              <span className="mr-2">$</span>
              Initializing portfolio...
            </p>
            <div className="h-1 w-64 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-linear-to-r from-blue-500 to-cyan-400"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 font-mono text-xs text-gray-500">
              {Math.round(progress)}%
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
