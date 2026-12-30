
import { motion } from "framer-motion";
import { useMemo } from "react";

export default function Fireworks() {
  const bursts = useMemo(
    () => [
      { x: "15%", y: "25%", delay: 0 },
      { x: "80%", y: "20%", delay: 1.2 },
      { x: "65%", y: "55%", delay: 2.4 },
      { x: "30%", y: "65%", delay: 3.5 },
      { x: "90%", y: "75%", delay: 1.8 },
      { x: "48%", y: "15%", delay: 4.2 },
    ],
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bursts.map((burst, index) => (
        <div
          key={index}
          className="absolute"
          style={{ left: burst.x, top: burst.y }}
        >
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i * 360) / 18;
            const distance = 45 + (i % 3) * 18;

            const x =
              Math.cos((angle * Math.PI) / 180) * distance;
            const y =
              Math.sin((angle * Math.PI) / 180) * distance;

            return (
              <motion.span
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full bg-[#e9c77e]"
                style={{
                  boxShadow: "0 0 10px #e9c77e",
                }}
                initial={{
                  x: 0,
                  y: 0,
                  opacity: 0,
                  scale: 0,
                }}
                animate={{
                  x: [0, x],
                  y: [0, y],
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0.2],
                }}
                transition={{
                  duration: 1.8,
                  delay: burst.delay,
                  repeat: Infinity,
                  repeatDelay: 3.5,
                  ease: "easeOut",
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
