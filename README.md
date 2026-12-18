# Emergency Burn-Reduction and Runway Extension Playbook (Kế hoạch cắt giảm đốt tiền khẩn cấp và kéo dài Runway khi khủng hoảng)

> **Category / Danh mục:** Startup, SaaS & Business Finance | **Repository:** `vbc-official/str-crisis-runway-extension-plan` | **License:** MIT

- **EN:** Executes a rapid, humane 14-day burn-reduction and cash-preservation plan when runway drops below 6 months or fundraising stalls, extending survival to 12-18+ months.
- **VI:** **Kế hoạch cắt giảm đốt tiền khẩn cấp và kéo dài Runway khi khủng hoảng** - Thực thi kế hoạch 14 ngày cắt giảm chi phí đốt tiền nhân văn nhưng quyết liệt khi runway xuống dưới 6 tháng hoặc gọi vốn đình trệ, giúp kéo dài thời gian tồn tại lên 12-18+ tháng.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Emergency Burn-Reduction and Runway Extension Playbook** (**Kế hoạch cắt giảm đốt tiền khẩn cấp và kéo dài Runway khi khủng hoảng**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Unrestricted cash runway falls below 6 months and a planned fundraise or major deal slips.
- Needing to cut net burn by 30-60% in a single decisive action rather than painful trickle-down cuts.
- Preparing an emergency survival plan for immediate board approval and execution.

**Sample Prompts (EN / VI):**
- *"Use `str-crisis-runway-extension-plan` to execute Emergency Burn-Reduction and Runway Extension Playbook for my current project."*
- *"Áp dụng skill `str-crisis-runway-extension-plan` (Kế hoạch cắt giảm đốt tiền khẩn cấp và kéo dài Runway khi khủng hoảng) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Emergency Burn-Reduction and Runway Extension Playbook."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Cut once and cut deep enough to reach >= 12-18 months of runway (or default-alive break-even) rather than doing repeated demoralizing layoffs.
- Protect core revenue-generating and product-retention capabilities while halting speculative long-term bets.
- Pair cost cuts with immediate cash-in acceleration (annual prepays, AR collection, non-dilutive bridges).

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Current Cash & 13-Week Forecast** | Exact cleared cash, upcoming payroll obligations, and severance/notice liabilities. |
| **Line-Item Cost Ledger** | Full payroll roster, contractor spend, SaaS/cloud bills, marketing spend, and office leases. |
| **Customer & Revenue Baseline** | Committed recurring MRR, upcoming renewals, and open AR. |
| **Legal & Notice Constraints** | Local employment notice/severance rules, WARN thresholds, and lease termination penalties. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Current Cash & 13-Week Forecast": "<Exact cleared cash, upcoming payroll obligations>",
  "Line-Item Cost Ledger": "<Full payroll roster, contractor spend, SaaS/clou>",
  "Customer & Revenue Baseline": "<Committed recurring MRR, upcoming renewals, and >",
  "Legal & Notice Constraints": "<Local employment notice/severance rules, WARN th>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Freeze Discretionary Spend and Establish War-Room
  - Pause all non-essential hiring, paid acquisition with payback > 3 months, travel, events, and discretionary agency spend within 24 hours.
  - Move to daily/weekly cash tracking anchored to a 13-week direct cash flow model.

### Step 2: Model Target Burn and Survival Tiers
  - Calculate the exact monthly net burn required to reach 15-18 months of runway (or cash-flow break-even) after accounting for one-time severance costs.
  - Build two scenarios: Plan A (35-40% burn cut) and Plan B (55-65% deep hibernation cut to default-alive).

### Step 3: Execute Non-Payroll Cuts First
  - Renegotiate or terminate underutilized SaaS, cloud commitments, agencies, contractors, and sublease/exit office space.
  - Right-size AWS/GCP reserved instances and LLM API usage tiers.

### Step 4: Restructure Payroll and Leadership Comp
  - Identify the minimum core team required to serve existing customers and hit the next survival milestone.
  - Consider executive salary reductions or equity-for-salary swaps alongside a single, respectful, legally compliant RIF with clear severance.

### Step 5: Accelerate Cash Inflows and Align Stakeholders
  - Launch an annual-prepay campaign for loyal customers, collect all overdue AR, and explore existing-investor bridge notes.
  - Communicate the reset transparently to remaining staff (sharing the new 15-18 month runway) and board.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Post-Cut Runway = (Current Cash - One-Time Severance & Exit Costs) / New Monthly Net Burn (target >= 15 months).
- Payback Cutoff: Pause any marketing or sales spend that does not return cash within <= 90 days.
- Single-Cut Rule: Always cut 15% deeper than your first estimate so you never have to run a second layoff 90 days later.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Making 10% incremental cuts that only extend runway by 4 weeks while destroying morale.
- [!] Forgetting to subtract severance, accrued PTO payouts, and contract break fees when calculating post-cut runway.
- [!] Cutting customer support and core product maintenance while keeping speculative marketing experiments.

### Verification Checklist
- [ ] Immediate 24-hour spend freeze checklist
- [ ] Plan A vs Plan B burn-reduction and 18-month runway model (including severance)
- [ ] Non-payroll vendor/lease termination tracker and cash-in acceleration plan
- [ ] Board approval memo and transparent all-hands reset communication

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/str-crisis-runway-extension-plan.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\str-crisis-runway-extension-plan` (Windows) or `~/.gemini/config/plugins/str-crisis-runway-extension-plan` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/str-crisis-runway-extension-plan/` into `.agents/skills/str-crisis-runway-extension-plan` or `.claude/skills/str-crisis-runway-extension-plan`.

### Repository Layout / Cấu trúc tệp
```text
str-crisis-runway-extension-plan/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/str-crisis-runway-extension-plan/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
