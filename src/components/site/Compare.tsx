import { ReactNode, useState } from "react";

/** Drag a handle to reveal `after` over `before`. Works with mouse, touch and keyboard (it is a range input). */
export const Compare = ({ before, after, label }: { before: ReactNode; after: ReactNode; label: string }) => {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative overflow-hidden rounded-[1.25rem] ev-border ev-shadow bg-ev-white">
      <div className="aspect-[16/10]">{before}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>{after}</div>
      <div className="pointer-events-none absolute inset-y-0 w-[3px] bg-ev-ink" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-ev-ink bg-ev-yellow font-display font-semibold">↔</span>
      </div>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label={label}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  );
};
