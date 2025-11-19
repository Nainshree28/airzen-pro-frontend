"use client";

import { useParams } from "next/navigation";
import products from "@/data/products";
import { useCartStore } from "@/store/useCartStore";
import Button from "@/components/ui/Button";
import toast from "react-hot-toast";

export default function SingleProductPage() {
  const { id } = useParams();
  const addToCart = useCartStore((s) => s.addToCart);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="p-10 text-center text-2xl">
        Product not found.
      </div>
    );
  }

  return (
    <div className="container mx-auto py-16 px-4 grid md:grid-cols-2 gap-10">

      <img
        src={product.image}
        className="w-full rounded-2xl shadow-xl"
        alt={product.name}
      />

      <div>
        <h1 className="text-4xl font-bold">{product.name}</h1>

        <p className="mt-4 text-slate-600">{product.desc}</p>

        <p className="mt-6 text-3xl font-extrabold">₹{product.price}</p>

        <Button
          onClick={() => {
            addToCart(product);
            toast.success("Added to cart!");
          }}
          className = "mt-8 bg-black text-white px-8 py-4 rounded-xl hover:bg-slate-900 transition"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
