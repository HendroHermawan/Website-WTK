"use client";

import Image, { type ImageProps } from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { parseImageFrame } from "@/lib/media/image-frame";

interface EditorialImageProps extends Omit<ImageProps, "className"> {
  containerClassName?: string;
  imageClassName?: string;
  delay?: number;
  immediate?: boolean;
}

export function EditorialImage({
  containerClassName = "",
  imageClassName = "",
  delay = 0,
  immediate = false,
  alt,
  ...imageProps
}: EditorialImageProps) {
  const prefersReduced = useReducedMotion();

  const parsed =
    typeof imageProps.src === "string" ? parseImageFrame(imageProps.src) : null;
  const resolvedSrc = parsed ? parsed.src : imageProps.src;
  const mergedStyle = parsed?.hasCustomFrame
    ? { ...imageProps.style, ...parsed.style }
    : imageProps.style;

  const isDynamicUpload =
    typeof resolvedSrc === "string" &&
    (resolvedSrc.startsWith("/api/uploads/") ||
      resolvedSrc.includes(".supabase.co/storage/"));

  if (prefersReduced) {
    return (
      <div className={`relative overflow-hidden bg-surface ${containerClassName}`}>
        <Image
          alt={alt}
          unoptimized={isDynamicUpload}
          className={`object-cover ${imageClassName}`}
          {...imageProps}
          src={resolvedSrc}
          style={mergedStyle}
        />
      </div>
    );
  }

  const revealInitial = {
    clipPath: "inset(6% 0% 0% 0%)",
    opacity: 0.01,
  };
  const revealTarget = {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
  };

  const scaleInitial = { scale: 1.07 };
  const scaleTarget = { scale: 1 };

  return (
    <motion.div
      initial={revealInitial}
      {...(immediate
        ? { animate: revealTarget }
        : {
            whileInView: revealTarget,
            viewport: { once: true, amount: 0.14 },
          })}
      transition={{
        duration: 0.85,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative overflow-hidden bg-surface ${containerClassName}`}
    >
      <motion.div
        initial={scaleInitial}
        {...(immediate
          ? { animate: scaleTarget }
          : {
              whileInView: scaleTarget,
              viewport: { once: true, amount: 0.14 },
            })}
        transition={{
          duration: 1.15,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative h-full w-full will-change-transform"
      >
        <Image
          alt={alt}
          unoptimized={isDynamicUpload}
          className={`object-cover ${imageClassName}`}
          {...imageProps}
          src={resolvedSrc}
          style={mergedStyle}
        />
      </motion.div>
    </motion.div>
  );
}
