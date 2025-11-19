"use client";

export default function Features() {
  const features = [
    {
      title: "Featherlight Build",
      desc: "Only 220g per shoe — engineered for speed & agility.",
      icon: "⚡",
    },
    {
      title: "MotionGrip™ Sole",
      desc: "Superior traction for all-surface performance.",
      icon: "🦶",
    },
    {
      title: "AirMesh Fabric",
      desc: "Advanced airflow for cool, sweat-free comfort.",
      icon: "🌬️",
    },
    {
      title: "ZenComfort Cushion",
      desc: "Adaptive foam cushioning for all-day support.",
      icon: "🛌",
    },
  ];

  return (
    <section className="py-24 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">Key Features</h2>
        <p className="text-slate-400 max-w-xl mx-auto text-center mt-3">
          Precision engineered for athletes & everyday comfort lovers.
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-14">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-8 rounded-2xl bg-gradient-to-br from-[#101010] to-[#191919] border border-white/10 hover:scale-[1.03] transition shadow-lg"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
