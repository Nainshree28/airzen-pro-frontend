"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-black text-white py-24">
      <div
        className="
          max-w-6xl mx-auto px-6 
          flex flex-col-reverse 
          md:grid md:grid-cols-2 
          gap-16 items-center
        "
      >

        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-5xl md:text-6xl font-extrabold leading-tight"
          >
            Step Into
            <span className="block text-[#53A3FF]">Next-Gen Comfort.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-300 mt-6 text-lg max-w-md leading-relaxed"
          >
            AIRZEN PRO brings premium engineering with ultra-lightweight design,
            breathable comfort and all-day performance built for movement.
          </motion.p>

          <div className="mt-10 flex gap-4">
            <a
              href="/products"
              className="bg-[#53A3FF] text-black font-semibold px-8 py-3 rounded-xl text-lg shadow hover:scale-[1.05] transition"
            >
              Shop Now
            </a>

            <a
              href="#features"
              className="border border-white/40 px-8 py-3 rounded-xl text-lg"
            >
              Explore
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img
            src="/sneaker-hero.png"
            alt="Airzen Sneaker"
            className="w-full max-w-sm drop-shadow-[0_30px_70px_rgba(83,163,255,0.45)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
