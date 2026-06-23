export default function Act2_3() {
  return (
    <div className="grid grid-cols-2 w-full">
      
      {/* Act 2: The Build */}
      <div className="section-grid border-t-0">
        <div className="cell col-span-4 min-h-[150px] flex items-center">
          <h2 className="text-[clamp(2rem,4vw,5rem)]">The Build</h2>
        </div>
        {[
          { t: "1. Requirements & Discovery", d: "We listen deeply. Sprint 0, research, goals." },
          { t: "2. Design", d: "Beautiful, intuitive, pixel-perfect UI/UX." },
          { t: "3. Review Cycles", d: "You speak, we tweak. Feedback loops." },
          { t: "4. Development", d: "Frontend, backend, full stack. Agile progress." }
        ].map((item, i) => (
          <div key={i} className="cell col-span-4 min-h-[150px] flex flex-col justify-center">
            <h4 className="font-bold text-sm mb-2 whitespace-normal">{item.t}</h4>
            <p className="text-[10px] uppercase opacity-70 whitespace-normal">{item.d}</p>
          </div>
        ))}
      </div>

      {/* Act 3: Evolution */}
      <div className="section-grid border-t-0">
        <div className="cell col-span-4 min-h-[150px] flex items-center">
          <h2 className="text-[clamp(2rem,4vw,5rem)]">Evolution</h2>
        </div>
        {["R&D support for future scaling", "Ongoing enhancements & UX audits", "Dev support and maintenance", "AI integrations on request"].map((item, i) => (
          <div key={i} className="cell col-span-4 min-h-[150px] flex items-center">
            <span className="text-sm font-bold uppercase whitespace-normal">{item}</span>
          </div>
        ))}
      </div>

    </div>
  );
}
