"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

/**
 * CTAButton renders a call-to-action link styled with a smooth gradient
 * and includes a right-arrow icon. It triggers a Plausible event on
 * click. Use this component in server pages to encapsulate the onClick
 * handler, as server components cannot attach event handlers directly.
 */
export default function CTAButton({ href, children, className }: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.a
      href={href}
      onClick={() => (window as any).plausible?.("CTA_DemandeDevis")}
      // Base CTA styles: gradient background, rounded corners and shadow.
      className={
        "relative inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-700 px-6 py-3 text-white shadow-md overflow-hidden" +
        (className ?? "")
      }
      // Micro interactions: scale up on hover with a spring effect, dim slightly on tap.
      whileHover={{ scale: 1.08, boxShadow: "0 8px 30px rgba(124,62,255,0.3)" }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </motion.a>
  );
}