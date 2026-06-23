"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function PageLoader() {
  const loaderRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(loaderRef.current, {
        yPercent: -100,
        duration: 1.2,
        ease: "power4.inOut",
        delay: 0.8,
      });
    }, loaderRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={loaderRef} className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center">
      <div className="font-space text-6xl md:text-9xl font-black uppercase tracking-tighter text-white drop-shadow-[8px_8px_0px_rgba(59,130,246,1)] animate-pulse">
        SYSTEM_INIT
      </div>
    </div>
  );
}
