<#
.SYNOPSIS
PowerShell runner for standalone skill repository str-crisis-runway-extension-plan.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/str-crisis-runway-extension-plan'
)

$ErrorActionPreference = 'Stop'
$SkillId = '400'
$SkillSlug = 'str-crisis-runway-extension-plan'
$RepoUrl = 'https://github.com/vbc-official/str-crisis-runway-extension-plan.git'

$RequiredInputs = @(
    @{ Field = 'Current Cash & 13-Week Forecast'; Detail = 'Exact cleared cash, upcoming payroll obligations, and severance/notice liabilities.' },
    @{ Field = 'Line-Item Cost Ledger'; Detail = 'Full payroll roster, contractor spend, SaaS/cloud bills, marketing spend, and office leases.' },
    @{ Field = 'Customer & Revenue Baseline'; Detail = 'Committed recurring MRR, upcoming renewals, and open AR.' },
    @{ Field = 'Legal & Notice Constraints'; Detail = 'Local employment notice/severance rules, WARN thresholds, and lease termination penalties.' }
)
$Checklist = @(
    'Immediate 24-hour spend freeze checklist',
    'Plan A vs Plan B burn-reduction and 18-month runway model (including severance)',
    'Non-payroll vendor/lease termination tracker and cash-in acceleration plan',
    'Board approval memo and transparent all-hands reset communication'
)

$WorkflowSteps = @(
    @{ Step = 'Freeze Discretionary Spend and Establish War-Room'; Actions = @('Pause all non-essential hiring, paid acquisition with payback > 3 months, travel, events, and discretionary agency spend within 24 hours.', 'Move to daily/weekly cash tracking anchored to a 13-week direct cash flow model.') },
    @{ Step = 'Model Target Burn and Survival Tiers'; Actions = @('Calculate the exact monthly net burn required to reach 15-18 months of runway (or cash-flow break-even) after accounting for one-time severance costs.', 'Build two scenarios: Plan A (35-40% burn cut) and Plan B (55-65% deep hibernation cut to default-alive).') },
    @{ Step = 'Execute Non-Payroll Cuts First'; Actions = @('Renegotiate or terminate underutilized SaaS, cloud commitments, agencies, contractors, and sublease/exit office space.', 'Right-size AWS/GCP reserved instances and LLM API usage tiers.') },
    @{ Step = 'Restructure Payroll and Leadership Comp'; Actions = @('Identify the minimum core team required to serve existing customers and hit the next survival milestone.', 'Consider executive salary reductions or equity-for-salary swaps alongside a single, respectful, legally compliant RIF with clear severance.') },
    @{ Step = 'Accelerate Cash Inflows and Align Stakeholders'; Actions = @('Launch an annual-prepay campaign for loyal customers, collect all overdue AR, and explore existing-investor bridge notes.', 'Communicate the reset transparently to remaining staff (sharing the new 15-18 month runway) and board.') }
)
$Rules = @(
    'Post-Cut Runway = (Current Cash - One-Time Severance & Exit Costs) / New Monthly Net Burn (target >= 15 months).',
    'Payback Cutoff: Pause any marketing or sales spend that does not return cash within <= 90 days.',
    'Single-Cut Rule: Always cut 15% deeper than your first estimate so you never have to run a second layoff 90 days later.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Emergency Burn-Reduction and Runway Extension Playbook'
            Category = 'Startup, SaaS & Business Finance'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
