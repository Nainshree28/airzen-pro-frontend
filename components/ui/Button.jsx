"use client";

import { motion } from "framer-motion";

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "px-6 py-3 rounded-xl font-semibold transition-all duration-200 text-center inline-block";

  const styles = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-500",
    dark:
      "bg-black text-white hover:bg-zinc-900",
    light:
      "bg-white text-black border border-slate-300 hover:bg-slate-100",
    outline:
      "border border-white text-white hover:bg-white hover:text-black",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      className={`${base} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
