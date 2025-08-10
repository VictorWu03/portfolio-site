'use client';

// import { motion, useScroll } from 'framer-motion';

// export default function ScrollProgress() {
//   const { scrollYProgress } = useScroll();

//   return (
//     <motion.div
//       className="fixed top-0 left-0 right-0 h-1 bg-green-500 origin-left z-50"
//       style={{ scaleX: scrollYProgress }}
//       initial={{ scaleX: 0 }}
//     />
//   );
// } 

import { motion, MotionValue } from 'framer-motion'; // Import MotionValue

interface ScrollProgressProps {
  scaleX: MotionValue<number>; // Define the type for scaleX
}

export default function ScrollProgress({ scaleX }: ScrollProgressProps) {
  return (
    <motion.div
      className="progress-bar"
      style={{ scaleX }}
    />
  );
}