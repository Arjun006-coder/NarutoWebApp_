"use client";

import React from "react";
import { motion } from "framer-motion";

export const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-transparent">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-orbitron text-xl font-bold tracking-tighter text-white"
            >
                NARUTO<span className="text-accent-chakra">.MODE</span>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="hidden md:flex gap-10 items-center"
            >
                <a href="#" className="font-rajdhani text-xs tracking-[0.3em] text-white/40 hover:text-white transition-colors">TECHNIQUES</a>
                <a href="#" className="font-rajdhani text-xs tracking-[0.3em] text-white/40 hover:text-white transition-colors">HISTORY</a>
                <a href="#" className="font-rajdhani text-xs tracking-[0.3em] text-white/40 hover:text-white transition-colors">DATA</a>
                <button className="px-8 py-2 bg-white/5 border border-white/10 hover:border-accent-chakra hover:bg-accent-chakra/10 font-rajdhani text-xs tracking-[0.3em] transition-all text-white">
                    COMMUNICATE
                </button>
            </motion.div>
        </nav>
    );
};
