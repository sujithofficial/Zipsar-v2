export default function Finale() {
  const services = [
    { title: "UI/UX Design", desc: "Where beauty meets logic." },
    { title: "Development", desc: "Code that performs." },
    { title: "DevOps", desc: "Automation, scalability, peace of mind." },
    { title: "Maintenance", desc: "We grow as you grow." },
    { title: "AI Integration", desc: "Bring intelligence to your products." },
    { title: "Dev Support", desc: "Need backup? We're your crew." },
    { title: "Tech Advisory", desc: "Years of experience in a Zoom call." }
  ];

  return (
    <div className="section-grid">
      {/* Header */}
      <div className="cell col-span-4 min-h-[300px] flex items-center">
        <h2>Unlocking Dreams You Haven't Dreamt Yet.</h2>
      </div>

      {/* 7 Services */}
      {services.map((s, i) => (
        <div key={i} className="cell col-span-1 flex flex-col justify-center">
          <h4 className="font-bold uppercase text-sm mb-2 whitespace-normal">{s.title}</h4>
          <p className="text-[10px] uppercase opacity-60 whitespace-normal">{s.desc}</p>
        </div>
      ))}
      
      {/* 8th cell: CTA */}
      <div className="cell col-span-1 flex items-center justify-center bg-white text-black hover:bg-gray-200 transition-colors cursor-pointer">
        <span className="font-black uppercase text-sm text-center">Start Your Journey</span>
      </div>
    </div>
  );
}
