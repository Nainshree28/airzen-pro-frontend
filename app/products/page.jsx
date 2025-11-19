"use client";

import products from "@/data/products";
import Link from "next/link";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-black text-white py-16 px-6">
      <h1 className="text-4xl font-bold text-center mb-16">AIRZEN</h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((p) => (
          <Link
            href={`/product/${p.id}`}
            key={p.id}
            className="bg-[#0E0E10] border border-zinc-800 rounded-2xl p-5 hover:scale-[1.02] transition shadow-lg"
          >
            <div className="w-full h-72 bg-black rounded-xl overflow-hidden flex items-center justify-center">
              <img
                src={p.image}
                className="object-contain w-full h-full"
                alt={p.name}
              />
            </div>

            <h3 className="mt-4 text-lg font-semibold">{p.name}</h3>
            <p className="text-blue-400 font-bold mt-1">₹{p.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
