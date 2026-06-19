"use client";
import { StepFrame } from "./StepFrame";
import type { LeverageInputs } from "../lib/engine";

interface Props {
  leverage: LeverageInputs;
  onChange: (next: LeverageInputs) => void;
  onNext: () => void;
}

function SegmentControl({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { label: string; value: string | number }[];
  value: string | number;
  onChange: (v: string | number) => void;
}) {
  return (
    <div className="mb-7">
      <p className="text-sm font-medium text-[#1A1714] mb-3">{label}</p>
      <div className="flex gap-2 flex-wrap">
        {options.map((o) => (
          <button
            key={String(o.value)}
            onClick={() => onChange(o.value)}
            className={`px-4 py-2 rounded-full text-sm border transition-colors ${
              value === o.value
                ? "bg-[#1B6B6B] text-white border-[#1B6B6B]"
                : "bg-white text-[#6B6560] border-[#E4E0D9] hover:border-[#1B6B6B]"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Step4Frame({ leverage, onChange, onNext }: Props) {
  const set = <K extends keyof LeverageInputs>(key: K, val: LeverageInputs[K]) =>
    onChange({ ...leverage, [key]: val });

  return (
    <StepFrame onNext={onNext}>
      <p className="text-xs font-medium tracking-widest uppercase text-[#1B6B6B] mb-10">Your leverage</p>
      <h2
        className="font-serif text-3xl text-[#1A1714] mb-8 leading-snug"
        style={{ fontFamily: "var(--font-fraunces, Georgia, serif)", fontWeight: 500 }}
      >
        How strong is your position?
      </h2>

      <SegmentControl
        label="How did they find you?"
        options={[
          { label: "Cold outreach", value: 0 },
          { label: "Referral", value: 1 },
          { label: "They sought me out", value: 2 },
        ]}
        value={leverage.howFound}
        onChange={(v) => set("howFound", v as 0 | 1 | 2)}
      />

      <SegmentControl
        label="Do they have obvious cheaper alternatives?"
        options={[
          { label: "Yes, plenty", value: "yes" },
          { label: "Not really", value: "no" },
        ]}
        value={leverage.hasAlternatives ? "yes" : "no"}
        onChange={(v) => set("hasAlternatives", v === "yes")}
      />

      <SegmentControl
        label="How urgent is this for them?"
        options={[
          { label: "No rush", value: 0 },
          { label: "Moderate", value: 1 },
          { label: "They needed it yesterday", value: 2 },
        ]}
        value={leverage.urgency}
        onChange={(v) => set("urgency", v as 0 | 1 | 2)}
      />

      <SegmentControl
        label="How uniquely suited are you to this?"
        options={[
          { label: "Anyone could do it", value: 0 },
          { label: "I'm a good fit", value: 1 },
          { label: "Uniquely suited", value: 2 },
        ]}
        value={leverage.suitability}
        onChange={(v) => set("suitability", v as 0 | 1 | 2)}
      />
    </StepFrame>
  );
}
