"use client";
import { StepFrame } from "./StepFrame";

interface Props {
  target: number;
  floor: number;
  useStrategicDiscount: boolean;
  strategicDiscount: number | null;
  onToggle: (v: boolean) => void;
  onDiscount: (v: number | null) => void;
  onNext: () => void;
}

export function Step6Frame({ target, floor, useStrategicDiscount, strategicDiscount, onToggle, onDiscount, onNext }: Props) {
  return (
    <StepFrame onNext={onNext} nextLabel="Calculate my number">
      <p className="text-xs font-medium tracking-widest uppercase text-[#1B6B6B] mb-10">Strategic choice</p>
      <h2
        className="font-serif text-3xl text-[#1A1714] mb-4 leading-snug"
        style={{ fontFamily: "var(--font-fraunces, Georgia, serif)", fontWeight: 500 }}
      >
        Any reason you&rsquo;d choose to go lower?
      </h2>
      <p className="text-[#6B6560] text-sm leading-relaxed mb-8">
        Portfolio piece. Foot in the door. Genuine repeat potential. If so, name it as a choice —
        never as fear. Your price will never drop below your floor.
      </p>

      <div className="space-y-4 mb-8">
        {[false, true].map((v) => (
          <button
            key={String(v)}
            onClick={() => onToggle(v)}
            className={`w-full text-left px-5 py-4 rounded-xl border transition-colors ${
              useStrategicDiscount === v
                ? "border-[#1B6B6B] bg-[#E8F4F4]"
                : "border-[#E4E0D9] bg-white hover:border-[#1B6B6B]/40"
            }`}
          >
            <p className={`text-sm font-medium ${useStrategicDiscount === v ? "text-[#1B6B6B]" : "text-[#1A1714]"}`}>
              {v ? "Yes — I have a strategic reason" : "No — charge what I'm worth"}
            </p>
          </button>
        ))}
      </div>

      {useStrategicDiscount && (
        <div>
          <p className="text-sm font-medium text-[#1A1714] mb-3">
            What&rsquo;s your strategic price? (floor: ${floor.toLocaleString()}, target: ${Math.round(target).toLocaleString()})
          </p>
          <div className="flex items-center gap-3">
            <span className="text-[#6B6560] text-lg">$</span>
            <input
              type="number"
              min={floor}
              max={target}
              value={strategicDiscount ?? ""}
              onChange={(e) => onDiscount(e.target.value === "" ? null : Number(e.target.value))}
              placeholder={String(Math.round((floor + target) / 2))}
              className="w-44 border border-[#E4E0D9] rounded-xl px-4 py-3 text-[#1A1714] text-lg
                placeholder:text-[#B8B3AE] focus:outline-none focus:border-[#1B6B6B] transition-colors bg-white"
            />
          </div>
          {strategicDiscount !== null && strategicDiscount < floor && (
            <p className="text-xs text-[#C0540A] mt-2">Below your floor — it will be set to ${floor.toLocaleString()}.</p>
          )}
        </div>
      )}
    </StepFrame>
  );
}
