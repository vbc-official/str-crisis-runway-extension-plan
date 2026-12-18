#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
