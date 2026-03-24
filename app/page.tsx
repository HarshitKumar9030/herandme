"use client";

import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import RotatingCircles from "./components/RotatingCircles";
import EyesSection from "./components/EyesSection";
import RoseSection from "./components/RoseSection";
import FluidBackground from "./components/FluidBackground";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);
  const [loading, setLoading] = useState(true);

  return (
    <main className="min-h-screen relative overflow-hidden text-[#5a4a42]">
      <FluidBackground />

      <AnimatePresence>
        {!hasEntered && (
          <motion.div 
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fdfbf7]/80 backdrop-blur-xl"
          >
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setHasEntered(true)}
              className="px-10 py-5 bg-white/60 backdrop-blur-md rounded-[2rem] text-3xl md:text-5xl font-serif text-[#d87093] hover:bg-white/80 transition-colors"
            >
              Enter
            </motion.button>
            <p className="mt-6 text-[#c71585] opacity-60 tracking-widest uppercase text-sm md:text-base font-light">
              Tap to begin our journey
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {hasEntered && loading && (
        <Loader onComplete={() => setLoading(false)} />
      )}

      {hasEntered && !loading && (
        <>
          {/* Autoplaying Audio - Started by user interaction and seeking to 1:02 */}
          <iframe 
             width="0" 
             height="0" 
             src="https://www.youtube.com/embed/-BJt4fCAtZE?autoplay=1&loop=1&playlist=-BJt4fCAtZE&start=62" 
             title="YouTube video player"
             frameBorder="0" 
             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
             className="hidden"
          ></iframe>

          <RotatingCircles />
          <EyesSection />
          <RoseSection />
          
          {/* Cute I Love You Outro */}
          <div className="min-h-[100vh] flex flex-col items-center justify-center relative overflow-hidden">
             
             {/* Floating Hearts Animation */}
             {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ y: "100vh", x: Math.random() * 100 - 50 + "vw", opacity: 0, scale: 0 }}
                  animate={{ y: "-100vh", opacity: [0, 1, 0], scale: [0, Math.random() + 0.5, 0] }}
                  transition={{ duration: Math.random() * 5 + 7, repeat: Infinity, delay: Math.random() * 5, ease: "linear" }}
                  className="absolute text-pink-300 pointer-events-none"
                  style={{ fontSize: (Math.random() * 40 + 20) + "px" }}
                >
                  🩷
                </motion.div>
             ))}

             <motion.div
               initial={{ scale: 0.8, opacity: 0 }}
               whileInView={{ scale: 1, opacity: 1 }}
               transition={{ duration: 1, type: "spring", bounce: 0.5 }}
               viewport={{ once: true }}
               className="z-10 bg-white/30 backdrop-blur-2xl p-8 md:p-12 rounded-[3rem] md:rounded-[50px] text-center w-[90%] md:w-auto"
             >
               <h2 className="text-4xl md:text-8xl font-serif text-[#d87093] mb-6">I Love You ❤️</h2>
               <p className="text-lg md:text-3xl text-[#c71585] font-light italic">Forever yours, Harshit</p>
             </motion.div>
          </div>
        </>
      )}
    </main>
  );
}
