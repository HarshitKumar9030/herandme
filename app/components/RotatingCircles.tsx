"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function RotatingCircles() {
  const blobShape1 = "40% 60% 70% 30% / 40% 50% 60% 50%";
  const blobShape2 = "60% 40% 30% 70% / 60% 30% 70% 40%";
  const blobShape3 = "30% 70% 50% 50% / 50% 40% 60% 50%";

  const imageCollage = [
    { src: "/me/Snapchat-1566946080.jpg", alt: "Harshit", className: "w-[120px] h-[120px] md:w-[200px] md:h-[200px] top-[8%] left-[5%] md:left-[10%]" },
    { src: "/her/IMG-20260112-WA0020.jpg", alt: "Shriju", className: "w-[140px] h-[140px] md:w-[240px] md:h-[240px] top-[5%] right-[2%] md:right-[8%]" },
    { src: "/me/pfp.png", alt: "Harshit", className: "w-[100px] h-[100px] md:w-[160px] md:h-[160px] bottom-[15%] left-[8%] md:left-[12%]" },
    { src: "/her/IMG-20260314-WA0048.jpg", alt: "Shriju", className: "w-[150px] h-[150px] md:w-[260px] md:h-[260px] bottom-[8%] right-[5%] md:right-[15%]" },
    { src: "/her/IMG-20260112-WA0023.jpg", alt: "Shriju", className: "w-[110px] h-[110px] md:w-[180px] md:h-[180px] top-[45%] left-[-2%] md:left-[5%]" },
    { src: "/her/IMG-20260208-WA0029.jpg", alt: "Shriju", className: "w-[130px] h-[130px] md:w-[220px] md:h-[220px] top-[55%] right-[-5%] md:right-[5%]" },
    { src: "/me/Snapchat-2050214396.jpg", alt: "Harshit", className: "w-[90px] h-[90px] md:w-[140px] md:h-[140px] top-[25%] left-[30%] md:left-[25%] opacity-70" },
    { src: "/me/Snapchat-516029436.jpg", alt: "Harshit", className: "w-[100px] h-[100px] md:w-[150px] md:h-[150px] bottom-[25%] right-[32%] md:right-[28%] opacity-70" },
  ];

  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        className="z-30 text-center space-y-4 mix-blend-multiply bg-white/20 p-8 md:p-12 rounded-[3rem] backdrop-blur-sm pointer-events-none"
      >
        <h1 className="text-6xl md:text-8xl font-serif text-[#d87093] opacity-90 tracking-tight">Harshit & Shriju</h1>
        <p className="text-xl md:text-3xl text-[#c71585] opacity-70 italic font-light">A beautiful journey together</p>
      </motion.div>

      {/* Floating Image Collage */}
      {imageCollage.map((img, index) => {
        const randomDuration = 12 + (index % 5) * 3;
        const randomDelay = (index % 4) * 1.5;
        const yOffset = 15 + (index % 4) * 8;
        const xOffset = 15 + (index % 3) * 10;

        return (
          <motion.div
            key={index}
            animate={{
              y: [0, -yOffset, 0, yOffset, 0],
              x: [0, xOffset, 0, -xOffset, 0],
              borderRadius: index % 2 === 0 
                ? [blobShape1, blobShape2, blobShape3, blobShape1]
                : [blobShape3, blobShape1, blobShape2, blobShape3],
            }}
            transition={{
              duration: randomDuration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: randomDelay,
            }}
            className={`absolute z-10 overflow-hidden bg-white/30 backdrop-blur-md opacity-90 ${img.className}`}
          >
            <Image src={img.src} alt={img.alt} fill className="object-cover pointer-events-none" />
          </motion.div>
        );
      })}
    </div>
  );
}
