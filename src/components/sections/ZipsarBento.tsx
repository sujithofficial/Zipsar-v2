"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ZipsarBento() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Keep any triggers we had, for example evolution-container orbit-card
      gsap.to(".orbit-card", {
        scrollTrigger: { trigger: "#evolution-container", start: "top 70%" },
        x: 0, opacity: 1, stagger: 0.15, ease: "back.out(1.5)", duration: 0.6
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="act-2-3" className="relative bg-transparent text-white pt-16 pb-32">
      <div className="grid grid-cols-12 min-h-[80vh] border-t-2 border-white mx-8 mt-16 relative">
        {/* Box 1: Large Left Panel */}
        <div className="col-span-12 md:col-span-8 border-b-2 md:border-b-0 md:border-r-2 border-white p-12 flex flex-col justify-between bg-[#000000]">
          <h3 className="text-[4rem] md:text-[6rem] font-black uppercase leading-none">01. REQUIREMENT</h3>
          <p className="max-w-md uppercase tracking-widest text-sm border-t-2 border-white pt-4 mt-12 md:mt-0 font-bold">
            Deep discovery phase. We strip the idea to its core.
          </p>
        </div>

        {/* Box 2: Overlapping Right Panel */}
        <div className="col-span-12 md:col-span-4 p-12 bg-white text-black flex flex-col justify-between relative -mt-8 md:mt-16 md:-ml-8 z-10 shadow-[-8px_8px_0px_rgba(59,130,246,1)] border-2 border-black">
          <h3 className="text-4xl font-black uppercase mb-8">Phase: Build</h3>
          {/* Your 3D Core Matrix will "float" here, appearing to sit on top of this white panel */}
          <div className="w-full h-32 border-2 border-black mb-8" />
          
          <div id="evolution-container" className="flex flex-col mt-auto">
             <div className="orbit-card translate-x-full opacity-0 flex items-center mb-4 font-mono text-sm uppercase font-black tracking-wider">
               <span className="w-4 h-4 border-2 border-black bg-purple-500 mr-4"></span> 
               R&D support
             </div>
             <div className="orbit-card translate-x-full opacity-0 flex items-center font-mono text-sm uppercase font-black tracking-wider">
               <span className="w-4 h-4 border-2 border-black bg-purple-500 mr-4"></span> 
               UX Audits
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
