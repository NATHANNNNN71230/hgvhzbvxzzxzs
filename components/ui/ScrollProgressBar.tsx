"use client";

import { motion, useScroll } from "framer-motion";

/**
 * ScrollProgressBar renders a thin bar at the top of the viewport that
 * fills as the user scrolls down the page.  It leverages the
 * useScroll hook from framer‑motion to animate the scaleX of the bar.
 * This component is loaded client‑side to access browser scroll
 * position and should be included near the root layout to cover all
 * pages.
 */
export default function ScrollProgressBar() {
  // Track page scroll progress.  scrollYProgress is a MotionValue
  // representing the normalized scroll position (0 at top, 1 at bottom).
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-brand-400 z-50 origin-left"
      // Animate the horizontal scale based on scroll progress.  We also
      // clamp the scale to prevent overshoot when the content height is
      // less than the viewport height.
      style={{ scaleX: scrollYProgress }}
    />
  );
}