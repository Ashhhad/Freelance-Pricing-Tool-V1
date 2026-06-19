"use client";
import { StepFrame } from "./StepFrame";
import type { RiskInputs } from "../lib/engine";

interface Props {
  risk: RiskInputs;
  onChange: (next: RiskInputs) => void;
  onNext: () => void;
}

const RISK_ITEMS: { key: keyof RiskInputs; label: string; sub: string }[] = [
  { key: "vagueScope", label: "Vague or shifting scope", sub: "They can't clearly say what done looks like." },
  { key: "quickFavourFraming", label: '"Quick favour" framing', sub: 'Words like "tiny", "simple", "just" appear a lot.' },
  { key: "haggledBeforeStarting", label: "Haggled before seeing the work", sub: "Price pushback before a single deliverable." },
  { key: "slowOnBudget", label: "Slow or evasive on budget", sub: "They dodge the money conversation." },
  { key: "scopeCreepSmell", label: "Scope creep history or vibe", sub: "Past projects grew; this one feels the same." },
];

export function Step5Frame({ risk, onChange, onNext }: Props) {
  const toggle = (key: keyof RiskInputs) =>
    onChange({ ...risk, [key]: !risk[key] });

  const checkedCount = Object.values(risk).filter(Boolean).length;

  return (
    <StepFrame onNext={onNext}>
      <p className="text-xs font-medium tracking-widest uppercase text-[#1B6B6B] mb-10">Risk signals</p>
      <h2
        className="font-serif text-3xl text-[#1A1714] mb-3 leading-snug"
        style={{ fontFamily: "var(--font-fraunces, Georgia, serif)", fontWeight: 500 }}
      >
        Any warning signs?
      </h2>
      <p className="text-[#6B6560] text-sm mb-8">Check everything that applies. Risk adds a premium.</p>

      <div className="space-y-3">
        {RISK_ITEMS.map(({ key, label, sub }) => {
          const checked = risk[key];
          return (
            <button
              key={key}
              onClick={() => toggle(key)}
              className={`w-full text-left px-5 py-4 rounded-xl border transition-colors ${
                checked
                  ? "border-[#C0540A] bg-[#FEF3EC]"
                  : "border-[#E4E0D9] bg-white hover:border-[#C0540A]/40"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center text-white text-xs transition-colors ${
                  checked ? "bg-[#C0540A] border-[#C0540A]" : "border-[#B8B3AE]"
                }`}>
                  {checked && "✓"}
                </span>
                <div>
                  <p className={`text-sm font-medium ${checked ? "text-[#C0540A]" : "text-[#1A1714]"}`}>{label}</p>
                  <p className="text-xs text-[#6B6560] mt-0.5">{sub}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {checkedCount > 0 && (
        <p className="mt-6 text-sm text-[#C0540A]">
          {checkedCount} warning sign{checkedCount > 1 ? "s" : ""} — a risk premium will be added.
        </p>
      )}
    </StepFrame>
  );
}
