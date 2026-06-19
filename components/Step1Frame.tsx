"use client";
import { StepFrame } from "./StepFrame";

interface Props {
  projectDescription: string;
  clientContext: string;
  onChange: (field: "projectDescription" | "clientContext", value: string) => void;
  onNext: () => void;
}

export function Step1Frame({ projectDescription, clientContext, onChange, onNext }: Props) {
  const ready = projectDescription.trim().length > 5;
  return (
    <StepFrame onNext={onNext} nextDisabled={!ready}>
      <p className="text-xs font-medium tracking-widest uppercase text-[#1B6B6B] mb-10">The work</p>
      <label
        className="block font-serif text-3xl text-[#1A1714] mb-4 leading-snug"
        style={{ fontFamily: "var(--font-fraunces, Georgia, serif)", fontWeight: 500 }}
      >
        What&rsquo;s the project?
      </label>
      <textarea
        value={projectDescription}
        onChange={(e) => onChange("projectDescription", e.target.value)}
        placeholder="A short description in your own words…"
        rows={3}
        className="w-full resize-none border border-[#E4E0D9] rounded-xl px-4 py-3 text-[#1A1714]
          placeholder:text-[#B8B3AE] focus:outline-none focus:border-[#1B6B6B] transition-colors
          bg-white text-base leading-relaxed mb-8"
      />
      <label
        className="block font-serif text-2xl text-[#1A1714] mb-4 leading-snug"
        style={{ fontFamily: "var(--font-fraunces, Georgia, serif)", fontWeight: 500 }}
      >
        Who&rsquo;s the client, and how serious do they seem?
      </label>
      <input
        type="text"
        value={clientContext}
        onChange={(e) => onChange("clientContext", e.target.value)}
        placeholder="e.g. Small agency, came via a colleague, seems ready to move"
        className="w-full border border-[#E4E0D9] rounded-xl px-4 py-3 text-[#1A1714]
          placeholder:text-[#B8B3AE] focus:outline-none focus:border-[#1B6B6B] transition-colors
          bg-white text-base"
      />
    </StepFrame>
  );
}
