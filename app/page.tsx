"use client";

import { useState, useCallback } from "react";
import { compute } from "../lib/engine";
import { initialState } from "../lib/types";
import type { FlowState } from "../lib/types";
import type { LeverageInputs, RiskInputs, RateUnit } from "../lib/engine";

import { Step0Frame } from "../components/Step0Frame";
import { Step1Frame } from "../components/Step1Frame";
import { Step2Frame } from "../components/Step2Frame";
import { Step3Frame } from "../components/Step3Frame";
import { Step4Frame } from "../components/Step4Frame";
import { Step5Frame } from "../components/Step5Frame";
import { Step6Frame } from "../components/Step6Frame";
import { Step7Frame } from "../components/Step7Frame";

export default function Page() {
  const [state, setState] = useState<FlowState>(initialState);

  const patch = useCallback(
    (partial: Partial<FlowState>) => setState((s) => ({ ...s, ...partial })),
    []
  );

  const goTo = useCallback((step: FlowState["step"]) => {
    setState((s) => ({ ...s, step }));
  }, []);

  const compute_and_reveal = useCallback(
    async (currentState: FlowState) => {
      const inputs = {
        minRate: currentState.minRate ?? 0,
        rateUnit: currentState.rateUnit,
        effortUnits: currentState.effortUnits ?? 0,
        gut: currentState.gut ?? 0,
        leverage: currentState.leverage,
        risk: currentState.risk,
        strategicDiscount:
          currentState.useStrategicDiscount && currentState.strategicDiscount !== null
            ? currentState.strategicDiscount
            : null,
      };

      const result = compute(inputs);

      setState((s) => ({
        ...s,
        result,
        step: 7,
        aiLoading: true,
        aiReflection: null,
        aiQuote: null,
      }));

      try {
        const res = await fetch("/api/reflect", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectDescription: currentState.projectDescription,
            clientContext: currentState.clientContext,
            floor: result.floor,
            target: result.finalPrice,
            reach: result.reach,
            gut: currentState.gut,
            gutDelta: result.gutDelta,
            isStrategicChoice: result.isStrategicChoice,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          setState((s) => ({
            ...s,
            aiLoading: false,
            aiReflection: data.reflection ?? null,
            aiQuote: data.quote ?? null,
          }));
        } else {
          setState((s) => ({ ...s, aiLoading: false }));
        }
      } catch {
        setState((s) => ({ ...s, aiLoading: false }));
      }
    },
    []
  );

  const restart = useCallback(() => setState(initialState), []);

  const provisionalResult =
    state.minRate && state.effortUnits && state.gut
      ? compute({
          minRate: state.minRate,
          rateUnit: state.rateUnit,
          effortUnits: state.effortUnits,
          gut: state.gut,
          leverage: state.leverage,
          risk: state.risk,
          strategicDiscount: null,
        })
      : null;

  switch (state.step) {
    case 0:
      return <Step0Frame onStart={() => goTo(1)} />;

    case 1:
      return (
        <Step1Frame
          projectDescription={state.projectDescription}
          clientContext={state.clientContext}
          onChange={(field, value) => patch({ [field]: value })}
          onNext={() => goTo(2)}
        />
      );

    case 2:
      return (
        <Step2Frame
          minRate={state.minRate}
          rateUnit={state.rateUnit}
          effortUnits={state.effortUnits}
          onChange={(field, value) => patch({ [field]: value })}
          onUnitChange={(unit: RateUnit) => patch({ rateUnit: unit })}
          onNext={() => goTo(3)}
        />
      );

    case 3:
      return (
        <Step3Frame
          gut={state.gut}
          onChange={(value) => patch({ gut: value })}
          onNext={() => goTo(4)}
        />
      );

    case 4:
      return (
        <Step4Frame
          leverage={state.leverage}
          onChange={(next: LeverageInputs) => patch({ leverage: next })}
          onNext={() => goTo(5)}
        />
      );

    case 5:
      return (
        <Step5Frame
          risk={state.risk}
          onChange={(next: RiskInputs) => patch({ risk: next })}
          onNext={() => goTo(6)}
        />
      );

    case 6:
      return (
        <Step6Frame
          target={provisionalResult?.target ?? 0}
          floor={provisionalResult?.floor ?? 0}
          useStrategicDiscount={state.useStrategicDiscount}
          strategicDiscount={state.strategicDiscount}
          onToggle={(v) => patch({ useStrategicDiscount: v })}
          onDiscount={(v) => patch({ strategicDiscount: v })}
          onNext={() => compute_and_reveal(state)}
        />
      );

    case 7:
      if (!state.result) return null;
      return (
        <Step7Frame
          result={state.result}
          state={state}
          onRestart={restart}
        />
      );

    default:
      return null;
  }
}
