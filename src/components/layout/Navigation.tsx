"use client";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b-2 border-white bg-[#000000] p-6 flex justify-between items-center">
      <div className="font-space font-black text-3xl tracking-tighter uppercase text-white drop-shadow-[4px_4px_0px_rgba(59,130,246,1)]">
        Zipsar
      </div>
      <div className="hidden md:flex gap-12 font-mono text-lg font-black uppercase tracking-widest text-white">
        <a href="#prologue" className="hover:text-black hover:bg-white px-2 transition-colors">Vision</a>
        <a href="#act-1" className="hover:text-black hover:bg-white px-2 transition-colors">Process</a>
        <a href="#finale" className="hover:text-black hover:bg-white px-2 transition-colors">Contact</a>
      </div>
    </nav>
  );
}
