"use client";

import React, { useRef } from "react";
import { useScroll, motion, useSpring } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { NarutoScrollCanvas } from "@/components/NarutoScrollCanvas";
import { NarutoExperience } from "@/components/NarutoExperience";
import { TRANSFORMATION_COPY } from "@/data/narutoData";

export default function Page() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: rawScrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Apply smoothing to the scroll progress
  const scrollYProgress = useSpring(rawScrollYProgress, {
    stiffness: 40,
    damping: 20,
    restDelta: 0.001
  });

  return (
    <main className="bg-[#050505] selection:bg-accent-chakra selection:text-white">
      <Navbar />
      <div className="cinematic-grain" aria-hidden="true" />

      {/* Scroll Sequence Container */}
      <section ref={containerRef} className="h-[600vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <NarutoScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={82}
            imageFolderPath="/images/naruto-sequence"
          />
          <NarutoExperience scrollYProgress={scrollYProgress} />

          {/* Accessibility: Screen Reader Summary */}
          <div className="sr-only">
            <h2>Naruto Uzumaki Transformation Sequence</h2>
            <p>A scroll-driven cinematic animation showing Naruto Uzumaki's evolution from his base mode to the powerful Kurama Mode. The sequence features high-fidelity frame interpolation and HUD-style status updates throughout the journey.</p>
          </div>

          {/* Subtle Ambient Vignette */}
          <div className="absolute inset-0 pointer-events-none bg-radial-[circle_at_50%_50%] from-transparent via-[#050505]/20 to-[#050505]/90" />
        </div>
      </section>

      {/* Lore & Technical Breakdown Section */}
      <section className="relative z-20 bg-[#050505] px-6 py-32 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-8"
          >
            <div className="font-orbitron text-xs text-accent-chakra tracking-[0.5em] uppercase">The Seal Architecture</div>
            <h3 className="font-orbitron text-4xl font-bold text-white">EIGHT TRIGRAMS SEALING STYLE</h3>
            <p className="font-rajdhani text-lg text-white/60 leading-relaxed">
              Minato Namikaze designed the seal to allow Naruto to naturally integrate Kurama's chakra over time. As the seal weakens, the Nine-Tails' influence manifests as a high-density chakra shroud, eventually leading to a full Tailed Beast transformation.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-6 bg-white/5 border border-white/10">
                <div className="font-orbitron text-[10px] text-white/40 mb-2">STABILITY</div>
                <div className="font-rajdhani text-2xl text-white">CRITICAL</div>
              </div>
              <div className="p-6 bg-white/5 border border-white/10">
                <div className="font-orbitron text-[10px] text-white/40 mb-2">SYNC RATE</div>
                <div className="font-rajdhani text-2xl text-orange-500">99.8%</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-8 justify-center"
          >
            <div className="font-orbitron text-xs text-accent-chakra tracking-[0.5em] uppercase">Power Manifestation</div>
            <h3 className="font-orbitron text-4xl font-bold text-white">NINE-TAILS JINCHURIKI</h3>
            <ul className="flex flex-col gap-4 font-rajdhani text-white/40 italic">
              <li className="flex justify-between border-b border-white/5 pb-2"><span>BASE MODE</span><span>IDLE CHAKRA</span></li>
              <li className="flex justify-between border-b border-white/5 pb-2 text-orange-400"><span>CHAKRA CLOAK</span><span>LEAKING ENMITY</span></li>
              <li className="flex justify-between border-b border-white/5 pb-2 text-orange-600"><span>KURAMA AVATAR</span><span>FULL SYNCHRONIZATION</span></li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Arrival Section */}
      <section className="relative z-20 bg-[#050505] min-h-screen border-t border-white/5 px-6 py-32 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Decorative Background Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-orbitron text-[20vw] font-black text-white/[0.02] whitespace-nowrap pointer-events-none select-none">
          KURAMA
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl relative z-10"
        >
          <h1 className="font-orbitron text-6xl md:text-9xl font-black tracking-tighter text-white mb-8 italic">
            {TRANSFORMATION_COPY.arrival}
          </h1>
          <p className="font-rajdhani text-xl md:text-2xl text-white/50 tracking-[0.2em] mb-12 max-w-2xl mx-auto">
            Experience the cinematic evolution of the Nine-Tails Jinchuriki through scroll-driven frame interpolation.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <button className="px-10 py-4 bg-accent-chakra text-white font-rajdhani font-bold tracking-[0.3em] hover:bg-orange-600 transition-all shadow-[0_0_50px_#FF4D0066]">
              {TRANSFORMATION_COPY.cta}
            </button>
            <button className="px-10 py-4 border border-white/10 text-white font-rajdhani font-bold tracking-[0.3em] hover:bg-white/5 transition-all">
              DATA ARCHIVE
            </button>
          </div>
        </motion.div>

        <footer className="mt-64 w-full max-w-6xl flex justify-between items-end border-t border-white/5 pt-12 pb-6">
          <div className="text-left">
            <div className="font-orbitron text-lg font-bold text-white mb-2 ml-4">NARUTO<span className="text-accent-chakra">.MODE</span></div>
            <div className="font-rajdhani text-[10px] text-white/30 tracking-[0.5em] uppercase px-4">{TRANSFORMATION_COPY.credits}</div>
          </div>
          <div className="font-rajdhani text-[10px] text-white/30 tracking-[0.5em] uppercase px-4">
            © 2026 / ALL RIGHTS RESERVED
          </div>
        </footer>
      </section>
    </main>
  );
}
