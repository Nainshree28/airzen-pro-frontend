"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ConfirmationPage() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-zinc-900 border border-zinc-800 p-12 rounded-3xl shadow-xl max-w-xl w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
          className="flex items-center justify-center mb-6"
        >
          <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-4xl">
            ✓
          </div>
        </motion.div>

        <h1 className="text-4xl font-bold mb-4">
          Order Placed Successfully!
        </h1>

        <p className="text-zinc-400 mb-8 text-lg leading-relaxed">
          Thank you for choosing <span className="text-blue-500 font-semibold">AIRZEN PRO</span>.
          Your sneakers are being packed and will be shipped shortly.
        </p>

        <Link href="/">
          <button className="w-full py-4 rounded-xl text-lg font-semibold bg-blue-600 text-black hover:bg-blue-500 transition">
            Back to Home
          </button>
        </Link>
      </motion.div>
    </div>
  );
}
