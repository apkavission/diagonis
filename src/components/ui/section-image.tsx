"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function SectionImage({ src, alt, className = "", priority = false, sizes = "(max-width: 768px) 100vw, 50vw" }: Props) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={`relative isolate overflow-hidden rounded-[28px] ${className}`}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover transition-transform duration-1000 hover:scale-105" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061a28]/45 via-transparent to-transparent" />
    </motion.div>
  );
}