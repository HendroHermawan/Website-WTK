import type { CSSProperties } from "react";

export interface ImageFrameConfig {
  x: number; // 0..100 (object-position X%)
  y: number; // 0..100 (object-position Y%)
  zoom: number; // 1.0..2.5 (scale factor)
}

export const DEFAULT_IMAGE_FRAME: ImageFrameConfig = {
  x: 50,
  y: 50,
  zoom: 1,
};

const FRAME_HASH_REGEX = /#wtk-frame=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function stripImageFrame(rawUrl: string): string {
  if (!rawUrl) return rawUrl;
  return rawUrl.replace(FRAME_HASH_REGEX, "");
}

export function parseImageFrame(rawUrl: string | undefined | null): {
  src: string;
  frame: ImageFrameConfig;
  hasCustomFrame: boolean;
  style: CSSProperties;
} {
  const safe = (rawUrl || "").trim();
  const match = safe.match(FRAME_HASH_REGEX);
  if (!match) {
    return {
      src: safe,
      frame: { ...DEFAULT_IMAGE_FRAME },
      hasCustomFrame: false,
      style: {},
    };
  }

  const x = clamp(Math.round(Number(match[1])), 0, 100);
  const y = clamp(Math.round(Number(match[2])), 0, 100);
  const zoom = clamp(Math.round(Number(match[3]) * 100) / 100, 1, 2.5);
  const src = safe.replace(FRAME_HASH_REGEX, "");
  const isDefault = x === 50 && y === 50 && Math.abs(zoom - 1) < 0.01;

  return {
    src,
    frame: { x, y, zoom },
    hasCustomFrame: !isDefault,
    style: isDefault
      ? {}
      : {
          objectPosition: `${x}% ${y}%`,
          transformOrigin: `${x}% ${y}%`,
          transform: zoom > 1.005 ? `scale(${zoom})` : undefined,
        },
  };
}

export function applyImageFrame(
  rawUrl: string,
  frame: ImageFrameConfig
): string {
  const clean = stripImageFrame(rawUrl.trim());
  if (!clean) return clean;
  const x = clamp(Math.round(frame.x), 0, 100);
  const y = clamp(Math.round(frame.y), 0, 100);
  const zoom = clamp(Math.round(frame.zoom * 100) / 100, 1, 2.5);
  if (x === 50 && y === 50 && Math.abs(zoom - 1) < 0.01) {
    return clean;
  }
  return `${clean}#wtk-frame=${x},${y},${zoom.toFixed(2)}`;
}
