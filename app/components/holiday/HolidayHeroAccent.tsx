"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mrs_Saint_Delafield } from "next/font/google";
import "./holiday.css";
import { SantaSleigh, VelvetBow } from "./HolidayArt";
import { holidayCopy } from "./holidayConfig";

const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", display: "swap" });

/** Santa-in-a-sleigh + handwritten note, set in the hero text column above the eyebrow line. */
export default function HolidayHeroAccent() {
  const reduce = useReducedMotion();
  return (
    <div className="hol-hero" aria-hidden>
      {/* Spring glide-in along a gentle arc, then a slow, tiny float. */}
      <motion.div
        className="hol-hero__art"
        initial={reduce ? false : { x: -90, y: 18, rotate: -7, opacity: 0 }}
        animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 38, damping: 10, mass: 1.2, delay: 0.3 }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -4, 0], rotate: [0, 0.8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2.8 }}
        >
          <SantaSleigh className="hol-hero__svg" />
        </motion.div>
      </motion.div>
      <span className={`hol-hero__script ${script.className}`}>{holidayCopy.script}</span>
    </div>
  );
}

/** Bow perched on the top edge of the intro card. Place inside a `relative` card. */
export function HolidayCardBow() {
  return (
    <div className="hol-card-bow" aria-hidden>
      <VelvetBow bright className="hol-card-bow__art" />
    </div>
  );
}
