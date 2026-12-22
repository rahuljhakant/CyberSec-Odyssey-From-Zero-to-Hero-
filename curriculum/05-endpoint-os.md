# 📖 Chapter 05 — Endpoint & Operating System Security

> *The endpoint — the laptop, server, or phone — is where humans and attackers actually touch the system. Most attacks eventually run code on an endpoint, which is why endpoint security and OS internals are foundational.*

[← Back to the map](README.md) · Prev: [04](04-network-security.md) · Next: [06 — AppSec →](06-appsec.md)

---

## 5.1 OS internals that security depends on

📖 **Concept.** You can't secure what you don't understand. The security-relevant building blocks of any OS:

- **Processes & threads** — running programs, each with its own memory space.
- **Memory & privilege rings** — the CPU separates *kernel mode* (ring 0, full power) from *user mode* (ring 3, restricted). Exploits often aim to jump from user to kernel.
- **System calls (syscalls)** — the gate through which user programs ask the kernel to do privileged things (open files, network). EDR tools hook syscalls to spot malicious behavior.
- **Users, groups, and permissions** — the OS's built-in access control.
- **The file system & the registry (Windows)** — where config and secrets live.

> **Why this matters:** privilege escalation (Chapter 09), malware, and EDR all operate at this level. "Ring 0" vs "ring 3" explains why kernel exploits are so prized and so dangerous.

---

## 5.2 Linux security

📖 **Concept.** Linux runs most servers and the cloud. Core security surface:

- **Permissions** — the `rwx` model for user/group/other; `chmod`/`chown`. **SUID/SGID** binaries run with the owner's privileges — a classic privilege-escalation hunting ground.
- **Users** — `root` is all-powerful; services should run as unprivileged users. `sudo` grants scoped elevation (and `/etc/sudoers` misconfigs are a common privesc).
- **Mandatory Access Control** — **SELinux** and **AppArmor** confine processes beyond standard permissions.
- **Auditing** — `auditd`, `/var/log/`, `journald`.
- **Hardening** — disable unused services, minimal packages, CIS benchmarks.

🧪 **Try it.** On a Linux box you own: `find / -perm -4000 -type f 2>/dev/null` lists SUID binaries. Look up which of them are known privesc vectors on GTFOBins.

🧠 **Check yourself.** A file is `-rwsr-xr-x root root`. What does the `s` mean and why is it security-relevant?

<details><summary>Reveal</summary>

The `s` in the owner's execute slot is the **SUID bit** — when any user runs this file, it executes *as root* (the owner), not as them. That's intentional for tools like `passwd`, but if a SUID binary has a flaw or can be abused, any user can escalate to root through it. SUID binaries are a top privilege-escalation target.
</details>

---

## 5.3 Windows security

📖 **Concept.** Windows dominates corporate desktops and Active Directory environments, so its security model is critical for both attack and defense:

- **UAC** (User Account Control) — prompts before elevation; a speed bump, not a security boundary (Microsoft's own stance).
- **LSASS** — the process that holds credentials in memory. **Dumping LSASS** (with Mimikatz) to steal password hashes/tickets is *the* iconic Windows attack.
- **SAM** — local account password hash database.
- **Registry** — hierarchical config store; persistence mechanisms (Run keys) and secrets hide here.
- **Group Policy (GPO)** — centralized config/security settings across a domain.
- **Tokens & SIDs** — access tokens carry your identity and privileges; token theft/impersonation is a privesc technique.
- **Microsoft Defender** / Credential Guard / Device Guard — built-in defenses.

🧠 **Check yourself.** Why do attackers target LSASS specifically?

<details><summary>Reveal</summary>

Because **LSASS caches credentials in memory** — password hashes, Kerberos tickets, sometimes plaintext. Dumping it hands the attacker credentials they can *reuse* (Pass-the-Hash, Pass-the-Ticket — Chapter 09) to move laterally without ever cracking a password. **Credential Guard** exists specifically to isolate LSASS secrets and blunt this.
</details>

---

## 5.4 macOS security (briefly)

📖 **Concept.** Growing in enterprises; its layered protections:
- **SIP** (System Integrity Protection) — protects system files even from root.
- **Gatekeeper + notarization** — only runs trusted, Apple-checked apps.
- **XProtect** — built-in malware signatures.
- **TCC** (Transparency, Consent, Control) — the "allow this app to access your camera/files" prompts.
- **FileVault** — full-disk encryption.

---

## 5.5 Endpoint protection: AV → EDR → XDR

📖 **Concept.** The evolution of endpoint defense:

- **Antivirus (AV)** — signature-based detection of known malware. Necessary but insufficient (useless against novel/fileless attacks).
- **EDR** (Endpoint Detection & Response) — records endpoint *behavior*, detects suspicious activity, enables investigation and remote response (isolate a host, kill a process). This is the modern baseline.
- **XDR** (Extended Detection & Response) — correlates across endpoint + network + cloud + email for a unified picture.
- **MDR** — EDR/XDR run *for you* as a managed service.

> **Why signatures aren't enough:** attackers use **fileless** techniques (living-off-the-land with PowerShell/WMI), packers, and polymorphism to dodge signatures. Behavior-based EDR catches "PowerShell spawned by Word, then connecting to the internet" even if the exact payload is brand new.

---

## 5.6 Malware — the families and how we analyze them

📖 **Concept.** Know the taxonomy:

| Type | What it does |
|------|-------------|
| **Virus** | Attaches to files, spreads when run |
| **Worm** | Self-propagates across networks (no user action) |
| **Trojan** | Disguised as legitimate software |
| **Ransomware** | Encrypts data, demands payment |
| **Spyware / Keylogger** | Steals info/keystrokes |
| **Rootkit** | Hides deep in the OS (sometimes kernel/firmware) |
| **Bootkit** | Infects the boot process |
| **RAT** | Remote Access Trojan — full remote control |
| **Botnet** | Network of compromised machines |
| **Fileless** | Runs in memory, leaves little on disk |
| **Logic bomb** | Triggers on a condition |

**Analysis approaches:**
- **Static analysis** — examine without running (strings, headers, disassembly).
- **Dynamic analysis** — run it in a **sandbox** and watch behavior.
- **Reverse engineering** — disassemble/decompile (Ghidra, IDA) to understand it fully.

⚠️ Analyze live malware **only in an isolated, snapshotted VM with no network (or a controlled one).**

🎯 **Challenge.** Explain the difference between a virus and a worm to a beginner, then name a famous historical example of each.

---

## 5.7 Patch & vulnerability management

📖 **Concept.** Most breaches exploit *known* vulnerabilities that simply weren't patched. A real program:
- Inventories all assets (you can't patch what you don't know you have).
- Scans for vulnerabilities (Nessus, OpenVAS, Qualys).
- *Prioritizes* (CVSS + exploitability + is it in CISA KEV + is it internet-facing).
- Patches on a schedule, with testing and rollback plans.
- Uses **compensating controls** when you can't patch (legacy systems).

---

## 5.8 Boot & hardware-rooted security

📖 **Concept.** Trust has to start somewhere physical:
- **Secure Boot** — only signed bootloaders/kernels run.
- **TPM** (Trusted Platform Module) — a chip storing keys and measurements; underpins disk encryption and attestation.
- **Measured boot / attestation** — proves the boot chain wasn't tampered with.
- **Firmware/UEFI security** — below the OS; bootkits and firmware implants are the stealthiest, hardest-to-remove threats.

---

## 5.9 Mobile endpoint management

📖 **Concept.** Phones are endpoints too:
- **MDM/UEM** — enforce policy, remote wipe, app control on managed devices.
- **BYOD** — balancing personal privacy with corporate control (containerization).
- Mobile OS security models themselves are in [Chapter 11](11-specialized-domains.md).

---

## ✅ Chapter 05 checklist

- [ ] I can explain kernel vs user mode and why syscalls matter to security
- [ ] I understand Linux permissions, SUID, sudo, and SELinux/AppArmor
- [ ] I know what LSASS, SAM, UAC, and GPO are and why LSASS is targeted
- [ ] I can explain AV vs EDR vs XDR and why signatures alone fail
- [ ] I can name the main malware types and the static/dynamic/RE analysis approaches
- [ ] I understand patch/vulnerability management and prioritization
- [ ] I know what Secure Boot and a TPM provide

🔗 **Go deeper:** [GTFOBins](https://gtfobins.github.io/) · [LOLBAS (Windows)](https://lolbas-project.github.io/) · [Ghidra](https://ghidra-sre.org/) · the repo's [Linux scripts](../phase1-foundation/week1-4-lab-setup/linux-scripts/)

---

*Next: [Chapter 06 — Application Security →](06-appsec.md)*
