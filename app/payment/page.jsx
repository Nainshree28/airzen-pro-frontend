"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PaymentPage() {
  const router = useRouter();

  const [selectedMethod, setSelectedMethod] = useState("card");

  const handlePay = () => {
    setTimeout(() => {
      router.push("/confirmation");
    }, 800);
  };

  const optionClasses = (method) =>
    `p-8 rounded-2xl bg-white/10 backdrop-blur border transition cursor-pointer
     ${selectedMethod === method ? "border-blue-500 shadow-lg" : "border-white/10 hover:border-blue-400/40"}
    `;

  const inputClass =
    "bg-white/10 border border-white/20 p-3 rounded-xl text-white focus:outline-none focus:border-blue-400 placeholder-slate-400";

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#090909] to-[#141414] py-20 px-6 text-white">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-16 text-center tracking-tight">
          Secure Payment
        </h2>

        <div className="grid md:grid-cols-3 gap-12">

          <div className="md:col-span-2 space-y-10">

            <div
              className={optionClasses("card")}
              onClick={() => setSelectedMethod("card")}
            >
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                💳 Card Payment
              </h3>

              {selectedMethod === "card" && (
                <div className="grid gap-4 mt-4 animate-fadeIn">
                  <input className={inputClass} placeholder="Card Number" />
                  <div className="grid grid-cols-2 gap-4">
                    <input className={inputClass} placeholder="Expiry Date" />
                    <input className={inputClass} placeholder="CVV" />
                  </div>
                </div>
              )}
            </div>

            <div
              className={optionClasses("upi")}
              onClick={() => setSelectedMethod("upi")}
            >
              <h3 className="text-2xl font-semibold mb-4">🏦 UPI Payment</h3>

              {selectedMethod === "upi" && (
                <input
                  className={`${inputClass} mt-4 animate-fadeIn`}
                  placeholder="yourname@upi"
                />
              )}
            </div>

            <div
              className={optionClasses("cod")}
              onClick={() => setSelectedMethod("cod")}
            >
              <h3 className="text-2xl font-semibold">🚚 Cash on Delivery</h3>

              {selectedMethod === "cod" && (
                <p className="text-slate-300 text-sm mt-4 animate-fadeIn">
                  You can pay at the time of delivery.
                </p>
              )}
            </div>

          </div>

          <div className="bg-white/10 backdrop-blur border border-white/10 p-10 rounded-2xl h-fit sticky top-32 shadow-xl">
            <h3 className="text-2xl font-bold mb-6">Finalize Payment</h3>

            <button
              onClick={handlePay}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-semibold transition mt-4"
            >
              Complete Payment
            </button>

            <p className="text-xs text-slate-400 mt-4 text-center">
              🔒 Secure 256-bit encrypted checkout
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
