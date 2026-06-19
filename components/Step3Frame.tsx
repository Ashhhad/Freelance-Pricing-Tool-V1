"use client";
import { StepFrame } from "./StepFrame";

interface Props {
  gut: number | null;
  onChange: (value: number | null) => void;
  onNext: () => void;
}

export function Step3Frame({ gut, onChange, onNext }: Props) {
  const ready = gut !== null && gut > 0;
  return (
    <StepFrame onNext={onNext} nextDisabled={!ready}>
      <p className="text-xs font-medium tracking-widest uppercase text-[#1B6B6B] mb-10">Your gut</p>
      <h2
        className="font-serif text-4xl text-[#1A1714] mb-5 leading-snug"
        style={{ fontFamily: "var(--font-fraunces, Georgia, serif)", fontWeight: 500 }}
      >
        Forget the math.
      </h2>
      <p className="text-[#6B6560] text-lg leading-relaxed mb-2">
        What would you quote for this entire project — one number, right now?
      </p>
      <p className="text-[#B8B3AE] text-sm mb-8">
        Not your hourly rate — your total price for the whole job.
      </p>
      <div className="flex items-center gap-3">
        <span className="text-[#6B6560] text-2xl">$</span>
        <input
          type="number"
          min={0}
          value={gut ?? ""}
          onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
          placeholder="0"
          className="w-52 border border-[#E4E0D9] rounded-xl px-5 py-4 text-[#1A1714] text-2xl
            placeholder:text-[#B8B3AE] focus:outline-none focus:border-[#1B6B6B] transition-colors bg-white"
        />
      </div>
    </StepFrame>
  );
}
