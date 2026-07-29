"use client";

import React, { type ElementType } from "react";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/src/lib/utils";

interface TimelineContentProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: ElementType;
  animationNum?: number;
  customVariants?: Variants;
  timelineRef?: React.RefObject<HTMLDivElement | null>;
}

export function TimelineContent({
  children,
  className,
  style,
  as: Component = "div",
  animationNum = 0,
  customVariants,
  timelineRef,
  ...props
}: TimelineContentProps) {
  const MotionComponent = motion.create(Component);

  const defaultVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
      },
    }),
  };

  return (
    <MotionComponent
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      custom={animationNum}
      variants={customVariants || defaultVariants}
      className={cn(className)}
      style={style}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}
