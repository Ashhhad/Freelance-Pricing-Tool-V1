"use client";
import { StepFrame } from "./StepFrame";

interface Props {
  onStart: () => void;
}

export function Step0Frame({ onStart }: Props) {
  return (
    <StepFrame>
      <p className="text-xs font-medium tracking-widest uppercase text-[#1B6B6B] mb-6">Worth</p>
      <h1
        className="font-serif text-5xl leading-tight text-[#1A1714] mb-6"
        style={{ fontFamily: "var(--font-fraunces, Georgia, serif)", fontWeight: 600 }}
      >
        Let&rsquo;s find your number — not the market&rsquo;s, yours.
      </h1>
      <p className="text-[#6B6560] text-lg leading-relaxed mb-12">
        One project at a time. Five minutes. A price you can say out loud without flinching.
      </p>
      <button
        onClick={onStart}
        className="px-10 py-4 rounded-full bg-[#1B6B6B] text-white text-sm font-medium
          tracking-wide hover:bg-[#2D8080] transition-colors"
      >
        Start
      </button>
    </StepFrame>
  );
}
