# 📖 Chapter 02 — Governance, Risk & Compliance (GRC)

> *Security isn't just hacking and firewalls — it's a business function. GRC is how security gets funded, measured, and kept legal. Many of the best-paid, most stable careers live here.*

[← Back to the map](README.md) · Prev: [01](01-foundations.md) · Next: [03 — IAM →](03-iam.md)

---

## 2.1 Governance: who decides, and how

📖 **Concept.** Governance is the *decision-making structure* for security. It answers: who sets the rules, who's accountable, how much do we spend, and how do we measure success? It flows downward as a hierarchy of documents:

| Document | What it is | Mandatory? | Example |
|----------|-----------|------------|---------|
| **Policy** | High-level *intent* set by leadership | Yes | "All data must be encrypted in transit." |
| **Standard** | Specific *mandatory* rules | Yes | "Use TLS 1.2+ with approved cipher suites." |
| **Procedure** | Step-by-step *how-to* | Yes | "To enable TLS on nginx: edit…" |
| **Guideline** | *Recommended* best practice | No (advisory) | "Prefer TLS 1.3 where supported." |

> **Memory hook:** **P**olicy = **P**urpose (why), Standard = what exactly, Procedure = how, Guideline = suggestion.

🧠 **Check yourself.** "Passwords should probably be at least 12 characters" — policy, standard, procedure, or guideline?

<details><summary>Reveal</summary>

**Guideline** — the word "should probably" signals a *recommendation*, not a mandate. A *standard* would say "Passwords **must** be ≥12 characters." Precise language is the whole point: auditors hold you to mandatory wording.
</details>

---

## 2.2 Risk management — the core of GRC

📖 **Concept.** You can never eliminate all risk, so you *manage* it. The lifecycle:

1. **Identify** assets and the risks to them.
2. **Assess / analyze** — qualitative (High/Med/Low) or quantitative (in dollars).
3. **Treat** — choose one of the four responses:
   - **Mitigate** (reduce it — add a control)
   - **Transfer** (shift it — buy insurance, outsource)
   - **Avoid** (don't do the risky thing at all)
   - **Accept** (acknowledge and live with it — formally!)
4. **Monitor** — risk changes over time; review continually.

**Quantitative risk math** (shows up in exams):
- **SLE** (Single Loss Expectancy) = Asset Value × Exposure Factor
- **ARO** (Annualized Rate of Occurrence) = how many times per year
- **ALE** (Annualized Loss Expectancy) = SLE × ARO

If a control costs *less* than the ALE it removes, it's worth buying.

🧠 **Check yourself.** A server worth $100,000 has a 30% chance of a flood destroying half of it once every 5 years. What's the ALE?

<details><summary>Reveal</summary>

- Exposure Factor = 50% (half destroyed) → **SLE** = $100,000 × 0.5 = $50,000
- But there's only a 30% chance *and* it's once per 5 years... careful with wording. If "30% chance per flood, flood every 5 years," ARO = (1/5) × 0.3 = 0.06.
- **ALE** = $50,000 × 0.06 = **$3,000/year.**

So a flood-prevention control costing under $3,000/year is justified. (Exam questions vary the wording — read carefully.)
</details>

📖 **Key terms:**
- **Inherent risk** — risk before any controls.
- **Residual risk** — risk *remaining* after controls. You can never hit zero.
- **Risk appetite / tolerance** — how much risk leadership is willing to accept.

---

## 2.3 Control types — the defender's toolbox, categorized

📖 **Concept.** Controls are classified two ways. **By function:**

- **Preventive** — stop it happening (firewall, MFA, locked door).
- **Detective** — notice it happening (IDS, CCTV, logs).
- **Corrective** — fix it after (restore from backup, patch).
- **Deterrent** — discourage it (warning banner, visible cameras).
- **Compensating** — an alternative when the ideal control isn't feasible.
- **Recovery / Directive** — restore operations / instruct people.

**By nature:** *Technical* (firewall), *Administrative/Managerial* (policy, training), *Physical* (fence, guard).

🎯 **Challenge.** For a stolen laptop, name one control of *each function type* that would help. (e.g., preventive = full-disk encryption…)

---

## 2.4 The frameworks you must recognize

📖 **Concept.** Organizations adopt frameworks to be systematic (and to prove it to customers/regulators). Know what each is *for*:

| Framework | Type | Purpose / who cares |
|-----------|------|--------------------|
| **ISO/IEC 27001** | Certifiable standard | International gold standard for an ISMS (Information Security Management System) |
| **ISO/IEC 27002** | Guidance | The *controls* companion to 27001 |
| **NIST Cybersecurity Framework (CSF)** | Voluntary framework | 6 functions: **Govern, Identify, Protect, Detect, Respond, Recover** |
| **NIST SP 800-53** | Control catalog | Mandatory for US federal systems |
| **NIST SP 800-171** | Control subset | Protecting controlled unclassified info (CUI) in supply chains |
| **SOC 2** | Audit report | Trust for SaaS vendors (Security, Availability, Confidentiality, Processing Integrity, Privacy) |
| **PCI-DSS** | Mandatory standard | Anyone handling payment card data |
| **HIPAA** | US law | Protected health information |
| **GDPR** | EU law | Personal data of EU residents; big fines |
| **CCPA/CPRA** | US (California) law | Consumer privacy |
| **FedRAMP** | US gov program | Cloud services for US government |
| **CIS Controls** | Prioritized control list | 18 practical controls, great starting point for any org |
| **Essential Eight** | Australian baseline | 8 prioritized mitigation strategies |

> **The NIST CSF is the single best mental model** for structuring a security program: *Govern* it, *Identify* what you have, *Protect* it, *Detect* attacks, *Respond*, and *Recover*. (Govern was added in CSF 2.0, 2024.)

🧠 **Check yourself.** A startup sells SaaS to US enterprises and keeps asking "are you SOC 2 compliant?" — what are they actually asking for?

<details><summary>Reveal</summary>

They want a **SOC 2 report** — an independent auditor's attestation that the startup has effective controls over (at minimum) the *Security* trust criterion, usually over a period (Type II) rather than a point in time (Type I). It's the de-facto trust badge for B2B SaaS in North America. Note: SOC 2 is a *report*, not a certification you "pass" like ISO 27001.
</details>

---

## 2.5 Audit, evidence, and compliance vs security

📖 **Concept.** **Compliance ≠ security.** Compliance means you meet a checklist; security means you're actually hard to hack. You can be fully PCI-compliant and still get breached (many have). Compliance is a *floor*, not a ceiling.

Audits produce **evidence**: logs, screenshots, config exports, tickets, signed policies. Auditors test whether controls are *designed* well and *operating* effectively. Learn to think in evidence: "if I claim we do X, how would I *prove* it?"

---

## 2.6 Business continuity & disaster recovery (BCP/DR)

📖 **Concept.** When (not if) something goes badly wrong, how does the business keep running and recover?

- **BIA** (Business Impact Analysis) — figure out which processes are critical and what their failure costs.
- **RTO** (Recovery Time Objective) — the maximum *acceptable downtime*.
- **RPO** (Recovery Point Objective) — the maximum *acceptable data loss*, measured in time.
- **MTD/MAD** — maximum tolerable downtime before the business fails.
- **DR strategies** — backups, hot/warm/cold sites, cloud failover.

> **RTO vs RPO, the clean distinction:** RTO = "how long until we're back up?" RPO = "how much recent data can we afford to lose?" A bank might have RPO near zero (lose no transactions) but accept a 1-hour RTO.

🧠 **Check yourself.** Backups run nightly at 2 AM. A server dies at 4 PM. What's your actual data loss, and which metric does it relate to?

<details><summary>Reveal</summary>

You lose everything since the 2 AM backup — up to **14 hours of data**. This relates to **RPO**. If the business can only tolerate 1 hour of data loss, nightly backups fail the RPO and you need more frequent backups or replication. (RTO is separate — how fast you can restore from that backup.)
</details>

---

## 2.7 Supply chain & third-party risk

📖 **Concept.** Your security is only as strong as your vendors'. Major breaches (SolarWinds, MOVEit, Log4Shell) were *supply-chain* attacks — compromise one supplier, reach all their customers. Programs cover: vendor assessments, security questionnaires, right-to-audit clauses, SBOMs (Software Bill of Materials), and continuous monitoring of fourth parties.

---

## 2.8 Data governance, classification & DLP

📖 **Concept.** You can't protect what you haven't classified. Typical tiers: *Public → Internal → Confidential → Restricted*. Classification drives handling rules (encryption, who can access, retention). **DLP** (Data Loss Prevention) tools watch for classified data leaving (email, USB, uploads). Related: **data retention** (keep only as long as needed/legal) and **data sovereignty** (where data physically lives, which laws apply).

---

## ✅ Chapter 02 checklist

- [ ] I can order policy → standard → procedure → guideline and spot which is which from wording
- [ ] I can list the 4 risk treatments and give an example of each
- [ ] I can compute SLE, ARO, and ALE
- [ ] I can classify a control by function (preventive/detective/…) and nature (technical/admin/physical)
- [ ] I can say what ISO 27001, NIST CSF, SOC 2, PCI-DSS, and GDPR are each for
- [ ] I can explain why compliance ≠ security
- [ ] I can distinguish RTO from RPO with an example
- [ ] I understand why supply-chain risk matters

🔗 **Go deeper:** [NIST CSF 2.0](https://www.nist.gov/cyberframework) · [CIS Controls](https://www.cisecurity.org/controls) · [ISO 27001 overview](https://www.iso.org/standard/27001)

---

*Next: [Chapter 03 — Identity & Access Management →](03-iam.md)*
