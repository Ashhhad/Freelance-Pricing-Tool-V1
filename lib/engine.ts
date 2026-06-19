// ─── Tunable constants ───────────────────────────────────────────────────────

/** Multiplier to convert floor to base_target: accounts for scope reality. */
export const SCOPE_BUFFER = 1.4;

/** Reach is target × this — the "they didn't flinch" ceiling. */
export const REACH_MULTIPLIER = 1.2;

/** Leverage score boundaries → multiplier via linear interpolation. */
export const LEVERAGE_MIN = 1.0;   // cold, they have alternatives, no urgency
export const LEVERAGE_MAX = 1.5;   // referred/sought-you-out, urgent, uniquely suited

/** Max risk premium added for all warning signs checked. */
export const RISK_PREMIUM_MAX = 0.30;  // 30%

// ─── Types ───────────────────────────────────────────────────────────────────

export type RateUnit = "hourly" | "daily";

export interface LeverageInputs {
  /** 0 = cold outreach, 1 = referral, 2 = they sought you out */
  howFound: 0 | 1 | 2;
  /** true = client has obvious cheap alternatives */
  hasAlternatives: boolean;
  /** 0 = no rush, 1 = moderate, 2 = urgent */
  urgency: 0 | 1 | 2;
  /** 0 = interchangeable, 1 = good fit, 2 = uniquely suited */
  suitability: 0 | 1 | 2;
}

export interface RiskInputs {
  vagueScope: boolean;
  quickFavourFraming: boolean;
  haggledBeforeStarting: boolean;
  slowOnBudget: boolean;
  scopeCreepSmell: boolean;
}

export interface EngineInputs {
  minRate: number;
  rateUnit: RateUnit;
  effortUnits: number;   // hours if hourly, days if daily
  gut: number;
  leverage: LeverageInputs;
  risk: RiskInputs;
  strategicDiscount: number | null;  // explicit chosen price, or null
}

export interface EngineResult {
  floor: number;
  baseTarget: number;
  leverageMultiplier: number;
  riskPremium: number;
  target: number;
  reach: number;
  finalPrice: number;   // target or strategicDiscount (clamped to floor)
  isStrategicChoice: boolean;
  gutDelta: number;     // finalPrice - gut  (positive = was underpricing)
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function lerp(t: number, min: number, max: number): number {
  return min + t * (max - min);
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/** Map raw leverage score [0..6] to multiplier [LEVERAGE_MIN..LEVERAGE_MAX]. */
function leverageMultiplier(inputs: LeverageInputs): number {
  const score =
    inputs.howFound +              // 0–2
    (inputs.hasAlternatives ? 0 : 1) +  // 0 or 1 (no alternatives = more leverage)
    inputs.urgency +               // 0–2
    inputs.suitability;            // 0–2
  const t = score / 7;            // normalise to [0,1]
  return lerp(clamp(t, 0, 1), LEVERAGE_MIN, LEVERAGE_MAX);
}

/** Each checked risk box contributes an equal share of RISK_PREMIUM_MAX. */
function riskPremium(inputs: RiskInputs): number {
  const flags = Object.values(inputs).filter(Boolean).length;
  const total = Object.keys(inputs).length;
  return (flags / total) * RISK_PREMIUM_MAX;
}

// ─── Core engine ─────────────────────────────────────────────────────────────

export function compute(inputs: EngineInputs): EngineResult {
  const floor = inputs.effortUnits * inputs.minRate;
  const baseTarget = floor * SCOPE_BUFFER;
  const lm = leverageMultiplier(inputs.leverage);
  const rp = riskPremium(inputs.risk);
  const target = baseTarget * lm * (1 + rp);
  const reach = target * REACH_MULTIPLIER;

  let finalPrice = target;
  let isStrategicChoice = false;

  if (inputs.strategicDiscount !== null) {
    // Clamp to floor: a deliberate choice, never desperation
    finalPrice = Math.max(inputs.strategicDiscount, floor);
    isStrategicChoice = true;
  }

  const gutDelta = finalPrice - inputs.gut;

  // ── Sanity checks ──────────────────────────────────────────────────────────
  if (floor < 0) throw new Error("floor must be non-negative");
  if (target < floor) throw new Error("target must be >= floor");
  if (reach < target) throw new Error("reach must be >= target");

  return { floor, baseTarget, leverageMultiplier: lm, riskPremium: rp, target, reach, finalPrice, isStrategicChoice, gutDelta };
}

/** Round to nearest currency-friendly number (nearest 5 below $200, nearest 25 above). */
export function niceRound(n: number): number {
  if (n < 200) return Math.round(n / 5) * 5;
  if (n < 1000) return Math.round(n / 25) * 25;
  return Math.round(n / 50) * 50;
}
