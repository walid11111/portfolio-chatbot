"use client";

import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      // Start animating just before the element enters the viewport so
      // content is already visible (or nearly visible) when the user arrives.
      viewport={{ once: true, margin: "0px 0px 120px 0px" }}
      transition={{ duration: 0.38, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
