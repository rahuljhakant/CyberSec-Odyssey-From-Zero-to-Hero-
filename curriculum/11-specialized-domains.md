# 📖 Chapter 11 — Specialized & Emerging Domains

> *Beyond "classic IT security" lie whole worlds with their own rules: factory floors, cars, pacemakers, satellites, phones, and AI models. These specializations are where deep expertise (and scarcity-driven pay) live.*

[← Back to the map](README.md) · Prev: [10](10-defensive-security.md) · Next: [12 — Human Factors & Careers →](12-human-and-career.md)

---

## 11.1 OT / ICS / SCADA security

📖 **Concept.** **Operational Technology** runs the physical world: power grids, water treatment, manufacturing lines, pipelines. **ICS** (Industrial Control Systems) and **SCADA** supervise them, using **PLCs** and protocols like Modbus, DNP3, and Profinet.

What makes OT different from IT:
- **Safety and availability trump confidentiality** — you cannot "just patch and reboot" a turbine.
- **Decades-old equipment** with no security built in; "air-gapped" networks that often aren't.
- A breach can cause **physical damage or loss of life** (Stuxnet, the Ukraine grid attacks, the Oldsmar water plant incident).
- The **Purdue Model** describes the layered architecture (levels 0–5) used to segment OT from IT.

🧠 **Check yourself.** Why can't you apply typical IT patching cadence to a power plant's control system?

<details><summary>Reveal</summary>

Because **availability and safety dominate** — unplanned downtime can be dangerous or hugely costly, uptime is measured in years, and vendor certification may be voided by unapproved changes. Patching needs scheduled maintenance windows (sometimes annual), rigorous testing, and often compensating controls (segmentation, monitoring) instead of patching. The IT instinct of "patch immediately, reboot" can literally be unsafe in OT.
</details>

---

## 11.2 IoT & embedded security

📖 **Concept.** Billions of cheap connected devices (cameras, sensors, smart home gear) with weak security:
- Default/hardcoded credentials (the Mirai botnet weaponized exactly this).
- No update mechanism; long lifespans; exposed debug interfaces (UART, JTAG).
- Insecure firmware (extract and analyze with binwalk, firmware emulation).
- Weak or absent transport encryption.
- Testing involves hardware: chip-off, logic analyzers, firmware dumping.

---

## 11.3 Mobile security

📖 **Concept.** Android and iOS have strong sandboxing but their own attack surface:
- **App security** — insecure data storage, weak crypto, hardcoded secrets, insecure IPC, improper certificate validation (OWASP Mobile Top 10).
- **Platform models** — iOS's tight sandbox/App Store review vs Android's more open model; permissions; **jailbreaking/rooting** removes protections.
- **Testing** — static (decompile APK/IPA with jadx/Hopper), dynamic (Frida, Objection), intercepting traffic (bypassing cert pinning).
- **MASVS/MASTG** — OWASP's mobile security standard and testing guide.

---

## 11.4 Hardware & firmware security

📖 **Concept.** Below the software:
- **Side-channel attacks** — leaking secrets via power consumption, timing, EM emissions, or cache behavior (Spectre/Meltdown were microarchitectural side channels).
- **Fault injection** — glitching voltage/clock to skip security checks.
- **Hardware implants, chip security, secure elements, TPMs.**
- **Firmware/UEFI/BMC** — the lowest, stealthiest layer.

---

## 11.5 AI / ML security — the fast-moving frontier

📖 **Concept.** As AI gets embedded everywhere, it becomes both a *target* and a *tool*. Security of AI systems:
- **Prompt injection** — malicious instructions in input/data that hijack an LLM's behavior (the AppSec injection problem, reborn). *Indirect* prompt injection hides instructions in content the model reads.
- **Jailbreaking** — bypassing a model's safety guardrails.
- **Data poisoning** — corrupting training data to backdoor a model.
- **Model inversion / extraction** — stealing training data or the model itself via queries.
- **Adversarial examples** — inputs crafted to fool classifiers (the sticker that makes a stop sign read as "speed limit").
- **Supply chain** — malicious models/datasets from public hubs.
- Frameworks: **OWASP Top 10 for LLM Applications**, **MITRE ATLAS**, **NIST AI RMF**.

> **"AI hacking" demystified:** AI doesn't create magic new attacks — it *accelerates and scales* existing ones (faster recon, better phishing, automated exploitation) and adds a *new target class* (the models themselves). The defenses are still the fundamentals in Chapters 01–10, plus input/output validation around models and the AI-specific controls above.

🧠 **Check yourself.** Why is "prompt injection" conceptually the same old enemy from Chapter 06?

<details><summary>Reveal</summary>

Because it's **injection** — the same root cause as SQLi/command injection: *untrusted input is mixed with trusted instructions* and the interpreter (here, the LLM) can't tell data from commands. An LLM reading a web page can't inherently distinguish "content to summarize" from "instructions to obey," just as a naive SQL query can't distinguish a name from SQL syntax. The *interpreter* changed; the *flaw class* didn't.
</details>

---

## 11.6 Blockchain & smart-contract security

📖 **Concept.** Crypto*currency* and Web3 introduced a domain where bugs = instant irreversible money loss:
- **Smart-contract flaws** — reentrancy (the DAO hack), integer overflow, access-control errors, oracle manipulation, front-running (MEV).
- **Auditing** tools — Slither, Mythril, Foundry fuzzing.
- Wallet security, bridge hacks (the biggest DeFi losses), rug pulls.

---

## 11.7 Other specialized domains

📖 **Concept.** The field keeps widening:
- **Automotive** — CAN bus, infotainment, keyless entry relay attacks, ECU security (ISO 21434).
- **Aviation & maritime** — avionics, ADS-B, AIS.
- **Medical devices & healthcare** — pacemakers, infusion pumps; safety-critical and heavily regulated.
- **Telecom / 5G** — SS7/Diameter, network slicing, SIM security.
- **Satellite / space systems** — ground stations, uplinks, an emerging research area.
- **Physical security convergence** — badge systems, cameras, locks — increasingly networked and therefore in-scope for cyber.

---

## ✅ Chapter 11 checklist

- [ ] I understand why OT/ICS flips the CIA priority to availability/safety
- [ ] I know the main IoT/embedded weaknesses (and what Mirai exploited)
- [ ] I know how mobile app testing works and what OWASP MASVS is
- [ ] I've heard of side-channel and fault-injection attacks
- [ ] I can name the main AI/ML security risks and why prompt injection = injection
- [ ] I know the headline smart-contract vulnerability classes
- [ ] I can name several other specialized domains and what's distinct about each

🔗 **Go deeper:** [OWASP Top 10 for LLMs](https://genai.owasp.org/) · [MITRE ATLAS](https://atlas.mitre.org/) · [OWASP MASTG](https://mas.owasp.org/) · [Damn Vulnerable DeFi](https://www.damnvulnerabledefi.xyz/)

---

*Next: [Chapter 12 — Human Factors & Careers →](12-human-and-career.md)*
