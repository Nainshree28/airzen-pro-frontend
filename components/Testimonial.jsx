export default function Testimonials() {
  const reviews = [
    { name: "Aisha Kapoor", rating: "★★★★★", text: "Super comfortable. Perfect for daily use." },
    { name: "Rohan Mehta", rating: "★★★★★", text: "Grip and design both feel premium." },
    { name: "Mayank Singh", rating: "★★★★★", text: "Lightweight and stylish. Totally worth it." }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-black via-slate-900 to-black text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-14">
          What People Say
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="p-10 rounded-2xl border border-slate-700 bg-slate-900/50 backdrop-blur 
                         shadow-[0_0_25px_rgba(83,163,255,0.15)]
                         hover:shadow-[0_0_40px_rgba(83,163,255,0.35)]
                         hover:border-slate-600 transition-all"
            >
              <img
                src="/avatar.png"
                className="w-16 h-16 rounded-full mx-auto mb-5 border border-slate-600"
              />

              <p className="font-semibold text-lg">{r.name}</p>
              <p className="text-blue-400 text-sm mt-1 tracking-wide">{r.rating}</p>

              <p className="text-slate-300 mt-4 text-sm leading-relaxed">
                {r.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
