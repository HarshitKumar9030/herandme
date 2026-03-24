"use client";

import { motion } from "framer-motion";

export default function FluidBackground() {
  return (
    <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden bg-[#fdfbf7]">
      <motion.div
        animate={{
          x: ["0vw", "10vw", "-10vw", "0vw"],
          y: ["0vh", "-10vh", "10vh", "0vh"],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[10%] w-[50vw] h-[50vw] bg-[#fce4ec] rounded-full mix-blend-multiply filter blur-3xl opacity-80"
      />
      <motion.div
        animate={{
          x: ["0vw", "-15vw", "15vw", "0vw"],
          y: ["0vh", "15vh", "-15vh", "0vh"],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] right-[10%] w-[45vw] h-[45vw] bg-[#e8eaf6] rounded-full mix-blend-multiply filter blur-3xl opacity-80"
      />
      <motion.div
        animate={{
          x: ["0vw", "15vw", "-15vw", "0vw"],
          y: ["0vh", "10vh", "-15vh", "0vh"],
          scale: [1, 1.3, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] left-[20%] w-[60vw] h-[60vw] bg-[#fff0f5] rounded-full mix-blend-multiply filter blur-3xl opacity-80"
      />
    </div>
  );
}
