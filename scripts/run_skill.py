#!/usr/bin/env python3
"""Python runner and input validator for str-crisis-runway-extension-plan."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
