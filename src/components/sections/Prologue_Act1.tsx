"use client";
import { grid } from "@/lib/grid";

export default function PrologueAct1() {
  return (
    <>
      {/* PROLOGUE - Requirements: Vision/Mission Statements */}
      <section className="relative h-screen w-full">
        <h1 style={grid(0, 2, 24, 6)} className="text-[20vw] font-black uppercase">ZIPSAR</h1>
        <div style={grid(2, 10, 20, 2)} className="uppercase tracking-widest text-sm">Ideas Beyond Dreams</div>
        
        <div style={grid(2, 14, 10, 8)} className="nvg8-panel p-8">
          <h3 className="text-xs mb-4">VISION</h3>
          <p className="text-sm">We're here to build more than software. We aim to elevate lifestyles, create joyful work cultures, and shape a world where creativity and technology dance in harmony.</p>
        </div>
        
        <div style={grid(12, 14, 10, 8)} className="nvg8-panel p-8">
          <h3 className="text-xs mb-4">MISSION</h3>
          <p className="text-sm">We stand beside every nursing dream, delivering time, quality, and soul into everything we build.</p>
        </div>
      </section>

      {/* ACT 1 - Requirements: Oracle Dialogue */}
      <section className="relative h-screen w-full">
        <h2 style={grid(2, 2, 20, 4)} className="text-[8vw] font-black uppercase">You've Got an Idea. We've Got You.</h2>
        <div style={grid(2, 8, 20, 10)} className="nvg8-panel p-12 flex flex-col justify-center gap-8">
          <p className="text-2xl italic font-mono">Client: "I have an idea but no team."</p>
          <p className="text-2xl text-blue-500 font-bold uppercase">Zipsar: "We're your team now. Let's design your dream."</p>
          <p className="text-xs uppercase mt-8 border-t border-white pt-4">Encouraging startups, SMEs, and devs. Take one service or a whole roadmap.</p>
        </div>
      </section>
    </>
  );
}
