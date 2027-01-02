"use client";

import Image from "next/image";
import type { CmsClientLogo } from "@/lib/cms/types";

interface ClientLogoMarqueeProps {
  clients: readonly CmsClientLogo[];
  cardHeightClass?: string;
}

function MarqueeRow({
  items,
  direction,
  cardHeightClass,
}: {
  items: readonly CmsClientLogo[];
  direction: "left" | "right";
  cardHeightClass: string;
}) {
  // Duplicate items twice for seamless 50% infinite loop
  const looped = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={
          direction === "left"
            ? "wtk-marquee-track-left gap-4"
            : "wtk-marquee-track-right gap-4"
        }
      >
        {looped.map((client, idx) => {
          const logoScale =
            typeof client.scale === "number" && Number.isFinite(client.scale)
              ? Math.max(0.5, Math.min(2.2, client.scale))
              : 1;
          return (
            <div
              key={`${client.name}-${idx}`}
              className={`flex ${cardHeightClass} w-[170px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-black/[0.07] bg-white px-2.5 py-1.5 shadow-[0_2px_10px_rgba(17,17,16,0.03)] transition-transform duration-200 hover:scale-[1.03] sm:w-[200px]`}
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={200}
                height={80}
                unoptimized={client.logo.startsWith("/api/uploads/")}
                className="h-full w-full object-contain transition-transform duration-200"
                style={
                  Math.abs(logoScale - 1) > 0.005
                    ? { transform: `scale(${logoScale})` }
                    : undefined
                }
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ClientLogoMarquee({
  clients,
  cardHeightClass = "h-18",
}: ClientLogoMarqueeProps) {
  if (!clients || clients.length === 0) return null;

  // <= 8 logos: 1 smooth row; > 8 logos: split cleanly into 2 opposite-scrolling rows
  const splitToTwoRows = clients.length > 8;
  const midpoint = Math.ceil(clients.length / 2);
  const rowOne = splitToTwoRows ? clients.slice(0, midpoint) : clients;
  const rowTwo = splitToTwoRows ? clients.slice(midpoint) : [];

  return (
    <div className="wtk-marquee-group space-y-3">
      <MarqueeRow
        items={rowOne}
        direction="left"
        cardHeightClass={cardHeightClass}
      />
      {rowTwo.length > 0 ? (
        <MarqueeRow
          items={rowTwo}
          direction="right"
          cardHeightClass={cardHeightClass}
        />
      ) : null}
    </div>
  );
}
