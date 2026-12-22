# 📖 Chapter 10 — Defensive Security (Blue Team)

> *Offense gets the glory; defense keeps the lights on. Blue teamers detect, respond to, and recover from attacks — and there are far more defensive jobs than offensive ones. If you understand the attacks in Chapter 09, you're already halfway to detecting them.*

[← Back to the map](README.md) · Prev: [09](09-offensive-security.md) · Next: [11 — Specialized Domains →](11-specialized-domains.md)

---

## 10.1 The Security Operations Center (SOC)

📖 **Concept.** The SOC is the team/function that monitors and defends in real time. Classic tiered structure:
- **Tier 1 — Analyst/Triage** — watches alerts, does initial investigation, escalates. The common *entry point* into security.
- **Tier 2 — Incident Responder** — deeper investigation, scoping, containment.
- **Tier 3 — Threat Hunter / Senior IR** — proactive hunting, advanced analysis, tooling.
- **SOC Manager, Detection Engineers, Threat Intel analysts** round it out.

Core metrics: **MTTD** (mean time to detect) and **MTTR** (mean time to respond) — lower is better. The enemy is **alert fatigue**: too many false positives and analysts miss the real thing.

🧠 **Check yourself.** Why is a flood of low-quality alerts arguably *worse* than fewer, higher-fidelity ones?

<details><summary>Reveal</summary>

Because of **alert fatigue** — when analysts are drowning in false positives, they start ignoring or rubber-stamping alerts, and the *one real* attack gets closed as noise. The famous Target breach (2013) involved alerts that *did* fire but were lost in the noise. Detection quality and tuning beat raw quantity every time.
</details>

---

## 10.2 SIEM, logging & detection engineering

📖 **Concept.** You can't defend what you can't see.
- **Logging** — collect from endpoints, network, cloud, apps, identity. (Sysmon on Windows is gold for endpoint telemetry.)
- **SIEM** (Security Information and Event Management) — central platform that aggregates logs, correlates events, and alerts (Splunk, Elastic/ELK, Microsoft Sentinel, QRadar).
- **Detection engineering** — writing and maintaining detections *as code*. **Sigma** is the vendor-neutral detection rule format; map detections to **MITRE ATT&CK** techniques to measure coverage.
- **UEBA** — User & Entity Behavior Analytics; flags anomalies ("this account logged in from two continents in an hour").

🧪 **Try it.** Install Sysmon + a free SIEM (Elastic) in your lab, run the repo's scanner against a host, and write a detection that fires on a port-scan pattern. You just did detection engineering.

---

## 10.3 Incident Response (IR)

📖 **Concept.** When something bad happens, a disciplined process prevents panic. The **NIST 800-61 / SANS "PICERL"** lifecycle:

1. **Preparation** — tooling, playbooks, training *before* the incident.
2. **Identification** — confirm it's a real incident and scope it.
3. **Containment** — stop the bleeding (short-term: isolate a host; long-term: rebuild).
4. **Eradication** — remove the threat (malware, persistence, attacker access).
5. **Recovery** — restore systems, monitor for recurrence.
6. **Lessons Learned** — the postmortem; feed improvements back into Preparation.

> **Containment before eradication.** Pull the compromised host off the network *first*; don't tip off the attacker by clumsily deleting their tools while they still have access elsewhere. And **preserve evidence** before you wipe (forensics needs it).

🧠 **Check yourself.** You discover ransomware spreading. What's your immediate first move, and why not "start restoring backups"?

<details><summary>Reveal</summary>

**Contain first** — isolate affected systems from the network to stop the spread. Restoring backups while the malware is still active and spreading just re-infects the restored systems and may encrypt your backups too. Identification/containment precede recovery for exactly this reason. (Also: preserve evidence and check whether backups themselves were compromised.)
</details>

---

## 10.4 Digital forensics

📖 **Concept.** Investigating *what happened* with rigor that can stand up in court:
- **Disk forensics** — file systems, deleted files, artifacts (prefetch, shellbags, browser history).
- **Memory forensics** — RAM holds running processes, injected code, encryption keys (Volatility).
- **Network forensics** — PCAPs, flow data.
- **Mobile forensics** — phones.
- **Chain of custody** — documented handling so evidence is admissible; **order of volatility** (capture RAM before disk before archives).
- **Write blockers & hashing** — never alter the original; prove integrity with hashes.

This is **DFIR** (Digital Forensics & Incident Response) — a major, respected career track.

---

## 10.5 Threat intelligence

📖 **Concept.** Knowing your adversary. Three levels:
- **Strategic** — big-picture trends for leadership (who targets our industry?).
- **Operational** — campaigns and adversary TTPs.
- **Tactical** — specific **IOCs** (Indicators of Compromise: hashes, IPs, domains) fed into detections.

Recall the **Pyramid of Pain** (Chapter 01): blocking IOCs (hashes/IPs) is easy for attackers to evade; detecting **TTPs** (behavior) hurts them most. Intel is shared via **STIX/TAXII**, ISACs, and feeds. Frameworks: **MITRE ATT&CK** (again — it's the lingua franca).

---

## 10.6 Threat hunting

📖 **Concept.** *Proactively* looking for attackers who slipped past detections, rather than waiting for an alert. It's **hypothesis-driven**: "If an attacker used technique T1055 (process injection), I'd expect to see X — let me go look." Hunts that find something become new *detections* (feeding detection engineering). Aligned to ATT&CK, powered by rich telemetry.

---

## 10.7 Deception technology

📖 **Concept.** Turn the attacker's curiosity against them:
- **Honeypots** — fake systems that have no legitimate use, so *any* interaction is suspicious.
- **Honeytokens / canaries** — fake credentials, files, or AWS keys that alert when touched.
- High signal, low false positives — nobody should ever touch them legitimately.

🎯 **Challenge.** Design one honeytoken for a company: what fake thing would you plant, and what would its use tell you?

---

## 10.8 SOAR & automation

📖 **Concept.** **SOAR** (Security Orchestration, Automation & Response) automates repetitive response (auto-enrich an alert, auto-isolate a host, auto-create a ticket) via **playbooks**. It reduces MTTR and frees analysts from grunt work. The frontier is AI-assisted triage.

---

## 10.9 Purple teaming & validation

📖 **Concept.** Prove your defenses actually work:
- **Purple teaming** — red and blue collaborate: red runs a technique, blue checks if they detected it, then they tune and repeat.
- **Breach & Attack Simulation (BAS)** — automated, continuous testing of detections (Atomic Red Team, Caldera).
- **Detection validation** — don't assume a rule works; *test* it with the real technique.

> **The blue-team superpower:** every attack in Chapter 09 leaves traces. Kerberoasting generates specific event IDs; LSASS dumping has signatures; C2 beacons have network patterns. Knowing offense *is* how you build detection.

---

## ✅ Chapter 10 checklist

- [ ] I understand SOC tiers and why alert fatigue is dangerous
- [ ] I know what a SIEM does and what detection engineering / Sigma / ATT&CK mapping are
- [ ] I can list the IR lifecycle phases and explain containment-before-eradication
- [ ] I understand disk/memory/network forensics, chain of custody, order of volatility
- [ ] I can explain strategic/operational/tactical threat intel and IOCs vs TTPs
- [ ] I understand hypothesis-driven threat hunting
- [ ] I know what honeypots/honeytokens and SOAR provide
- [ ] I can explain purple teaming and detection validation

🔗 **Go deeper:** [Blue Team Labs Online](https://blueteamlabs.online/) · [LetsDefend](https://letsdefend.io/) · [Sigma rules](https://github.com/SigmaHQ/sigma) · [Atomic Red Team](https://github.com/redcanaryco/atomic-red-team) · [MITRE ATT&CK](https://attack.mitre.org/)

---

*Next: [Chapter 11 — Specialized & Emerging Domains →](11-specialized-domains.md)*
