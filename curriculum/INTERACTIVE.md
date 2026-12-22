# 🧪 Interactive Labs, Challenges & Quiz Bank

> *Reading is not learning. This page is where you **prove** you understood the curriculum — with hands-on labs, CTF-style challenges, self-check quizzes, and "teach it back" prompts.*
>
> 👉 For a clickable, self-scoring version, open **[`quiz.html`](quiz.html)** in your browser (no server needed — just double-click it).

[← Back to the map](README.md)

---

## 🎯 How to actually learn this (the method)

1. **Read** a chapter.
2. **Do** its hands-on `🧪 Try it` boxes.
3. **Answer** the quiz questions below *before* revealing answers.
4. **Teach it back** — explain the concept out loud (or in a blog post) as if to a beginner. If you can't, you don't know it yet. This is the **Feynman technique** and it's the single highest-leverage study habit in this field.
5. **Build** something that uses the concept.

---

## 🔬 Hands-on labs by chapter

Each lab uses *only* things you own or deliberately vulnerable practice targets. ⚠️ Never point tools at systems without written permission.

### Lab 1 — Foundations (Ch.01)
- [ ] Pick any recent public breach. Write one paragraph mapping it to the **CIA triad** (what broke) and the **kill chain** (what stage the defenders could have stopped it).
- [ ] Do a **STRIDE** threat model of your own phone's lock screen.

### Lab 2 — Lab setup & Linux (Ch.05)
- [ ] Build the home lab from [phase1-foundation](../phase1-foundation/week1-4-lab-setup/) — Kali + a vulnerable target VM on a host-only network.
- [ ] Run `find / -perm -4000 -type f 2>/dev/null` and look up each SUID binary on [GTFOBins](https://gtfobins.github.io/).

### Lab 3 — Networking (Ch.04)
- [ ] Capture your own machine's traffic in Wireshark; find a DNS query and a TCP handshake.
- [ ] Run the repo's [threaded scanner](../phase1-foundation/week5-12-networking-python/network-scanner/threaded-scanner.py) against *your own* VM; correlate open ports with running services.

### Lab 4 — Cryptography (Ch.08)
- [ ] `echo -n "hello" | sha256sum` then change one letter — observe the avalanche effect.
- [ ] Decode a Base64 string and explain why that's not "decryption."
- [ ] Start the [Cryptopals](https://cryptopals.com/) Set 1.

### Lab 5 — Web / AppSec (Ch.06)
- [ ] Install **OWASP Juice Shop** (`docker run -p 3000:3000 bkimminich/juice-shop`) and solve the first 5 challenges.
- [ ] Do the free **PortSwigger Academy** SQL injection and XSS labs.
- [ ] Set up **DVWA** and work through each vuln at "low" then "medium."

### Lab 6 — Offensive (Ch.09)
- [ ] Complete the **TryHackMe** "Complete Beginner" path.
- [ ] Root your first **HackTheBox** / TryHackMe easy box and write a full report (recon → foothold → privesc → remediation).
- [ ] Build a small **Active Directory** lab and run **BloodHound** against it.

### Lab 7 — Defensive (Ch.10)
- [ ] Install Sysmon + Elastic/Security Onion; generate the port scan from Lab 3 and **write a detection** that catches it.
- [ ] Do a few **LetsDefend** / **Blue Team Labs Online** investigations.
- [ ] Plant a **honeytoken** (a fake AWS key via canarytokens.org) and trigger it.

### Lab 8 — Cloud (Ch.07)
- [ ] Play **flaws.cloud** (hands-on AWS misconfiguration CTF).
- [ ] Scan a Terraform file with **Checkov** and fix every finding.

### Lab 9 — AI security (Ch.11)
- [ ] Try the **Gandalf** prompt-injection game (lakera.ai/gandalf).
- [ ] Read the **OWASP Top 10 for LLMs** and map each to a Chapter 06 analog.

---

## 🧠 Quiz bank — answer before revealing

> 40 questions spanning the whole map. Score yourself; anything you miss, re-read that chapter.

<details><summary><b>Q1.</b> You can read a file but the system says you may not edit it. Which CIA property is the edit-block protecting?</summary>

**Integrity** — preventing unauthorized *modification*. (Reading = confidentiality; editing = integrity.)
</details>

<details><summary><b>Q2.</b> "We have a threat of SQL injection." What's wrong with that sentence?</summary>

SQL injection is a **vulnerability** (a weakness), not a threat. The *threat* is an attacker; the *risk* is likelihood × impact.
</details>

<details><summary><b>Q3.</b> Two passwords required to log in — is that MFA?</summary>

No. Both are "something you know" — same factor category. MFA needs *different* categories.
</details>

<details><summary><b>Q4.</b> Which is correct: OAuth 2.0 is an authentication protocol?</summary>

False. OAuth 2.0 is for **authorization** (delegated access). **OpenID Connect** adds authentication on top.
</details>

<details><summary><b>Q5.</b> Why is AES-ECB insecure despite AES being strong?</summary>

ECB encrypts identical plaintext blocks to identical ciphertext → patterns leak. The mode, not the cipher, is the problem.
</details>

<details><summary><b>Q6.</b> Base64 — encoding, encryption, or hashing?</summary>

**Encoding.** Reversible by anyone, no key, no security. Formatting only.
</details>

<details><summary><b>Q7.</b> A port scanner reports "open." What TCP event confirmed that?</summary>

A completed **three-way handshake** (SYN → SYN-ACK → ACK) — the service accepted the connection.
</details>

<details><summary><b>Q8.</b> IDOR belongs to which OWASP Top 10 category?</summary>

**Broken Access Control** (the #1 risk).
</details>

<details><summary><b>Q9.</b> CSRF vs SSRF in one word each?</summary>

CSRF = **browser** (victim's). SSRF = **server**.
</details>

<details><summary><b>Q10.</b> Your EC2 OS is unpatched and gets hacked. Provider or you?</summary>

**You** — IaaS shared responsibility.
</details>

<details><summary><b>Q11.</b> Nightly 2 AM backups, server dies at 4 PM — which metric governs the 14h data loss?</summary>

**RPO** (Recovery Point Objective).
</details>

<details><summary><b>Q12.</b> Ransomware is spreading. First action?</summary>

**Contain** (isolate), not restore. Containment precedes eradication/recovery; preserve evidence.
</details>

<details><summary><b>Q13.</b> Why do attackers dump LSASS?</summary>

It caches credentials (hashes/tickets) enabling Pass-the-Hash/Ticket and lateral movement.
</details>

<details><summary><b>Q14.</b> What makes prompt injection the same class as SQL injection?</summary>

Untrusted input mixed with trusted instructions; the interpreter can't separate data from commands.
</details>

<details><summary><b>Q15.</b> Why salt password hashes?</summary>

Unique per-password value → identical passwords differ, defeats rainbow tables and mass cracking.
</details>

<details><summary><b>Q16.</b> Signature vs anomaly detection — which catches novel attacks?</summary>

**Anomaly** (deviation from normal). Signatures only catch known patterns.
</details>

<details><summary><b>Q17.</b> Policy, standard, procedure, or guideline: "Passwords should preferably be long"?</summary>

**Guideline** (advisory wording). A standard says "must."
</details>

<details><summary><b>Q18.</b> RBAC vs ABAC — which decides by role, which by attributes/context?</summary>

RBAC = role; ABAC = attributes (user/resource/context).
</details>

<details><summary><b>Q19.</b> A SUID-root binary is exploitable. What's the risk?</summary>

Privilege escalation to root — it runs as the owner (root) regardless of who invokes it.
</details>

<details><summary><b>Q20.</b> Perfect Forward Secrecy protects against what?</summary>

Future theft of the server's private key decrypting *past* recorded sessions. Ephemeral keys prevent it.
</details>

<details><summary><b>Q21.</b> Which MITRE framework is the common red/blue language?</summary>

**MITRE ATT&CK.**
</details>

<details><summary><b>Q22.</b> Container escape is worse than a process sandbox escape because…?</summary>

Containers share the host **kernel** — escape lands on the host (and all its containers); no hypervisor boundary.
</details>

<details><summary><b>Q23.</b> The report or the shell — what does a pentest client pay for?</summary>

The **report** (actionable findings + remediation). The shell just proves it.
</details>

<details><summary><b>Q24.</b> "Free Airport WiFi" risk even with HTTPS?</summary>

Evil Twin / rogue AP can MITM, serve captive-portal lures, see metadata/DNS, and strip/trick where TLS isn't enforced.
</details>

<details><summary><b>Q25.</b> Kerberoasting targets what, and why offline?</summary>

Service accounts with SPNs; their TGS tickets are crackable **offline** without alerting the DC.
</details>

<details><summary><b>Q26.</b> BEC's single best control?</summary>

**Out-of-band verification** + dual authorization for payment changes.
</details>

<details><summary><b>Q27.</b> "Just learning" — is it a legal defense under the CFAA?</summary>

No. Unauthorized access is the offense regardless of intent.
</details>

<details><summary><b>Q28.</b> Compliance = security, true or false?</summary>

False. Compliance is a floor/checklist; you can be compliant and breached.
</details>

<details><summary><b>Q29.</b> CVE vs CWE?</summary>

CVE = a specific real vulnerability instance (CVE-YEAR-NUM). CWE = a weakness *category* (e.g., CWE-89 SQLi).
</details>

<details><summary><b>Q30.</b> Which hashing algorithms are right for passwords?</summary>

**Argon2** (best), scrypt, bcrypt — slow/memory-hard. Not MD5/SHA-256.
</details>

<details><summary><b>Q31.</b> DoH/DoT vs DNSSEC — which gives privacy, which integrity?</summary>

DoH/DoT = privacy (encryption). DNSSEC = integrity (signed records).
</details>

<details><summary><b>Q32.</b> Why segment networks?</summary>

Contain blast radius — stop lateral movement after one host is compromised.
</details>

<details><summary><b>Q33.</b> SAST vs DAST — which needs source code, which tests the running app?</summary>

SAST = source (static). DAST = running app (dynamic, from outside).
</details>

<details><summary><b>Q34.</b> Least privilege reduces what, in one phrase?</summary>

The **blast radius** of any compromise.
</details>

<details><summary><b>Q35.</b> Pyramid of Pain — detecting which indicator hurts attackers most?</summary>

**TTPs** (behavior) — expensive to change. Hashes/IPs are trivial to swap.
</details>

<details><summary><b>Q36.</b> OT/ICS flips the CIA priority to…?</summary>

**Availability** (and safety) first — you can't just patch/reboot a turbine.
</details>

<details><summary><b>Q37.</b> What is a honeytoken's superpower?</summary>

Near-zero false positives — nobody should ever touch it legitimately, so any hit is real.
</details>

<details><summary><b>Q38.</b> JWT `alg: none` attack?</summary>

Accepting an unsigned token as valid — the server skips signature verification.
</details>

<details><summary><b>Q39.</b> Fail-secure for a door badge reader means which state on power loss?</summary>

**Locked** (unless life-safety codes require fail-safe/unlocked for egress).
</details>

<details><summary><b>Q40.</b> One-sentence difference: red team vs penetration test?</summary>

Pentest = broad vulnerability discovery (defenders usually aware); red team = stealthy objective-based adversary emulation that tests *detection & response*.
</details>

---

## 🏁 Capstone challenges (prove mastery)

- [ ] **Full box report** — root an intentionally vulnerable box and deliver a professional report (exec summary, findings with CVSS, reproduction, remediation).
- [ ] **Build + break + fix** — write a tiny web app with a deliberate SQLi, exploit it, then fix it with parameterized queries. Document all three.
- [ ] **Detect your own attack** — run an attack in your lab, then build the SIEM detection that catches it (purple teaming solo).
- [ ] **Threat model a real system** — pick an app you use; produce a STRIDE model with mitigations.
- [ ] **Teach a chapter** — write a blog post or give a 10-minute talk on one chapter. Teaching is the final test.

---

## 📊 Track your progress

Tick boxes as you go, or use the repo's CLI:

```bash
cd cli-tool && pip install -e .
cybersec-odyssey progress show
```

Or open **[`quiz.html`](quiz.html)** for a self-scoring, progress-saving version in your browser.

---

*Back to [the map →](README.md)*
