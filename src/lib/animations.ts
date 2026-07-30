import type { Variants } from "framer-motion";

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

export const hoverLift = {
  whileHover: { 
    y: -8, 
    transition: { duration: 0.3, ease: "easeInOut" as const } 
  }
};

export const hoverScale = {
  whileHover: { 
    scale: 1.05, 
    transition: { duration: 0.3, ease: "easeInOut" as const } 
  }
};

export const hoverScaleZoom = {
  whileHover: { 
    scale: 1.1, 
    transition: { duration: 0.4, ease: "easeOut" as const } 
  }
};
