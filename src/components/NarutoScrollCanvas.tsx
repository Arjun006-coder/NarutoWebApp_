"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTransform, MotionValue } from "framer-motion";

interface Props {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export const NarutoScrollCanvas = ({ scrollYProgress, totalFrames, imageFolderPath }: Props) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // Map scroll [0, 1] to frame index [0, totalFrames - 1]
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, totalFrames - 1]);

    useEffect(() => {
        let loadedCount = 0;
        const preloadImages = () => {
            for (let i = 1; i <= totalFrames; i++) {
                const img = new Image();
                img.src = `${imageFolderPath}/${i}.webp`;
                img.onload = () => {
                    loadedCount++;
                    if (loadedCount === totalFrames) {
                        setImagesLoaded(true);
                    }
                };
                imagesRef.current[i - 1] = img;
            }
        };

        preloadImages();
    }, [totalFrames, imageFolderPath]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !imagesLoaded) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const renderFrame = (index: number) => {
            const img = imagesRef.current[Math.floor(index)];
            if (!img) return;

            const scale = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * scale;
            canvas.height = window.innerHeight * scale;
            ctx.scale(scale, scale);

            // Object-fit: contain logic
            const iw = img.width;
            const ih = img.height;
            const cw = window.innerWidth;
            const ch = window.innerHeight;
            const iRatio = iw / ih;
            const cRatio = cw / ch;

            let dw, dh, dx, dy;
            const heroicScale = 1.35; // Multiply size by 1.35 to make it "heroic"
            if (cRatio > iRatio) {
                dh = ch * heroicScale;
                dw = dh * iRatio;
                dx = (cw - dw) / 2;
                dy = (ch - dh) / 2;
            } else {
                dw = cw * heroicScale;
                dh = dw / iRatio;
                dx = (cw - dw) / 2;
                dy = (ch - dh) / 2;
            }

            ctx.clearRect(0, 0, cw, ch);
            ctx.drawImage(img, dx, dy, dw, dh);
        };

        const unsubscribe = frameIndex.on("change", (v) => {
            renderFrame(v);
        });

        // Initial render
        renderFrame(frameIndex.get());

        const handleResize = () => renderFrame(frameIndex.get());
        window.addEventListener("resize", handleResize);

        return () => {
            unsubscribe();
            window.removeEventListener("resize", handleResize);
        };
    }, [imagesLoaded, frameIndex]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full object-contain z-0 pointer-events-none"
            aria-hidden="true"
        />
    );
};
