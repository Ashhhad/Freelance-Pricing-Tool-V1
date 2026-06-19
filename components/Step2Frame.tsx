"use client";
import { StepFrame } from "./StepFrame";
import type { RateUnit } from "../lib/engine";

interface Props {
  minRate: number | null;
  rateUnit: RateUnit;
  effortUnits: number | null;
  onChange: (field: "minRate" | "effortUnits", value: number | null) => void;
  onUnitChange: (unit: RateUnit) => void;
  onNext: () => void;
}

export function Step2Frame({ minRate, rateUnit, effortUnits, onChange, onUnitChange, onNext }: Props) {
  const ready = minRate !== null && minRate > 0 && effortUnits !== null && effortUnits > 0;
  const floor = ready ? (minRate! * effortUnits!) : null;

  return (
    <StepFrame
      onNext={onNext}
      nextDisabled={!ready}
      hint="Your floor isn't what you'll charge — it's the minimum below which it stops being worth it."
    >
      <p className="text-xs font-medium tracking-widest uppercase text-[#1B6B6B] mb-10">Your floor</p>
      <h2
        className="font-serif text-3xl text-[#1A1714] mb-8 leading-snug"
        style={{ fontFamily: "var(--font-fraunces, Georgia, serif)", fontWeight: 500 }}
      >
        What&rsquo;s your honest minimum rate?
      </h2>

      <div className="flex gap-3 mb-6">
        {(["hourly", "daily"] as RateUnit[]).map((u) => (
          <button
            key={u}
            onClick={() => onUnitChange(u)}
            className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
              rateUnit === u
                ? "bg-[#1B6B6B] text-white border-[#1B6B6B]"
                : "bg-white text-[#6B6560] border-[#E4E0D9] hover:border-[#1B6B6B]"
            }`}
          >
            {u === "hourly" ? "Per hour" : "Per day"}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 mb-10">
        <span className="text-[#6B6560] text-lg">$</span>
        <input
          type="number"
          min={0}
          value={minRate ?? ""}
          onChange={(e) => onChange("minRate", e.target.value === "" ? null : Number(e.target.value))}
          placeholder={rateUnit === "hourly" ? "e.g. 75" : "e.g. 600"}
          className="w-40 border border-[#E4E0D9] rounded-xl px-4 py-3 text-[#1A1714]
            placeholder:text-[#B8B3AE] focus:outline-none focus:border-[#1B6B6B] transition-colors
            bg-white text-base"
        />
        <span className="text-[#6B6560]">/ {rateUnit === "hourly" ? "hr" : "day"}</span>
      </div>

      <h2
        className="font-serif text-3xl text-[#1A1714] mb-3 leading-snug"
        style={{ fontFamily: "var(--font-fraunces, Georgia, serif)", fontWeight: 500 }}
      >
        Realistic total effort?
      </h2>
      <p className="text-[#6B6560] text-sm mb-5">
        Include revisions, calls, context-switching, admin. Your first instinct is almost always too low.
      </p>

      <div className="flex items-center gap-3 mb-8">
        <input
          type="number"
          min={0}
          value={effortUnits ?? ""}
          onChange={(e) => onChange("effortUnits", e.target.value === "" ? null : Number(e.target.value))}
          placeholder={rateUnit === "hourly" ? "e.g. 20" : "e.g. 3"}
          className="w-40 border border-[#E4E0D9] rounded-xl px-4 py-3 text-[#1A1714]
            placeholder:text-[#B8B3AE] focus:outline-none focus:border-[#1B6B6B] transition-colors
            bg-white text-base"
        />
        <span className="text-[#6B6560]">{rateUnit === "hourly" ? "hours" : "days"}</span>
      </div>

      {floor !== null && (
        <div className="rounded-xl bg-[#E8F4F4] border border-[#1B6B6B]/20 px-5 py-4">
          <p className="text-xs text-[#1B6B6B] font-medium uppercase tracking-wide mb-1">Your floor</p>
          <p className="text-2xl font-serif text-[#1B6B6B]" style={{ fontFamily: "var(--font-fraunces, Georgia, serif)" }}>
            ${floor.toLocaleString()}
          </p>
          <p className="text-xs text-[#6B6560] mt-1">Below this, the answer is no.</p>
        </div>
      )}
    </StepFrame>
  );
}
