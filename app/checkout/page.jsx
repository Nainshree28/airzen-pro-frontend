"use client";

import { useEffect, useState } from "react";
import { useCartStore, cartStore } from "@/store/useCartStore";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

export default function CheckoutPage() {
  const router = useRouter();

  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postal: "",
  });

  const isFormValid = Object.values(form).every((v) => v.trim() !== "");
  useEffect(() => {
    const current = cartStore.getState().cart; 
    if (current.length === 0) {
      router.replace("/cart");
    }
  }, []);

  const handlePlaceOrder = () => {
    if (!isFormValid) {
      toast.error("Please fill all details");
      return;
    }

    if (cart.length === 0) {
      toast.error("No items in cart!");
      return;
    }

    clearCart();
    toast.success("Order details saved!");

    router.push("/payment");
  };

  return (
    <div className="min-h-screen bg-black text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        <div className="md:col-span-2 bg-zinc-900 p-10 rounded-2xl border border-zinc-800 shadow-xl">
          <h2 className="text-4xl font-bold mb-8">Checkout</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { key: "name", placeholder: "Full Name" },
              { key: "email", placeholder: "Email" },
              { key: "phone", placeholder: "Phone Number" },
              { key: "address", placeholder: "Address" },
              { key: "city", placeholder: "City" },
              { key: "postal", placeholder: "Postal Code" },
            ].map((f) => (
              <input
                key={f.key}
                value={form[f.key]}
                onChange={(e) =>
                  setForm({ ...form, [f.key]: e.target.value })
                }
                className="bg-zinc-800 border border-zinc-700 p-3 rounded-xl text-white placeholder-zinc-500
                           focus:outline-none focus:border-blue-400"
                placeholder={f.placeholder}
              />
            ))}
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={!isFormValid || cart.length === 0}
            className={`mt-10 w-full py-4 rounded-xl text-lg font-semibold transition 
              ${
                !isFormValid || cart.length === 0
                  ? "bg-zinc-700 text-zinc-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-500 text-black"
              }`}
          >
            Continue to Payment
          </button>
        </div>

        <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 shadow-xl h-fit sticky top-24">
          <h3 className="text-2xl font-bold mb-6">Order Summary</h3>

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between pb-3 border-b border-zinc-800"
            >
              <div>
                <p className="font-medium text-zinc-200">{item.name}</p>
                <p className="text-sm text-zinc-500">Qty: {item.qty}</p>
              </div>
              <p className="font-semibold text-blue-400">
                ₹{item.price * item.qty}
              </p>
            </div>
          ))}

          <div className="flex justify-between text-xl font-bold mt-8 text-zinc-100 pt-4 border-t border-zinc-700">
            <span>Total</span>
            <span className="text-blue-400">₹{total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
