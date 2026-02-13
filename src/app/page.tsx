"use strict";
"use client";

import Navbar from "./components/Navbar";
import ScrollSequence from "./components/ScrollSequence";
import TextOverlay from "./components/TextOverlay";


export default function Home() {
  return (
    <main className="bg-casio-bg min-h-screen text-white">
      <Navbar />

      {/* 
        The ScrollSequence Container is very tall (500vh).
        The TextOverlay lives inside it (or on top/parallel) and maps to the same scroll height. 
        Actually, TextOverlay logic uses global window scroll. 
        ScrollSequence logic uses global window scroll (or rect).
        So they just need to be siblings or nested.
        Let's nest TextOverlay absolute over ScrollSequence.
      */}

      <div className="relative">
        <ScrollSequence />
        {/* TextOverlay is absolute positioned inside ScrollSequence? 
             No, ScrollSequence has a sticky child. 
             If we put TextOverlay inside the sticky child, it will just sit there.
             But TextOverlay's FadeInSection uses `fixed` positioning to center content on screen.
             So where we place `<TextOverlay />` in the DOM matters less for visual position, 
             but it needs to be present.
         */}

        <TextOverlay />

        {/* Watermark Cover / Tech Badge */}
        <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end pointer-events-none">
          <div className="bg-black/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-lg flex items-center gap-3 shadow-2xl">
            <div className="text-right">
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-mono leading-none mb-1">Model Ref.</p>
              <p className="text-xs text-white/90 font-bold tracking-wider font-mono">GA-110-1BER</p>
            </div>
            <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center border border-white/10">
              <span className="text-[10px] font-bold text-casio-red">G</span>
            </div>
          </div>
          {/* Gradient to further obscure if needed */}
          <div className="absolute -bottom-4 -right-4 w-32 h-20 bg-gradient-to-tl from-black via-black/80 to-transparent -z-10 blur-xl"></div>
        </div>
      </div>

    </main>
  );
}
