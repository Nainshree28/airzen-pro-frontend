"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useCartStore } from "@/store/useCartStore";
import Button from "@/components/ui/Button";

export default function CartPage() {
  const [ready, setReady] = useState(false);

  const cart = useCartStore((state) => state.cart);
  const increaseQty = useCartStore((state) => state.increaseQty);
  const decreaseQty = useCartStore((state) => state.decreaseQty);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div className="py-20 text-center text-lg font-semibold">
        Loading your cart...
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold">Your Cart is Empty</h2>
        <Link href="/products" className="mt-4 inline-block text-blue-600">
          Continue Shopping →
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-16 px-4">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>

      <div className="grid gap-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-4 border rounded-xl"
          >
            <div className="flex items-center gap-4">
              <img src={item.image} className="w-24 rounded-lg" />
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-slate-600">₹{item.price}</p>

                <div className="flex items-center gap-3 mt-2">
                  <Button
                    onClick={() => decreaseQty(item.id)}
                    className="px-3 py-1 bg-slate-800 text-white rounded-lg"
                  >
                    -
                  </Button>

                  <span className="font-semibold text-lg">{item.qty}</span>

                  <Button
                    onClick={() => increaseQty(item.id)}
                    className="px-3 py-1 bg-slate-800 text-white rounded-lg"
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>

            <Button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-600 hover:bg-red-500"
            >
              Remove
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-10 text-right">
        <p className="text-2xl font-bold">Total: ₹{total}</p>

        <Link href="/checkout">
          <Button className="px-8 py-3 text-lg">Proceed to Checkout</Button>
        </Link>
      </div>
    </div>
  );
}
