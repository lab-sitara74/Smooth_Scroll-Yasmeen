"use client";

import React, { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { useWindowSize } from "@studio-freight/hamo";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Props type
interface ParallaxProps {
  className?: string;
  children?: ReactNode;
  speed?: number;
  id?: string;
}

export function Parallax({
  className,
  children,
  speed = 1,
  id = "parallax",
}: ParallaxProps) {
  // Refs
  const trigger = useRef<HTMLDivElement | null>(null); // element that will trigger animation
  const target = useRef<HTMLDivElement | null>(null);  // element that will be animated
  const timeline = useRef<gsap.core.Timeline | null>(null); // GSAP timeline

  // @studio-freight/hamo has no TS types — use 'any' for now
  const { width: windowWidth } = useWindowSize() as { width: number; height: number };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const y = windowWidth * speed * 0.1;

    const setY = gsap.quickSetter(target.current, "y", "px");

    timeline.current = gsap.timeline({
      scrollTrigger: {
        id: id,
        trigger: trigger.current,
        scrub: true,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (e) => {
          setY(e.progress * y);
        },
      },
    });

    return () => {
      timeline.current?.kill();
    };
  }, [id, speed, windowWidth]);

  return (
    <div ref={trigger} className={className}>
      <div ref={target}>{children}</div>
    </div>
  );
}
