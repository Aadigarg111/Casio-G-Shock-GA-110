"use strict";
import React, { useEffect, useRef, useState } from "react";
import { Loader } from "./Loader";

interface ScrollSequenceProps {
    onProgress?: (progress: number) => void;
}

export default function ScrollSequence({ onProgress }: ScrollSequenceProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);

    const frameCount = 240;

    // Load images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadCounter = 0;

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            const filename = `ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
            img.src = `/sequence/${filename}`;
            img.onload = () => {
                loadCounter++;
                setLoadedCount(loadCounter);
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    // Draw frame based on scroll
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx || images.length === 0) return;

        // High-DPI Canvas Setup
        // Use device pixel ratio for sharp rendering on Retina/4K
        const dpr = window.devicePixelRatio || 1;
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;

        // Set internal resolution matches physical pixels
        canvas.width = screenWidth * dpr;
        canvas.height = screenHeight * dpr;

        // We don't scale context because we want to map physical pixels to image pixels manually
        // for explicit control over cover/contain logic.

        const render = () => {
            if (!containerRef.current) return;

            const rect = containerRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;

            const scrollDist = -rect.top;
            const totalDist = rect.height - viewportHeight;

            // Clamp progress
            let progress = Math.max(0, Math.min(1, scrollDist / totalDist));

            if (onProgress) onProgress(progress);

            const frameIndex = Math.min(
                frameCount - 1,
                Math.floor(progress * frameCount)
            );

            const img = images[frameIndex];

            // Clear and draw
            if (img && img.complete) {
                // "Contain" logic:
                // Calculate scale to fit image within canvas while preserving aspect ratio.
                const scale = Math.min(canvas.width / img.width, canvas.height / img.height);

                // Center the image
                const x = (canvas.width / 2) - (img.width / 2) * scale;
                const y = (canvas.height / 2) - (img.height / 2) * scale;

                ctx.clearRect(0, 0, canvas.width, canvas.height);
                // Draw image scaled
                ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
            }
        };

        const handleScroll = () => {
            requestAnimationFrame(render);
        };

        // Initial render try
        const interval = setInterval(() => {
            // Keep trying to render initial frame until loaded
            if (loadedCount > 0) render();
        }, 100);

        window.addEventListener("scroll", handleScroll);
        window.addEventListener("resize", render);
        render(); // Initial draw

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", render);
            clearInterval(interval);
        };

    }, [images, loadedCount, onProgress]);

    return (
        <div ref={containerRef} className="relative w-full h-[500vh] bg-casio-bg">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden pt-20 pb-0">
                {loadedCount < frameCount && (
                    <Loader progress={Math.round((loadedCount / frameCount) * 100)} />
                )}
                <canvas
                    ref={canvasRef}
                    className="w-full h-full object-contain"
                // No max-w needed now as we size it via JS for full screen
                />
            </div>
        </div>
    );
}
