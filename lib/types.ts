import type { LeverageInputs, RiskInputs, RateUnit, EngineResult } from "./engine";

export type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface FlowState {
  step: Step;
  // Step 1
  projectDescription: string;
  clientContext: string;
  // Step 2
  minRate: number | null;
  rateUnit: RateUnit;
  effortUnits: number | null;
  // Step 3
  gut: number | null;
  // Step 4
  leverage: LeverageInputs;
  // Step 5
  risk: RiskInputs;
  // Step 6
  strategicDiscount: number | null;
  useStrategicDiscount: boolean;
  // Step 7 (reveal)
  result: EngineResult | null;
  aiReflection: string | null;
  aiQuote: string | null;
  aiLoading: boolean;
}

export const defaultLeverage: LeverageInputs = {
  howFound: 0,
  hasAlternatives: true,
  urgency: 0,
  suitability: 0,
};

export const defaultRisk: RiskInputs = {
  vagueScope: false,
  quickFavourFraming: false,
  haggledBeforeStarting: false,
  slowOnBudget: false,
  scopeCreepSmell: false,
};

export const initialState: FlowState = {
  step: 0,
  projectDescription: "",
  clientContext: "",
  minRate: null,
  rateUnit: "hourly",
  effortUnits: null,
  gut: null,
  leverage: defaultLeverage,
  risk: defaultRisk,
  strategicDiscount: null,
  useStrategicDiscount: false,
  result: null,
  aiReflection: null,
  aiQuote: null,
  aiLoading: false,
};
