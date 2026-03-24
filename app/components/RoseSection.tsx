"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function RoseSection({ onInView }: { onInView?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);

  const lyrics = [
    "ऐसे तू लगे कि गुलाब है",
    "और ऐसे तू लगे कि गुलाब है",
    "बाग़ों में दिल के खिल के",
    "इन फ़िज़ाओं में छाए हो, हाए"
  ];

  const wordVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        delay: custom * 0.15,
        ease: "easeOut"
      }
    }),
  };

  return (
    <motion.div 
      ref={containerRef} 
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden py-32 px-4 gap-12"
      onViewportEnter={onInView}
      viewport={{ once: true, margin: "-100px" }}
    >
      {/* Rose Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: -120, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, scale: 1, rotate: -90, filter: "blur(0px)" }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
        className="w-[300px] h-[400px] md:w-[450px] md:h-[600px] relative z-10 flex-shrink-0 rounded-3xl overflow-hidden shadow-2xl"
      >
        <motion.div
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="w-full h-full relative"
        >
          <Image 
            src="/her/IMG-20260314-WA0049.jpg" 
            alt="Her with Rose" 
            fill 
            className="object-cover" 
          />
        </motion.div>
      </motion.div>

      {/* Lyrics */}
      <div className="flex flex-col items-center text-center z-10 gap-6 md:gap-10 mt-8">
        {lyrics.map((line, lineIndex) => {
          const words = line.split(" ");
          return (
            <motion.div
              key={lineIndex}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-wrap justify-center py-2"
            >
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif tracking-wide flex flex-wrap justify-center leading-relaxed md:leading-relaxed">
                {words.map((word, wordIndex) => {
                  const globalWordIndex = (lineIndex * 10) + wordIndex; // approximate unique index for stagger 
                  return (
                    <motion.span
                      key={wordIndex}
                      custom={globalWordIndex}
                      variants={wordVariants}
                      className="mx-2 md:mx-3 inline-block animate-shimmer py-1 px-1"
                      style={{ 
                        backgroundImage: 'linear-gradient(120deg, #d87093 0%, #ffb6c1 20%, #d87093 40%, #d87093 100%)',
                        backgroundSize: '200% auto',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        color: '#d87093' // Fallback
                      }}
                    >
                      {word}
                    </motion.span>
                  );
                })}
              </h2>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
