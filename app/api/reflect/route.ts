import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { niceRound } from "../../../lib/engine";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

function fmt(n: number) {
  return "$" + niceRound(n).toLocaleString();
}

function fallback(data: {
  projectDescription: string;
  target: number;
  gut: number;
  gutDelta: number;
  isStrategicChoice: boolean;
}): { reflection: string; quote: string } {
  const under = data.gutDelta > 0;
  const reflection = under
    ? `You were about to leave money on the table — your situation clearly justifies ${fmt(data.target)}. The gap between your gut (${fmt(data.gut)}) and your number isn't random; it's the gap between what you're used to asking and what this specific project warrants. Trust the math you just built.`
    : `Your instincts are well-calibrated for this one. ${fmt(data.target)} is what the numbers say, and you were already in that territory. That confidence is an asset — use it.`;

  const quote = `Based on the scope and my fit for this project, my rate is ${fmt(data.target)}. Happy to walk you through how I arrived at that.`;
  return { reflection, quote };
}

export async function POST(req: NextRequest) {
  const data = await req.json();

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(fallback(data));
  }

  const systemPrompt = `You are a warm, sharp advisor helping a freelancer feel confident about a price they have already calculated themselves. You never suggest a different number — the number is final. Your only job is to (a) write 2-3 sentences of warm reflection that helps them own their price, and (b) write one client-ready quote sentence they can send verbatim. Speak directly to them in second person. Be direct and kind, not sycophantic.`;

  const userPrompt = `Project: ${data.projectDescription}
Client: ${data.clientContext || "not specified"}
Walk-away floor: ${fmt(data.floor)}
Their target price: ${fmt(data.target)}
Reach price: ${fmt(data.reach)}
Their gut instinct was: ${fmt(data.gut)}
Delta (target minus gut): ${fmt(data.gutDelta)} (${data.gutDelta > 0 ? "they were underpricing" : "gut was at or above target"})
${data.isStrategicChoice ? "Note: they made a deliberate strategic choice to price below target." : ""}

Return JSON with exactly two keys:
- "reflection": 2-3 sentences helping them own this price with confidence
- "quote": one clean sentence they can paste to the client naming the price ${fmt(data.target)}`;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 300,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    });

    const text = message.content[0].type === "text" ? message.content[0].text : "";
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return NextResponse.json(fallback(data));

    const parsed = JSON.parse(jsonMatch[0]);
    if (!parsed.reflection || !parsed.quote) return NextResponse.json(fallback(data));

    return NextResponse.json({ reflection: parsed.reflection, quote: parsed.quote });
  } catch {
    return NextResponse.json(fallback(data));
  }
}
