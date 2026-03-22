"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";

import type { ShowcaseComponentConfig } from "@/lib/site-config";

interface ShowCaseCardProps {
  component: ShowcaseComponentConfig;
}

export function ShowCaseCard({ component }: ShowCaseCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;

    function tryPlay() {
      const node = videoRef.current;
      if (!node) return;
      void node.play().catch(() => {
        /* autoplay policy or unsupported codec */
      });
    }

    tryPlay();
    el.addEventListener("loadeddata", tryPlay);
    return () => el.removeEventListener("loadeddata", tryPlay);
  }, [component.previewUrl]);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  }

  return (
    <li className="[perspective:1200px]">
      <Link href={component.href} className="block">
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="group relative w-full rounded-[2rem] border border-zinc-800/50 bg-zinc-900/40 p-3 shadow-2xl backdrop-blur-sm transition-colors duration-700 hover:border-zinc-500/30"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.5rem] bg-black">
            {/* No CSS filter on the video wrapper — it can prevent .mov from decoding in Safari/WebKit */}
            <div className="absolute inset-0 z-10 h-full w-full">
              <video
                ref={videoRef}
                key={component.href}
                src={component.previewUrl}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="h-full w-full object-cover [clip-path:inset(5px_round_calc(1.5rem-5px))]"
              />
            </div>

            <motion.div
              aria-hidden={!isHovered}
              className="pointer-events-none absolute inset-0 z-[15] bg-black/40 backdrop-blur-xl"
              initial={false}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />

            <motion.div
              aria-hidden={!isHovered}
              className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-center items-center text-center p-6 md:p-8"
              initial={false}
              animate={{
                opacity: isHovered ? 1 : 0,
                y: isHovered ? 0 : 8,
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="space-y-2">
                <h3 className="text-xl font-black tracking-tighter text-white uppercase md:text-xl">
                  {component.title}
                </h3>
                <p className="line-clamp-3 text-xs leading-tight font-medium text-zinc-200">
                  {component.description}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Link>
    </li>
  );
}
