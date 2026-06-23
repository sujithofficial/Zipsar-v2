export default function Prologue() {
  return (
    <div className="section-grid">
      {/* HEADER: Full Width */}
      <div className="cell col-span-4 min-h-[400px] flex items-end">
        <h1 className="text-[10vw] font-black uppercase leading-[0.8]">ZIPSAR</h1>
      </div>

      {/* VISION & MISSION: Exactly 2 cells, locked width */}
      <div className="cell col-span-2">
        <h3 className="text-xs uppercase mb-4">Vision</h3>
        <p className="text-sm">We're here to build more than software. We aim to elevate lifestyles and shape a world where creativity and technology dance in harmony.</p>
      </div>
      <div className="cell col-span-2">
        <h3 className="text-xs uppercase mb-4">Mission</h3>
        <p className="text-sm">We stand beside every nursing dream, delivering time, quality, and soul into everything we build.</p>
      </div>
    </div>
  );
}
