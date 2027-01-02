"use client";

import { useEffect, useRef, useState } from "react";
import { Move, RotateCcw, ZoomIn, ZoomOut, X, Check } from "lucide-react";
import {
  applyImageFrame,
  DEFAULT_IMAGE_FRAME,
  parseImageFrame,
  type ImageFrameConfig,
} from "@/lib/media/image-frame";

interface ImageFocalEditorModalProps {
  open: boolean;
  imageUrl: string;
  title?: string;
  aspectClass?: string;
  onClose: () => void;
  onSave: (nextUrlWithFrame: string) => void;
}

export function ImageFocalEditorModal({
  open,
  imageUrl,
  title = "Atur Zoom & Posisi Foto",
  aspectClass = "aspect-[16/10]",
  onClose,
  onSave,
}: ImageFocalEditorModalProps) {
  const parsed = parseImageFrame(imageUrl);
  const [frame, setFrame] = useState<ImageFrameConfig>(parsed.frame);
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    startX: number;
    startY: number;
  } | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setFrame(parseImageFrame(imageUrl).frame);
    }
  }, [open, imageUrl]);

  if (!open) return null;

  const updateFrame = (partial: Partial<ImageFrameConfig>) => {
    setFrame((prev) => ({
      x: Math.max(0, Math.min(100, Math.round(partial.x ?? prev.x))),
      y: Math.max(0, Math.min(100, Math.round(partial.y ?? prev.y))),
      zoom: Math.max(
        1,
        Math.min(2.5, Math.round((partial.zoom ?? prev.zoom) * 100) / 100)
      ),
    }));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      startX: frame.x,
      startY: frame.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragStartRef.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const dx = e.clientX - dragStartRef.current.clientX;
    const dy = e.clientY - dragStartRef.current.clientY;
    // Dragging image right reveals more of the left side (decreases object-position X%)
    const sensitivity = 110 / Math.max(1, frame.zoom * 0.85);
    const nextX = dragStartRef.current.startX - (dx / Math.max(1, rect.width)) * sensitivity;
    const nextY = dragStartRef.current.startY - (dy / Math.max(1, rect.height)) * sensitivity;
    updateFrame({ x: nextX, y: nextY });
  };

  const handlePointerUp = () => {
    setDragging(false);
    dragStartRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.08 : -0.08;
    updateFrame({ zoom: frame.zoom + delta });
  };

  const isPortrait = aspectClass.includes("4/5");

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="w-full max-w-[680px] overflow-hidden rounded-[24px] border border-white/15 bg-[#141413] text-[#F7F5EF] shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D9FF45]">
              CMS IMAGE FRAMING EDITOR
            </p>
            <h3 className="mt-0.5 text-base font-bold text-white">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup editor foto"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Interactive Stage */}
        <div className="p-5">
          <div className="mb-3 flex items-center justify-between text-xs text-white/70">
            <span className="inline-flex items-center gap-1.5">
              <Move className="h-3.5 w-3.5 text-[#D9FF45]" />
              Seret langsung pada foto untuk menggeser posisi · Scroll mouse untuk zoom
            </span>
            <span className="font-mono text-[11px] text-[#D9FF45]">
              {Math.round(frame.zoom * 100)}% · X:{frame.x}% Y:{frame.y}%
            </span>
          </div>

          <div className="flex justify-center rounded-2xl border border-white/10 bg-[#0A0A09] p-4">
            <div
              ref={stageRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onWheel={handleWheel}
              className={`relative ${aspectClass} ${
                isPortrait ? "w-full max-w-[290px]" : "w-full max-w-[540px]"
              } select-none overflow-hidden rounded-xl border-2 border-[#D9FF45]/75 bg-[#161615] ${
                dragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              style={{ touchAction: "none" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={parsed.src}
                alt={title}
                draggable={false}
                className="pointer-events-none h-full w-full object-cover"
                style={{
                  objectPosition: `${frame.x}% ${frame.y}%`,
                  transformOrigin: `${frame.x}% ${frame.y}%`,
                  transform: `scale(${frame.zoom})`,
                }}
              />
              {/* Subtle Rule-of-Thirds Alignment Guides */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3"
              >
                <div className="border-b border-r border-white/15" />
                <div className="border-b border-r border-white/15" />
                <div className="border-b border-white/15" />
                <div className="border-b border-r border-white/15" />
                <div className="border-b border-r border-white/15" />
                <div className="border-b border-white/15" />
                <div className="border-r border-white/15" />
                <div className="border-r border-white/15" />
                <div />
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-5 space-y-4 rounded-2xl border border-white/10 bg-[#1B1B19] p-4">
            {/* Zoom Row */}
            <div className="flex items-center gap-3">
              <span className="w-16 font-mono text-[11px] uppercase tracking-[0.08em] text-white/70">
                Zoom
              </span>
              <button
                type="button"
                onClick={() => updateFrame({ zoom: frame.zoom - 0.1 })}
                aria-label="Perkecil foto"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white hover:border-[#D9FF45] hover:text-[#D9FF45]"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <input
                type="range"
                min={100}
                max={250}
                step={5}
                value={Math.round(frame.zoom * 100)}
                onChange={(e) =>
                  updateFrame({ zoom: Number(e.target.value) / 100 })
                }
                className="h-1.5 flex-1 cursor-pointer accent-[#D9FF45]"
              />
              <button
                type="button"
                onClick={() => updateFrame({ zoom: frame.zoom + 0.1 })}
                aria-label="Perbesar foto"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white hover:border-[#D9FF45] hover:text-[#D9FF45]"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <span className="w-12 text-right font-mono text-xs font-semibold text-[#D9FF45]">
                {Math.round(frame.zoom * 100)}%
              </span>
            </div>

            {/* Position X & Y Sliders */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-2.5">
                <span className="w-20 font-mono text-[10px] uppercase tracking-[0.08em] text-white/65">
                  Geser Kiri/Kanan
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={frame.x}
                  onChange={(e) => updateFrame({ x: Number(e.target.value) })}
                  className="h-1.5 flex-1 cursor-pointer accent-[#D9FF45]"
                />
                <span className="w-9 text-right font-mono text-[11px] text-white/80">
                  {frame.x}%
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-20 font-mono text-[10px] uppercase tracking-[0.08em] text-white/65">
                  Geser Atas/Bawah
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={frame.y}
                  onChange={(e) => updateFrame({ y: Number(e.target.value) })}
                  className="h-1.5 flex-1 cursor-pointer accent-[#D9FF45]"
                />
                <span className="w-9 text-right font-mono text-[11px] text-white/80">
                  {frame.y}%
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setFrame({ ...DEFAULT_IMAGE_FRAME })}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/75 hover:border-white/40 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset (100% · Tengah)</span>
            </button>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/75 hover:bg-white/10"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onSave(applyImageFrame(imageUrl, frame));
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D9FF45] px-5 py-2 text-xs font-bold text-[#111110] hover:opacity-90"
              >
                <Check className="h-3.5 w-3.5" />
                <span>Terapkan Posisi</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
