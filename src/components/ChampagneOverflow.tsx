import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface ChampagneOverflowProps {
  triggerKey: number;
}

interface FoamBubble {
  x: number;
  y: number;
  vy: number;
  vx: number;
  r: number;
  alpha: number;
  color: string;
}

export const ChampagneOverflow: React.FC<ChampagneOverflowProps> = ({
  triggerKey,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (triggerKey === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = [
      'rgba(253, 230, 138, 0.85)',
      'rgba(200, 157, 84, 0.75)',
      'rgba(247, 244, 239, 0.9)',
      'rgba(217, 119, 6, 0.65)',
    ];

    // Spawn overflowing foam drops along the edges & rising effervescent bubbles
    const particles: FoamBubble[] = [];
    for (let i = 0; i < 70; i++) {
      const onEdge = i < 36;
      const edgeX =
        i % 2 === 0
          ? Math.random() * 44
          : width - Math.random() * 44;
      particles.push({
        x: onEdge ? edgeX : Math.random() * width,
        y: onEdge ? Math.random() * (height * 0.25) : height + Math.random() * 80,
        vy: onEdge ? Math.random() * 3.5 + 1.8 : -(Math.random() * 4.2 + 2.2),
        vx: (Math.random() - 0.5) * 1.4,
        r: onEdge ? Math.random() * 9 + 4 : Math.random() * 6 + 2.5,
        alpha: 0.95,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let rafId = 0;
    const start = performance.now();
    const DURATION = 2400;

    const tick = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, width, height);

      if (elapsed > DURATION) {
        return;
      }

      const fade = Math.max(0, 1 - Math.max(0, elapsed - 1500) / 900);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        ctx.save();
        ctx.globalAlpha = fade * p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(20, 20, 19, 0.2)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [triggerKey]);

  return (
    <AnimatePresence>
      {triggerKey > 0 && (
        <motion.div
          key={triggerKey}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
        >
          {/* Creamy golden foam cascading from top edge */}
          <motion.svg
            viewBox="0 0 430 120"
            preserveAspectRatio="none"
            initial={{ y: -120 }}
            animate={{ y: [-120, 0, -10, -130] }}
            transition={{
              duration: 2.3,
              times: [0, 0.25, 0.65, 1],
              ease: 'easeInOut',
            }}
            className="absolute inset-x-0 top-0 h-28 w-full"
          >
            <path
              d="M0,0 L430,0 L430,54 Q405,98 380,62 Q350,115 320,68 Q285,105 250,58 Q215,118 180,64 Q145,100 110,56 Q70,112 35,62 Q15,92 0,52 Z"
              fill="#FDE68A"
              stroke="#141413"
              strokeWidth="1.5"
            />
            <path
              d="M0,0 L430,0 L430,36 Q390,72 355,44 Q315,80 275,42 Q235,84 195,46 Q150,75 115,38 Q75,78 35,42 Q12,62 0,34 Z"
              fill="#F7F4EF"
              opacity="0.92"
            />
          </motion.svg>

          <canvas ref={canvasRef} className="h-full w-full" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
