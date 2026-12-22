# 📏 Rules of Engagement (ROE) — TEMPLATE

> The ROE sits alongside the signed [scope & authorization](scope-and-authorization.md). It defines *how* you operate during the engagement so there are no surprises. Share and agree it with the client before testing.

---

## 1. Engagement summary
- **Reference #:** ______  **Client:** ______  **Tester:** ______
- **Objective:** (e.g., "Identify exploitable vulnerabilities in the external perimeter and demonstrate business impact.")
- **Type / box:** ☐ Black ☐ Grey ☐ White  |  ☐ Announced ☐ Unannounced (red team)

## 2. Communication plan
- **Primary client contact:** ______ (email / phone)
- **Technical/escalation contact:** ______
- **Tester updates:** daily status at ____; immediate notification on critical findings.
- **Secure channel for findings/credentials:** ______ (e.g., encrypted email, Signal, client portal).

## 3. Testing windows & intensity
- **Permitted window(s):** ______
- **Rate limiting:** scans throttled to avoid outages on fragile systems? ☐ Yes ☐ No
- **High-risk actions** (exploitation, password spraying, DoS if authorized) require prior notice: ☐ Yes ☐ No

## 4. Critical / emergency findings
If a **critical** vulnerability or an **active compromise by a real attacker** is discovered:
1. Stop related testing.
2. Notify the escalation contact immediately (within ____ minutes).
3. Document and preserve evidence; do not remediate on the client's behalf unless asked.

## 5. "Stop testing" / kill switch
- 24/7 emergency contact to halt all testing: ______ (name, phone).
- On a stop request, the Tester ceases all activity within ____ minutes and confirms.

## 6. Evidence & data handling
- Capture **proof of access**, not bulk data. No PII/customer-record exfiltration.
- All evidence stored encrypted; destroyed within ____ days of report acceptance.
- Screenshots/logs redact sensitive values where possible.

## 7. Cleanup
- Remove all tools, payloads, test accounts, web shells, and persistence by end of engagement.
- Provide a **cleanup log** of anything created/modified so the client can verify.

## 8. Constraints & deconfliction
- Systems known to be fragile / off-limits: ______
- If the client has a SOC (and this isn't a red team), share tester source IPs for deconfliction: ______
- Third-party/hosted assets requiring separate authorization: ______ (do not test without it).

## 9. Legal & conduct
- Testing strictly within the signed scope; any expansion requires written approval.
- Tester holds appropriate confidentiality obligations; findings are the client's confidential information.

## 10. Sign-off
| Role | Name | Signature | Date |
|------|------|-----------|------|
| Client | | | |
| Tester | | | |
