import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "400",
  "slug": "str-crisis-runway-extension-plan",
  "title": "Emergency Burn-Reduction and Runway Extension Playbook",
  "description": "Executes a rapid, humane 14-day burn-reduction and cash-preservation plan when runway drops below 6 months or fundraising stalls, extending survival to 12-18+ months.",
  "category": "Startup, SaaS & Business Finance",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Current Cash & 13-Week Forecast",
      "detail": "Exact cleared cash, upcoming payroll obligations, and severance/notice liabilities."
    },
    {
      "field": "Line-Item Cost Ledger",
      "detail": "Full payroll roster, contractor spend, SaaS/cloud bills, marketing spend, and office leases."
    },
    {
      "field": "Customer & Revenue Baseline",
      "detail": "Committed recurring MRR, upcoming renewals, and open AR."
    },
    {
      "field": "Legal & Notice Constraints",
      "detail": "Local employment notice/severance rules, WARN thresholds, and lease termination penalties."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Freeze Discretionary Spend and Establish War-Room",
      "actions": [
        "Pause all non-essential hiring, paid acquisition with payback > 3 months, travel, events, and discretionary agency spend within 24 hours.",
        "Move to daily/weekly cash tracking anchored to a 13-week direct cash flow model."
      ]
    },
    {
      "stepTitle": "Model Target Burn and Survival Tiers",
      "actions": [
        "Calculate the exact monthly net burn required to reach 15-18 months of runway (or cash-flow break-even) after accounting for one-time severance costs.",
        "Build two scenarios: Plan A (35-40% burn cut) and Plan B (55-65% deep hibernation cut to default-alive)."
      ]
    },
    {
      "stepTitle": "Execute Non-Payroll Cuts First",
      "actions": [
        "Renegotiate or terminate underutilized SaaS, cloud commitments, agencies, contractors, and sublease/exit office space.",
        "Right-size AWS/GCP reserved instances and LLM API usage tiers."
      ]
    },
    {
      "stepTitle": "Restructure Payroll and Leadership Comp",
      "actions": [
        "Identify the minimum core team required to serve existing customers and hit the next survival milestone.",
        "Consider executive salary reductions or equity-for-salary swaps alongside a single, respectful, legally compliant RIF with clear severance."
      ]
    },
    {
      "stepTitle": "Accelerate Cash Inflows and Align Stakeholders",
      "actions": [
        "Launch an annual-prepay campaign for loyal customers, collect all overdue AR, and explore existing-investor bridge notes.",
        "Communicate the reset transparently to remaining staff (sharing the new 15-18 month runway) and board."
      ]
    }
  ],
  "rules": [
    "Post-Cut Runway = (Current Cash - One-Time Severance & Exit Costs) / New Monthly Net Burn (target >= 15 months).",
    "Payback Cutoff: Pause any marketing or sales spend that does not return cash within <= 90 days.",
    "Single-Cut Rule: Always cut 15% deeper than your first estimate so you never have to run a second layoff 90 days later."
  ],
  "pitfalls": [
    "Making 10% incremental cuts that only extend runway by 4 weeks while destroying morale.",
    "Forgetting to subtract severance, accrued PTO payouts, and contract break fees when calculating post-cut runway.",
    "Cutting customer support and core product maintenance while keeping speculative marketing experiments."
  ],
  "checklist": [
    "Immediate 24-hour spend freeze checklist",
    "Plan A vs Plan B burn-reduction and 18-month runway model (including severance)",
    "Non-payroll vendor/lease termination tracker and cash-in acceleration plan",
    "Board approval memo and transparent all-hands reset communication"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
