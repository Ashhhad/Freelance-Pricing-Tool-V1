"use client";
import { niceRound } from "../lib/engine";
import type { EngineResult } from "../lib/engine";
import type { FlowState } from "../lib/types";

interface Props {
  result: EngineResult;
  state: FlowState;
  onRestart: () => void;
}

function fmt(n: number) {
  return "$" + niceRound(n).toLocaleString();
}

function PriceCard({ label, amount, sub, accent }: { label: string; amount: number; sub: string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl border px-6 py-6 ${accent ? "border-[#1B6B6B] bg-[#E8F4F4]" : "border-[#E4E0D9] bg-white"}`}>
      <p className="text-xs font-medium tracking-widest uppercase text-[#6B6560] mb-2">{label}</p>
      <p
        className={`font-serif text-4xl mb-2 ${accent ? "text-[#1B6B6B]" : "text-[#1A1714]"}`}
        style={{ fontFamily: "var(--font-fraunces, Georgia, serif)", fontWeight: 600 }}
      >
        {fmt(amount)}
      </p>
      <p className="text-xs text-[#6B6560]">{sub}</p>
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  return (
    <button
      onClick={() => navigator.clipboard.writeText(text)}
      className="mt-3 text-xs text-[#1B6B6B] underline underline-offset-2 hover:text-[#2D8080]"
    >
      Copy to clipboard
    </button>
  );
}

export function Step7Frame({ result, state, onRestart }: Props) {
  const gut = state.gut ?? 0;
  const delta = result.finalPrice - gut;
  const underpriced = delta > 0;
  const pct = gut > 0 ? Math.round((delta / gut) * 100) : 0;

  const leveragePct = Math.round((result.leverageMultiplier - 1) * 100);
  const riskPct = Math.round(result.riskPremium * 100);

  const quoteText = state.aiQuote
    ?? `Based on the scope and your fit for this project, my rate is ${fmt(result.finalPrice)}. Happy to walk you through how I arrived at that.`;

  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-6 py-16">
      <div className="w-full max-w-xl">
        <p className="text-xs font-medium tracking-widest uppercase text-[#1B6B6B] mb-10">Your number</p>

        {/* Three prices */}
        <div className="grid grid-cols-1 gap-4 mb-10">
          <PriceCard
            label="Walk-away"
            amount={result.floor}
            sub="Below this, the answer is no."
          />
          <PriceCard
            label="Target"
            amount={result.finalPrice}
            sub={result.isStrategicChoice ? "Your strategic choice — a deliberate decision, not fear." : "What your situation actually justifies."}
            accent
          />
          <PriceCard
            label="Reach"
            amount={result.reach}
            sub="If they don't flinch, this is yours."
          />
        </div>

        {/* Gut comparison */}
        <div className={`rounded-2xl px-6 py-6 mb-8 ${underpriced ? "bg-[#FEF3EC] border border-[#C0540A]/30" : "bg-[#E8F4F4] border border-[#1B6B6B]/20"}`}>
          <p
            className="font-serif text-xl mb-2 leading-snug"
            style={{ fontFamily: "var(--font-fraunces, Georgia, serif)", fontWeight: 500 }}
          >
            {underpriced
              ? <>You were about to quote {fmt(gut)}. Your situation justifies {fmt(result.finalPrice)}.<br /><span className="text-[#C0540A]">{pct > 200 ? <>You were about to quote a fraction of what this project justifies. The gap is {fmt(Math.abs(delta))}.</> : <>You were underpricing yourself by {fmt(Math.abs(delta))} ({pct}%).</>}</span></>
              : gut > result.finalPrice
                ? <>Your gut was higher than the math. Interesting — maybe your confidence knows something.</>
                : <>Your gut and your situation are aligned. Good instinct.</>
            }
          </p>
          {underpriced && (
            <p className="text-sm text-[#6B6560] mt-3">
              That gap isn&rsquo;t arbitrary — it&rsquo;s probably fear of the reaction. The number is still yours.
            </p>
          )}
        </div>

        {/* Plain-language reasoning */}
        <div className="mb-8">
          <p className="text-xs font-medium tracking-widest uppercase text-[#6B6560] mb-4">How we got here</p>
          <ul className="space-y-2 text-sm text-[#6B6560]">
            <li>
              <span className="text-[#1A1714] font-medium">Floor</span>{" "}
              {state.effortUnits} {state.rateUnit === "hourly" ? "hrs" : "days"} × ${state.minRate}/
              {state.rateUnit === "hourly" ? "hr" : "day"} = {fmt(result.floor)}
            </li>
            <li>
              <span className="text-[#1A1714] font-medium">Scope buffer</span>{" "}
              ×1.4 for revisions, calls, drift → {fmt(result.baseTarget)}
            </li>
            <li>
              <span className="text-[#1A1714] font-medium">Leverage</span>{" "}
              {leveragePct > 0 ? `+${leveragePct}%` : "neutral"} — your position in this deal
            </li>
            {riskPct > 0 && (
              <li>
                <span className="text-[#1A1714] font-medium">Risk premium</span>{" "}
                +{riskPct}% — warning signs add a buffer
              </li>
            )}
            {result.isStrategicChoice && (
              <li>
                <span className="text-[#1B6B6B] font-medium">Strategic choice</span>{" "}
                You chose to go in at {fmt(result.finalPrice)} — a deliberate decision.
              </li>
            )}
          </ul>
        </div>

        {/* AI reflection */}
        {state.aiLoading ? (
          <div className="rounded-2xl border border-[#E4E0D9] px-6 py-6 mb-8">
            <p className="text-sm text-[#6B6560] animate-pulse">Crafting your reflection…</p>
          </div>
        ) : state.aiReflection ? (
          <div className="rounded-2xl border border-[#E4E0D9] bg-white px-6 py-6 mb-8">
            <p
              className="font-serif text-lg text-[#1A1714] leading-relaxed mb-1"
              style={{ fontFamily: "var(--font-fraunces, Georgia, serif)" }}
            >
              {state.aiReflection}
            </p>
          </div>
        ) : null}

        {/* Quote script */}
        <div className="rounded-2xl border border-[#E4E0D9] bg-white px-6 py-6 mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-[#6B6560] mb-3">Ready to send</p>
          <p className="text-sm text-[#1A1714] leading-relaxed italic">&ldquo;{quoteText}&rdquo;</p>
          <CopyButton text={quoteText} />
        </div>

        <button
          onClick={onRestart}
          className="text-sm text-[#6B6560] underline underline-offset-2 hover:text-[#1A1714]"
        >
          Start over with a new project
        </button>
      </div>
    </div>
  );
}
