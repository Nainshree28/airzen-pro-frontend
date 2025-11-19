"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCartStore } from "@/store/useCartStore";

export default function Navbar() {
  const path = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [ready, setReady] = useState(false);

  const cart = useCartStore((state) => state.cart);
  const count = cart.reduce((acc, item) => acc + item.qty, 0);

  useEffect(() => {
    setReady(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClasses = (route) =>
    `relative transition ${
      path === route
        ? scrolled
          ? "text-black font-semibold"
          : "text-white font-semibold"
        : scrolled
        ? "text-gray-700"
        : "text-gray-200"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6">

        <Link
          href="/"
          className={`text-2xl font-bold tracking-wide ${
            scrolled ? "text-black" : "text-white"
          }`}
        >
          AIRZEN
        </Link>

        <nav className="flex items-center gap-8 text-sm font-medium">

          <Link href="/products" className={linkClasses("/products")}>
            Products
          </Link>

          <Link href="/cart" className={linkClasses("/cart")}>
            <div className="relative">
              Cart
              {ready && count > 0 && (
                <span className="absolute -top-3 -right-4 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                  {count}
                </span>
              )}
            </div>
          </Link>

          <Link href="/checkout" className={linkClasses("/checkout")}>
            Checkout
          </Link>

        </nav>
      </div>
    </header>
  );
}
