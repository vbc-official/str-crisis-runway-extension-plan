#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="400"
SKILL_SLUG="str-crisis-runway-extension-plan"
REPO_URL="https://github.com/vbc-official/str-crisis-runway-extension-plan.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Current Cash & 13-Week Forecast" "Exact cleared cash, upcoming payroll obligations, and severance/notice liabilities."
  printf '  - %s: %s\n' "Line-Item Cost Ledger" "Full payroll roster, contractor spend, SaaS/cloud bills, marketing spend, and office leases."
  printf '  - %s: %s\n' "Customer & Revenue Baseline" "Committed recurring MRR, upcoming renewals, and open AR."
  printf '  - %s: %s\n' "Legal & Notice Constraints" "Local employment notice/severance rules, WARN thresholds, and lease termination penalties."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Immediate 24-hour spend freeze checklist"
  printf '%s\n' "2. [ ] Plan A vs Plan B burn-reduction and 18-month runway model (including severance)"
  printf '%s\n' "3. [ ] Non-payroll vendor/lease termination tracker and cash-in acceleration plan"
  printf '%s\n' "4. [ ] Board approval memo and transparent all-hands reset communication"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
