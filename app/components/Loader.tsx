"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const greetings = ["Namaste", "Hola", "Bonjour", "Ciao", "Hello"];

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < greetings.length - 1) {
      const timeout = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 500);
      return () => clearTimeout(timeout);
    } else {
      setTimeout(onComplete, 800);
    }
  }, [index, onComplete]);

  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      animate={{ y: "-100vh", opacity: 0 }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#fdfbf7] text-[#5a4a42] overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.h1
          key={index}
          initial={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(4px)" }}
          transition={{ duration: 0.4 }}
          className="text-5xl md:text-7xl font-serif tracking-wide"
        >
          {index === 0 ? "" : ""}
          {greetings[index]}
        </motion.h1>
      </AnimatePresence>
    </motion.div>
  );
}
