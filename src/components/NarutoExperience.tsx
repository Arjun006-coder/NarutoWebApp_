"use client";

import React from "react";
import { motion, useTransform, MotionValue } from "framer-motion";
import { NARUTO_PHASES } from "@/data/narutoData";

interface Props {
    scrollYProgress: MotionValue<number>;
}

export const NarutoExperience = ({ scrollYProgress }: Props) => {
    return (
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
            {NARUTO_PHASES.map((phase, idx) => {
                const opacity = useTransform(
                    scrollYProgress,
                    [phase.range[0], phase.range[0] + 0.05, phase.range[1] - 0.05, phase.range[1]],
                    [0, 1, 1, 0]
                );

                const y = useTransform(
                    scrollYProgress,
                    [phase.range[0], phase.range[1]],
                    [20, 0]
                );

                const isManifesting = phase.id === "manifestation";
                const isSovereign = phase.id === "sovereignty";

                return (
                    <motion.div
                        key={phase.id}
                        style={{ opacity, y }}
                        className={`absolute inset-0 flex flex-col justify-between p-12 ${isManifesting ? 'animate-pulse' : ''} ${isSovereign ? 'text-glitch' : ''}`}
                    >
                        {/* Glitch Overlay for middle phase */}
                        {isManifesting && (
                            <div className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay animate-[glitch_0.3s_infinite]" />
                        )}

                        {/* Pulse Overlay for peak phase */}
                        {isSovereign && (
                            <div className="chakra-pulse" />
                        )}
                        {/* Top Left: Title/ID */}
                        <div className="flex flex-col gap-1">
                            <h2 className="font-orbitron text-4xl font-black tracking-tighter text-white uppercase italic">
                                {phase.title}
                            </h2>
                            <p className="font-rajdhani text-accent-chakra text-sm tracking-[0.3em]">
                                {phase.subtitle}
                            </p>
                        </div>

                        {/* Bottom Right: Diagnostics */}
                        <div className="self-end flex flex-col items-end gap-4 text-right">
                            <div className="flex gap-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ height: [8, 16, 8] }}
                                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                                        className="w-[2px] bg-accent-chakra/50"
                                    />
                                ))}
                            </div>
                            <div className="px-4 py-1 bg-accent-chakra/10 border border-accent-chakra/30 text-accent-chakra font-rajdhani text-[10px] tracking-[0.5em] uppercase animate-pulse">
                                {phase.status}
                            </div>
                            <div className="flex flex-col gap-1 font-rajdhani text-xs tracking-[0.2em] text-white/60">
                                {phase.readout.map((line, i) => (
                                    <span key={i} className="flex gap-4 items-center justify-end">
                                        {line}
                                        <span className="w-1 h-1 bg-white/20 rounded-full" />
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Corner Decorative Rails */}
                        <div className="absolute top-0 left-0 w-24 h-[1px] bg-white/10" />
                        <div className="absolute top-0 left-0 h-24 w-[1px] bg-white/10" />
                        <div className="absolute bottom-0 right-0 w-24 h-[1px] bg-white/10" />
                        <div className="absolute bottom-0 right-0 h-24 w-[1px] bg-white/10" />
                    </motion.div>
                );
            })}

            {/* Persistence Elements (Always visible but reactive) */}
            <div className="absolute bottom-12 left-12 flex flex-col gap-4">
                <div className="w-1 h-32 bg-white/5 relative">
                    <motion.div
                        style={{ height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
                        className="absolute top-0 left-0 w-full bg-accent-chakra shadow-[0_0_10px_#FF4D00]"
                    />
                </div>
                <div className="font-rajdhani text-[10px] text-white/30 tracking-widest vertical-text transform rotate-180 uppercase">
                    Neural Sync: 099.9%
                </div>
            </div>
        </div>
    );
};
