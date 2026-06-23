"use client";

export default function Indicator() {
  return (
    <div className="fixed top-8 right-8 z-[100] flex items-center gap-2 font-mono text-[10px] uppercase border border-white p-2 bg-black">
      <div className="w-2 h-2 bg-green-500 animate-pulse" />
      System: Active
    </div>
  );
}
