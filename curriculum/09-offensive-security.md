# 📖 Chapter 09 — Offensive Security (Red Team)

> *Offensive security means attacking systems **with explicit written permission** to find weaknesses before real adversaries do. Every technique here is a defensive tool: you learn the attack to build the defense and to legally test authorized targets.*

[← Back to the map](README.md) · Prev: [08](08-cryptography.md) · Next: [10 — Defensive Security →](10-defensive-security.md)

---

## ⚠️ Read this before anything else

> **Authorization is the only thing separating a penetration tester from a criminal.** The *exact same* command is a paid engagement or a felony depending solely on whether you have written permission for *that specific target and scope*. No "I was just learning" defense exists under the CFAA (US), Computer Misuse Act (UK), IT Act (India), or equivalents.
>
> **Practice only on:** systems you own, deliberately vulnerable labs (HackTheBox, TryHackMe, VulnHub, OWASP Juice Shop), and targets with a signed scope or a published bug-bounty program (within its rules).

---

## 9.1 The engagement lifecycle

📖 **Concept.** Professional offensive work follows a repeatable methodology (PTES / OSSTMM style):

1. **Pre-engagement / Scoping** — define *what* you can test, *when*, *rules of engagement*, get written authorization.
2. **Reconnaissance** — gather information (passive & active).
3. **Scanning & Enumeration** — map the attack surface in detail.
4. **Vulnerability Analysis** — identify weaknesses.
5. **Exploitation** — gain access (carefully, within scope).
6. **Post-Exploitation** — assess impact: escalate, pivot, access data (prove the risk, don't cause damage).
7. **Reporting** — the *actual deliverable*; clear findings, risk ratings, reproduction steps, and remediation.

> **The report is the product.** Clients pay for actionable findings, not for you popping a shell. A junior gets a shell; a professional explains the business risk and how to fix it.

---

## 9.2 Types of offensive engagements

📖 **Concept.** Not all "hacking" is the same:

| Engagement | What it is |
|------------|-----------|
| **Vulnerability assessment** | Breadth-first: find and list vulns (often automated). No deep exploitation. |
| **Penetration test** | Goal-oriented: exploit to demonstrate real impact, scoped and time-boxed. |
| **Red team** | Objective-based adversary simulation (e.g., "steal the crown jewels"); tests *detection & response*, stealthy, broad scope. |
| **Bug bounty** | Crowdsourced, pay-per-valid-bug, within a public program's rules. |
| **Purple team** | Red + blue working *together* to improve detection in real time. |

**Box knowledge levels:** *Black box* (no info), *grey box* (some info/creds), *white box* (full info/source).

🧠 **Check yourself.** A client says "test whether our SOC can catch an intruder, don't tell them you're coming." Pentest or red team?

<details><summary>Reveal</summary>

**Red team.** The *objective* is testing the blue team's *detection and response* under realistic, stealthy conditions — not enumerating every vulnerability. A pentest is usually broader-and-noisier vulnerability discovery with the defenders aware. Red teaming prizes stealth and emulating a specific adversary's TTPs.
</details>

---

## 9.3 Reconnaissance & enumeration

📖 **Concept.** The more you know, the easier everything else. Two flavors:
- **Passive recon** — no direct contact with the target (OSINT): WHOIS, DNS records, certificate transparency logs, Google dorking, LinkedIn, Shodan, breached-credential databases, GitHub leaks. Invisible to the target.
- **Active recon** — directly probing: port scans, service/version detection, directory brute-forcing, subdomain enumeration.

**Enumeration** is the deep dive on what you found: service versions, users, shares, endpoints. *Enumeration is where most pentests are won* — the famous mantra is **"enumerate harder."**

🧪 **Try it.** The repo's `automated-recon.py` and `subdomain-enumerator.py` do passive/active recon. Run them against a domain **you own** and read what they surface about your own footprint.

> ⚠️ The repo's committed `recon_www.nkintteriors.com` output shows recon run against a real third-party domain — exactly what you should *not* do without authorization. Treat it as a lesson, and remove it.

---

## 9.4 Scanning & vulnerability analysis

📖 **Concept.**
- **Port/service scanning** — nmap is the universal tool; find open ports, identify services and versions. (The repo's threaded scanner is a learning-sized version.)
- **Vulnerability scanners** — Nessus, OpenVAS, Nuclei; match discovered software against known CVEs.
- **Validation** — scanners produce false positives; a professional *verifies* before reporting. Finding ≠ exploitable.

---

## 9.5 Exploitation

📖 **Concept.** Turning a weakness into access:
- **Public exploits** — Exploit-DB, Metasploit modules, GitHub PoCs (read them before running — some are backdoored).
- **Web exploitation** — the OWASP set from [Chapter 06](06-appsec.md), used offensively (SQLi → data/RCE, file upload → web shell, SSRF → cloud creds).
- **Service exploitation** — vulnerable versions of SMB, RDP, web apps, etc.
- **Password attacks** — brute force, spraying, cracking captured hashes (hashcat/John), credential stuffing.
- **Frameworks** — Metasploit for exploitation; Burp Suite for web.

> Exploitation is often the *shortest* phase. Recon, enumeration, and post-exploitation are where the real time goes.

---

## 9.6 Privilege escalation

📖 **Concept.** You rarely land as admin; you escalate.
- **Linux privesc** — SUID binaries (GTFOBins), sudo misconfigs, writable cron jobs, kernel exploits, PATH hijacking, capabilities. Enumerate with LinPEAS.
- **Windows privesc** — unquoted service paths, weak service permissions, token impersonation, misconfigured GPOs, credential harvesting. Enumerate with WinPEAS.

🧠 **Check yourself.** You find a script running as root every minute via cron, and you can write to that script. What happens next, and which Chapter 01 principle would have prevented it?

<details><summary>Reveal</summary>

You edit the script to add your own commands (e.g., a reverse shell or adding yourself to sudoers); within a minute it runs **as root** and you've escalated. The prevention is **least privilege** + correct file permissions — a root-run script must *not* be writable by lower-privileged users. Writable-by-all scripts running as root are a textbook privesc.
</details>

---

## 9.7 Active Directory attacks

📖 **Concept.** In enterprise networks, AD is the target. The signature techniques (all defensive knowledge):
- **Kerberoasting** — request service tickets (TGS) for accounts with SPNs and crack them offline for the service account password.
- **AS-REP Roasting** — crack accounts that don't require Kerberos pre-auth.
- **Pass-the-Hash (PtH)** — authenticate with an NTLM hash without knowing the password.
- **Pass-the-Ticket (PtT)** — reuse stolen Kerberos tickets.
- **DCSync** — impersonate a domain controller to pull all password hashes.
- **Golden/Silver Tickets** — forge Kerberos tickets with the krbtgt hash.
- **Delegation abuse** (unconstrained/constrained/RBCD).
- **BloodHound** — maps AD attack paths graphically ("who can reach Domain Admin?").

> **Why AD matters so much:** it centralizes identity, so one well-chosen escalation can mean *total* domain compromise. Defenses: tiered admin, LAPS, strong service-account passwords, Credential Guard, monitoring (Chapter 10).

---

## 9.8 Post-exploitation, persistence & C2

📖 **Concept.**
- **Post-exploitation** — situational awareness, looting credentials, pivoting deeper.
- **Lateral movement** — using access on one host to reach others (PtH, PsExec, WMI, SSH). (The repo's `lateral-movement.py` is a teaching example of SSH credential testing — authorized labs only.)
- **Pivoting** — tunneling through a compromised host to reach otherwise-unreachable networks.
- **Persistence** — maintaining access (scheduled tasks, services, registry run keys, SSH keys).
- **Command & Control (C2)** — the channel back to the attacker. Frameworks: Cobalt Strike, Sliver, Mythic, Metasploit. (The repo's `c2-server.py` is a *minimal* educational version.)

> ⚠️ C2 frameworks, persistence, and evasion are **dual-use**. They're legitimate for authorized red teaming and research; using them against systems you don't have permission for is a crime. This curriculum teaches them so defenders can detect them.

---

## 9.9 Evasion (for understanding detection)

📖 **Concept.** Attackers try to avoid AV/EDR and logging: obfuscation, living-off-the-land binaries (LOLBins), process injection, AMSI bypass, timestomping. You learn these to understand *what detections to build* (Chapter 10) — not to help real attackers. Detailed malware-development tradecraft is deliberately out of scope here; the concepts and detections are in.

---

## 9.10 Binary exploitation & reverse engineering

📖 **Concept.** The deep end — exploiting memory-corruption bugs in compiled programs:
- **Buffer overflow** — overflow a buffer to overwrite the return address and redirect execution (the repo's `exploit-framework.py` teaches the stages: fuzz → find offset → control EIP/RIP → shellcode).
- **Mitigations & bypasses** — DEP/NX, ASLR, stack canaries, PIE — and the techniques to defeat them (**ROP** — Return-Oriented Programming).
- **Heap exploitation, format-string bugs, use-after-free.**
- **Reverse engineering** — understanding compiled code with Ghidra/IDA/radare2; essential for exploit dev, malware analysis, and vulnerability research.

This is where OSED/OSEE-level skill lives; it's hard, deep, and highly valued.

---

## ✅ Chapter 09 checklist

- [ ] I will only test systems I own or am authorized (in writing) to test
- [ ] I can walk the engagement lifecycle and explain why the report is the product
- [ ] I can distinguish vuln assessment, pentest, red team, bug bounty, purple team
- [ ] I understand passive vs active recon and why "enumerate harder" matters
- [ ] I know the main exploitation and password-attack avenues
- [ ] I can describe Linux and Windows privilege-escalation vectors
- [ ] I can name the major AD attacks and why AD is the crown jewel
- [ ] I understand lateral movement, persistence, and C2 (and their dual-use nature)
- [ ] I grasp buffer overflows, mitigations, and ROP at a conceptual level

🔗 **Go deeper:** [TryHackMe](https://tryhackme.com/) · [HackTheBox](https://www.hackthebox.com/) · [PortSwigger Academy](https://portswigger.net/web-security) · [GTFOBins](https://gtfobins.github.io/) · [BloodHound](https://bloodhound.readthedocs.io/) · the repo's [phase2](../phase2-attackers-toolkit/) & [phase3](../phase3-professional/)

---

*Next: [Chapter 10 — Defensive Security →](10-defensive-security.md)*
