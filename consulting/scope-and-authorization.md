# 📝 Penetration Test — Scope & Authorization Agreement (TEMPLATE)

> ⚠️ **This document, signed by an authorized representative of the client, is MANDATORY before any testing begins.** It is your legal authorization. Without it, your testing is unauthorized access — a crime. Keep a signed copy for the duration of the engagement and after. **This is a template, not legal advice — have counsel review it.**

---

## 1. Parties

- **Tester / Consultant:** ______________________ (name, business, contact)
- **Client Organization:** ______________________
- **Client Authorizing Signatory:** ______________________ (name, title — must have authority to grant this)
- **Engagement reference #:** ____________

## 2. Authorization statement

The Client authorizes the Tester to perform security testing as defined below. The Client confirms it **owns or has the legal right to authorize testing of** all in-scope assets, and that no third-party authorization is required (or that such authorization is attached). This authorization is granted solely for the dates and scope herein.

## 3. In-scope targets (the ONLY things you may touch)

| Asset | Identifier (IP / CIDR / domain / app / account) | Notes |
|-------|------------------------------------------------|-------|
| | | |
| | | |

- Cloud accounts / tenants in scope: ____________
- Credentials provided (if grey/white box): ____________

## 4. Explicitly OUT of scope

List assets, techniques, and systems that must **not** be touched (e.g., production databases, third-party/hosted services, physical premises, specific subnets, employees' personal devices):

- ____________

## 5. Permitted test types

- [ ] External network  [ ] Internal network  [ ] Web / API  [ ] Wireless
- [ ] Social engineering / phishing  [ ] Physical  [ ] Cloud config review
- [ ] Red team (stealth/objective-based)  [ ] Other: ____________

## 6. Prohibited actions (unless explicitly checked above)

- Denial-of-service / stress testing: **not permitted** unless checked → [ ] permitted
- Exfiltration of real customer/PII data: **not permitted**; prove access without extracting data
- Modifying/deleting data; persistence that isn't cleaned up
- Testing outside the authorized window or scope
- Pivoting into out-of-scope or third-party systems

## 7. Testing window

- Start: __________  End: __________
- Allowed hours: __________ (e.g., business hours only / anytime / after 6 PM)
- Blackout dates: __________

## 8. Data handling

Findings and any accessed data are **confidential**, stored encrypted, and securely destroyed within ____ days of report delivery. No client data leaves agreed systems/regions.

## 9. Liability, "get out of jail", and safe harbor

- The Client accepts that testing carries inherent risk of service disruption and agrees testing of in-scope assets is authorized and not a violation of its terms.
- Emergency "stop testing" contact: __________ (name, phone, available 24/7 during the window).
- Safe-harbor statement: the Client will not pursue legal action for testing performed in good faith within this scope.

## 10. Signatures

| | Name | Title | Signature | Date |
|---|------|-------|-----------|------|
| **Client (authorizing)** | | | | |
| **Tester** | | | | |

---

*Only after both signatures are in place do you open the Arsenal.*
