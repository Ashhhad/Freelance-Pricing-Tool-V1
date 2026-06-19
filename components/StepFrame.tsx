"use client";
import React from "react";

interface Props {
  children: React.ReactNode;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  hint?: string;
}

export function StepFrame({ children, onNext, nextLabel = "Continue", nextDisabled, hint }: Props) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl">
        {children}
        {onNext && (
          <div className="mt-10 flex flex-col items-start gap-3">
            <button
              onClick={onNext}
              disabled={nextDisabled}
              className="px-8 py-3.5 rounded-full text-sm font-medium tracking-wide transition-all
                bg-[#1B6B6B] text-white
                hover:bg-[#2D8080] disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {nextLabel}
            </button>
            {hint && <p className="text-xs text-[#6B6560]">{hint}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
