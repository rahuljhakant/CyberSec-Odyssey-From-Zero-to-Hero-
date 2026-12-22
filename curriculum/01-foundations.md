# 📖 Chapter 01 — Foundations & Core Concepts

> *Everything in security is built on the ideas in this chapter. If you internalize these, the rest of the field becomes "just details."* Read slowly. Do the checks.

[← Back to the map](README.md) · Next: [02 — GRC →](02-grc.md)

---

## 1.1 The CIA Triad — the heartbeat of security

📖 **Concept.** Every security control, attack, and decision exists to protect one of three properties:

- **Confidentiality** — only authorized people can *read* the information. (Broken by: a data breach, eavesdropping, shoulder-surfing.)
- **Integrity** — information is *accurate and unaltered* except by authorized changes. (Broken by: tampering, a corrupted file, a man-in-the-middle editing traffic.)
- **Availability** — authorized people can *access* the information *when they need it*. (Broken by: ransomware, a DDoS attack, a dead hard drive.)

A useful trick: for any incident, ask *"which letter did this break?"* It instantly frames the problem.

> **Analogy.** A letter in a sealed envelope: confidentiality is the sealed envelope (nobody reads it), integrity is a wax seal (you'd know if it was opened and changed), availability is the postal service actually delivering it.

🧠 **Check yourself.** A hospital's patient records are encrypted, but ransomware locks them so doctors can't open them during an emergency. Which part of the triad failed?

<details><summary>Reveal</summary>

**Availability.** Confidentiality held (data was encrypted and not leaked), integrity held (data wasn't altered), but the data was *unavailable* when needed — which in a hospital can be life-threatening. This is why "availability" is not a lesser concern than confidentiality; the right priority depends on context.
</details>

📖 **Extensions.** The triad is sometimes extended:
- **Authenticity** — the data/sender is genuinely who it claims to be.
- **Non-repudiation** — a party can't later deny having done something (enabled by digital signatures and logs).
- The **Parkerian Hexad** adds *possession/control* and *utility* to the five above.

---

## 1.2 Threat vs Vulnerability vs Risk — stop confusing these

📖 **Concept.** These three words are used loosely everywhere, but professionals keep them distinct:

| Term | Definition | Example |
|------|-----------|---------|
| **Asset** | Something of value you protect | Customer database |
| **Vulnerability** | A weakness that *could* be exploited | Unpatched SQL injection flaw |
| **Threat** | A *potential* cause of harm | A hacker who wants the data |
| **Threat actor / agent** | The entity behind the threat | Organized crime group |
| **Exploit** | The *method/code* that uses a vulnerability | A SQLi payload |
| **Risk** | The *likelihood × impact* of a threat exploiting a vulnerability | "High chance of a costly breach" |

The relationship: **Risk = Threat × Vulnerability × Impact.** Remove any factor and risk drops. You reduce risk by patching (↓vulnerability), deterring attackers (↓threat), or limiting blast radius (↓impact).

🧠 **Check yourself.** "There's a buffer overflow in our web server" — is that a threat, a vulnerability, or a risk?

<details><summary>Reveal</summary>

A **vulnerability** (a weakness). The *threat* is an attacker who might use it; the *risk* is the combination of how likely that is and how bad it'd be. Saying "we have a threat" when you mean "we have a vulnerability" leads to muddled conversations with management.
</details>

---

## 1.3 Who are the attackers? (Threat actors)

📖 **Concept.** Defenders think in terms of *who* might attack, because motivation and skill change everything:

- **Script kiddies** — low skill, use others' tools, motivated by thrill/notoriety.
- **Hacktivists** — ideologically motivated (e.g., Anonymous); defacement, leaks, DDoS.
- **Insiders** — employees/contractors; the hardest to defend against because they already have access. Can be malicious *or* negligent.
- **Organized cybercrime** — profit-driven, professional; ransomware, fraud, data theft. The bulk of real-world damage.
- **Advanced Persistent Threats (APTs) / nation-states** — well-funded, patient, stealthy; espionage and sabotage. Tracked with names like APT28, Lazarus Group.
- **Competitors** — corporate espionage.

> **Key idea: capability vs intent.** A nation-state has high capability; a disgruntled admin has high intent *and* high access. Your defenses should match the actors realistically likely to target *you* — a local bakery is not defending against APTs.

🎯 **Challenge.** Write down the top 3 threat actors most likely to target (a) a hospital, (b) a crypto exchange, (c) a defense contractor. Justify each in one sentence.

---

## 1.4 Attack surface, vectors, and the kill chain

📖 **Concept.**
- **Attack surface** = the sum of all points where an attacker could try to get in (every open port, every input field, every employee's inbox, every API). Reducing attack surface = fewer ways in.
- **Attack vector** = a *specific path* used (a phishing email, an exposed RDP port).
- **Cyber Kill Chain** (Lockheed Martin) = the stages of an intrusion:
  1. Reconnaissance → 2. Weaponization → 3. Delivery → 4. Exploitation → 5. Installation → 6. Command & Control (C2) → 7. Actions on Objectives.

Defenders love the kill chain because **breaking any single link stops the attack.** Detect delivery (email filtering), block exploitation (patching), cut C2 (egress filtering) — any one works.

🧠 **Check yourself.** An attacker sends a malicious Word doc, the user opens it, a macro runs and beacons out to the attacker's server. Map each event to a kill-chain stage.

<details><summary>Reveal</summary>

- Malicious doc crafted = **Weaponization**
- Email sent = **Delivery**
- User opens, macro runs = **Exploitation**
- Macro drops a payload = **Installation**
- Payload beacons out = **Command & Control**

Notice there's a defensive opportunity at *every* arrow: block the attachment, disable macros, use EDR to catch the payload, block the outbound beacon.
</details>

---

## 1.5 The defender's principles

📖 **Concept.** A handful of principles guide almost every good security decision:

- **Defense in depth** — layer controls so no single failure is fatal (firewall *and* endpoint protection *and* MFA *and* backups).
- **Least privilege** — give every user/process the *minimum* access needed, nothing more.
- **Zero trust** — "never trust, always verify." Don't trust something just because it's inside the network; authenticate and authorize every request.
- **Separation of duties** — no single person can complete a sensitive action alone (the person who requests a payment can't also approve it).
- **Fail secure (fail closed)** — when something breaks, default to the *safe* state (a badge reader that loses power should lock, not unlock — unless life-safety requires otherwise).
- **Keep it simple** — complexity is the enemy of security; every extra feature is extra attack surface.
- **Security by design / by default** — bake security in from the start and ship with the secure configuration on.

🧠 **Check yourself.** Your app gives every user admin rights "to avoid support tickets." Which principle is violated, and what's the worst-case consequence?

<details><summary>Reveal</summary>

**Least privilege.** Worst case: a single compromised account (via phishing or password reuse) gives the attacker full admin control — and any user's mistake can now wreck the whole system. Least privilege shrinks the blast radius of *every* compromise.
</details>

---

## 1.6 Classical security models (know they exist)

📖 **Concept.** These are formal models you'll meet in certifications (CISSP especially). You don't implement them directly, but they shaped how access control works:

- **Bell–LaPadula** — about *confidentiality*. Rule: "no read up, no write down" (a user can't read data above their clearance, can't write secrets down to a lower level).
- **Biba** — about *integrity*. The inverse: "no write up, no read down" (don't let low-integrity data corrupt high-integrity data).
- **Clark–Wilson** — integrity via well-formed transactions and separation of duties.
- **Brewer–Nash (Chinese Wall)** — prevents conflicts of interest (a consultant can't access two competing clients' data).

> **Memory hook:** Bell–LaPadula = *Loose Lips* (confidentiality). Biba = *Build Integrity*. Both start with B; the one about **L**ips protects secrets.

---

## 1.7 The vocabulary of vulnerabilities: CVE, CWE, CVSS

📖 **Concept.** The industry standardized how we *name and score* weaknesses. Learn this alphabet soup — it's everywhere:

- **CVE** (Common Vulnerabilities and Exposures) — a unique ID for a *specific* publicly known vulnerability in a *specific* product. E.g., `CVE-2021-44228` is Log4Shell.
- **CWE** (Common Weakness Enumeration) — a catalog of *types* of weaknesses (e.g., CWE-89 = SQL Injection). CVEs are instances; CWEs are categories.
- **CVSS** (Common Vulnerability Scoring System) — a 0–10 severity score based on exploitability and impact. 9.0+ = Critical.
- **CPE** — standardized names for products/versions.
- **CAPEC** — a catalog of *attack patterns*.
- **KEV** (CISA's Known Exploited Vulnerabilities catalog) — CVEs *actually being exploited in the wild*. Patch these first.

🧠 **Check yourself.** What's the difference between CVE-89 and CWE-89? (Trick question.)

<details><summary>Reveal</summary>

**CVE-89 doesn't mean anything meaningful** — CVEs are `CVE-YEAR-NUMBER`. **CWE-89** is the *category* "SQL Injection." The lesson: CWE = weakness *type*, CVE = a specific real-world *instance* with a year. Mixing them up is a classic beginner tell.
</details>

🔗 **Go deeper:** [NVD](https://nvd.nist.gov/) · [MITRE CWE](https://cwe.mitre.org/) · [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)

---

## 1.8 Frameworks that map attacker behavior

📖 **Concept.** Beyond the kill chain, two frameworks dominate modern practice:

- **MITRE ATT&CK** — a giant, living knowledge base of real attacker *Tactics* (the *why* — e.g., Persistence) and *Techniques* (the *how* — e.g., T1053 Scheduled Task). It's the common language between red and blue teams. If you learn *one* framework deeply, learn this.
- **The Diamond Model** — every intrusion event has four corners: *Adversary, Capability, Infrastructure, Victim*. Useful for threat intel analysis.
- **The Pyramid of Pain** — ranks indicators by how much it *hurts the attacker* to lose them: hash values (trivial to change) at the bottom, TTPs (their actual behavior) at the top. Detecting TTPs forces attackers to retool — maximum pain.

🎯 **Challenge.** Open the [MITRE ATT&CK website](https://attack.mitre.org/) and find the technique ID for "Phishing." Then find one *detection* and one *mitigation* ATT&CK lists for it.

---

## 1.9 Threat modeling — thinking like an attacker, on purpose

📖 **Concept.** Threat modeling is the structured practice of asking *"what could go wrong?"* before (or after) building something. The classic methods:

- **STRIDE** (Microsoft) — six threat categories: **S**poofing, **T**ampering, **R**epudiation, **I**nformation disclosure, **D**enial of service, **E**levation of privilege. Walk each component of your system and ask "could each STRIDE threat apply here?"
- **DREAD** — a (now dated) scoring method: Damage, Reproducibility, Exploitability, Affected users, Discoverability.
- **PASTA** — a risk-centric, business-aligned 7-stage process.
- **Attack trees** — a goal at the root, branching into the ways to achieve it.

The four framing questions (Adam Shostack): **What are we building? What can go wrong? What are we going to do about it? Did we do a good job?**

🧪 **Try it.** Pick an app you use daily (say, a note-taking app). Spend 10 minutes walking STRIDE against its login feature. Write down one threat per letter. You just did professional threat modeling.

---

## ✅ Chapter 01 checklist

- [ ] I can define each letter of the CIA triad with an example
- [ ] I can correctly distinguish asset, vulnerability, threat, exploit, risk
- [ ] I can list the main threat actor types and their motivations
- [ ] I can map an intrusion onto the kill chain and find defensive opportunities
- [ ] I can state 5 defender principles and why each matters
- [ ] I know what CVE, CWE, CVSS, and KEV are and how they differ
- [ ] I've browsed MITRE ATT&CK and understand tactics vs techniques
- [ ] I've done one STRIDE threat model myself

---

*Next: [Chapter 02 — Governance, Risk & Compliance →](02-grc.md)*
