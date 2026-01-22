import React from "react";
import { motion } from "framer-motion";

export default function ScrollSection({ id, children, className = "" }) {
  return (
    <motion.section
      id={id}
      className={`scroll-mt-24 ${className}`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}