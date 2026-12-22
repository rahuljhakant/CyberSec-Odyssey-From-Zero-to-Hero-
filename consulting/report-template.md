# 🛡️ Penetration Test Report — TEMPLATE

> The report is the product. A clear, prioritized, remediation-focused report is what clients pay for and what renews contracts. Write the executive summary for a non-technical leader and the findings for the engineers who'll fix them.

---

# [Client Name] — [Engagement Type] Security Assessment

**Prepared for:** [Client]  **Prepared by:** [Your name / company]
**Engagement dates:** [start – end]  **Report date:** [date]
**Classification:** CONFIDENTIAL  **Version:** 1.0  **Reference #:** [ref]

---

## 1. Executive summary
*(1 page, non-technical. A CEO/CISO should grasp the risk and the money/decision from this alone.)*

- **What we did:** A [type] assessment of [scope] from [dates].
- **Overall posture:** [e.g., "Moderate. The perimeter is reasonably hardened, but a critical web vulnerability allowed full database access."]
- **Headline risks:** [1–3 bullets in business terms — "customer data was exposable," "domain fully compromised."]
- **Findings at a glance:**

| Severity | Count |
|----------|-------|
| 🔴 Critical | |
| 🟠 High | |
| 🟡 Medium | |
| 🔵 Low | |
| ⚪ Informational | |

- **Top recommendations:** [3 highest-impact fixes.]

## 2. Scope & methodology
- **In-scope assets:** [list]
- **Out of scope:** [list]
- **Approach:** [black/grey/white box]; methodology followed (e.g., PTES, OWASP WSTG, OSSTMM).
- **Tools used:** [from the Arsenal — nmap, Burp, etc.]
- **Limitations:** [time-boxing, testing-window constraints, assets unavailable.]

## 3. Risk rating methodology
Severity = Impact × Likelihood, aligned to **CVSS v4.0**. [State your scale, e.g., Critical ≥ 9.0.]

## 4. Findings
*(One block per finding, ordered by severity. This is the core deliverable.)*

### [F-01] [Finding title] — 🔴 Critical (CVSS X.X)
- **Affected asset(s):** [URL / IP / host]
- **Description:** [What the weakness is, in plain terms.]
- **Impact (business):** [What an attacker achieves — "full access to the customer database (X records)."]
- **Evidence / steps to reproduce:**
  1. [step]
  2. [step] — *(screenshots, requests; redact sensitive data)*
- **Remediation:** [Specific, actionable fix — "Use parameterized queries; see OWASP Query Parameterization Cheat Sheet."]
- **References:** [CWE-ID, CVE, OWASP link]
- **Status:** Open / Remediated / Risk accepted

### [F-02] [Finding title] — 🟠 High (CVSS X.X)
*(repeat structure)*

## 5. Strategic recommendations
*(Beyond individual fixes — the systemic improvements that prevent whole classes of issues.)*
- [e.g., "Introduce SAST/DAST into CI/CD," "Implement MFA on all admin access," "Patch-management SLA."]

## 6. Appendices
- **A. Full findings table** (ID, title, severity, CVSS, status)
- **B. Hosts/services discovered**
- **C. Tools & versions**
- **D. Cleanup log** (accounts/artifacts created and removed)
- **E. Retest results** (after remediation)

---

*Deliver in PDF, walk the client through it live, and offer a retest to verify fixes — that's where the retainer begins.*
