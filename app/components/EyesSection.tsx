"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function EyesSection() {
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const blobShape1 = "40% 60% 70% 30% / 40% 50% 60% 50%";
  const blobShape2 = "60% 40% 30% 70% / 60% 30% 70% 40%";
  const blobShape3 = "30% 70% 50% 50% / 50% 40% 60% 50%";

  const xLeft = useTransform(scrollYProgress, [0.2, 0.7], ["-40vw", "0vw"]);
  const xRight = useTransform(scrollYProgress, [0.2, 0.7], ["40vw", "0vw"]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.5, 0.8], [0, 1, 0.5]);
  const scale = useTransform(scrollYProgress, [0.4, 0.6], [0.9, 1.2]);

  return (
    <div ref={targetRef} className="relative h-[200vh] w-full flex items-center justify-center overflow-hidden">
      <motion.div style={{ opacity }} className="sticky top-0 h-screen w-full flex items-center justify-center gap-6 md:gap-16">
        {/* Left Eye (me) */}
        <motion.div 
          style={{ x: xLeft, scale }} 
          animate={{ borderRadius: [blobShape1, blobShape2, blobShape3, blobShape1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-48 h-48 md:w-80 md:h-80 overflow-hidden mix-blend-multiply opacity-90"
        >
          <Image
            src="/eyes/eye-me.jpeg"
            alt="My Eye"
            fill
            className="object-cover"
          />
        </motion.div>

        <motion.div 
          style={{ scale }}
          className="text-6xl md:text-8xl font-serif text-[#d87093] opacity-60 z-10 mix-blend-multiply flex-shrink-0"
        >
          &hearts;
        </motion.div>

        {/* Right Eye (her) */}
        <motion.div 
          style={{ x: xRight, scale }} 
          animate={{ borderRadius: [blobShape2, blobShape3, blobShape1, blobShape2] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-48 h-48 md:w-80 md:h-80 overflow-hidden mix-blend-multiply opacity-90"
        >
          <Image
            src="/eyes/eye-her.jpg"
            alt="Her Eye"
            fill
            className="object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
