# 🗺️ The Complete Map of the Security Field

> **This is the "don't miss anything" document.** It lists *every* major domain, sub-domain, and discipline in information/cyber security, organized so you can see how the whole field fits together — then links to deep-dive chapters that explain each concept properly.
>
> Think of this page as the **table of contents for the entire profession**. No single person masters all of it. The point is to *see the whole map*, then choose where to go deep.

---

## 🧭 How to use this curriculum

This is designed to be **worked through, not just read**. Every chapter uses the same engagement system:

| Icon | Meaning | What you do |
|------|---------|-------------|
| 📖 | **Concept** | Read the plain-English explanation |
| 🧠 | **Check yourself** | Answer the question *before* revealing the answer |
| 🧪 | **Try it** | Run a command / build something hands-on |
| 🎯 | **Challenge** | A harder task to prove you understood |
| ⚠️ | **Danger / ethics** | Legal and safety boundaries — read these |
| 🔗 | **Go deeper** | External resource for mastery |

**Progress tracking:** every chapter ends with a checklist. Tick the boxes as you go. Use the CLI tool (`cybersec-odyssey progress`) or just edit the markdown — your call.

> 🧠 **Check yourself (before you start):** Can you name the difference between *information security*, *cybersecurity*, and *IT security*? Don't peek.
>
> <details><summary>Reveal answer</summary>
>
> - **Information security (InfoSec)** — the broadest: protecting *information* in any form (paper, spoken, digital) against loss of **C**onfidentiality, **I**ntegrity, **A**vailability.
> - **Cybersecurity** — the subset of InfoSec concerned with *digital* systems, networks, and data.
> - **IT security** — often used interchangeably with cybersecurity, but leans toward protecting an *organization's own* IT infrastructure (endpoints, servers, networks) operationally.
>
> They nest: IT security ⊂ Cybersecurity ⊂ Information security. Getting this right matters because job titles, certifications, and laws use these terms precisely.
> </details>

---

## 🌍 The 12 pillars of the security field

Everything in security fits into one of these twelve pillars. Each links to its deep-dive chapter.

| # | Pillar | One-line definition | Chapter |
|---|--------|---------------------|---------|
| 1 | **Foundations & Core Concepts** | The vocabulary, models, and mental frameworks everything else is built on | [01](01-foundations.md) |
| 2 | **Governance, Risk & Compliance (GRC)** | Running security as a business function: policy, risk, law, audit | [02](02-grc.md) |
| 3 | **Identity & Access Management (IAM)** | Proving *who* you are and controlling *what* you can do | [03](03-iam.md) |
| 4 | **Network Security** | Protecting data in motion and the infrastructure that carries it | [04](04-network-security.md) |
| 5 | **Endpoint & Operating System Security** | Hardening the devices people actually use | [05](05-endpoint-os.md) |
| 6 | **Application Security (AppSec)** | Building and testing software that resists attack | [06](06-appsec.md) |
| 7 | **Cloud & Container Security** | Securing AWS/Azure/GCP, Kubernetes, and serverless | [07](07-cloud-security.md) |
| 8 | **Cryptography** | The math that makes confidentiality and integrity possible | [08](08-cryptography.md) |
| 9 | **Offensive Security (Red Team)** | Attacking systems *with permission* to find weaknesses | [09](09-offensive-security.md) |
| 10 | **Defensive Security (Blue Team)** | Detecting, responding to, and recovering from attacks | [10](10-defensive-security.md) |
| 11 | **Specialized & Emerging Domains** | OT/ICS, IoT, mobile, automotive, AI/ML, quantum, and more | [11](11-specialized-domains.md) |
| 12 | **Human Factors & Careers** | Social engineering, awareness, ethics, and how to get hired | [12](12-human-and-career.md) |

---

## 📋 The master inventory — *everything*, listed

Below is the exhaustive list. If a topic exists in security, it's here. Each top-level item links to where it's explained.

<details open><summary><b>1. Foundations & Core Concepts</b> — <a href="01-foundations.md">deep dive →</a></summary>

- The CIA triad (Confidentiality, Integrity, Availability) and its extensions (Authenticity, Non-repudiation, the Parkerian Hexad)
- Threats, vulnerabilities, risk, exploits, and the relationships between them
- Threat actors (script kiddies, hacktivists, insiders, organized crime, APTs/nation-states)
- Attack surface, attack vectors, and the kill chain
- Defense in depth, zero trust, least privilege, separation of duties, fail-secure
- Security models (Bell–LaPadula, Biba, Clark–Wilson, Brewer–Nash)
- Risk concepts (threat × vulnerability × impact, likelihood, residual risk, risk appetite)
- The CVE / CWE / CVSS / CPE / CAPEC ecosystem
- MITRE ATT&CK, the Cyber Kill Chain, the Diamond Model, the Pyramid of Pain
- Security vs. privacy; safety vs. security
- Threat modeling (STRIDE, DREAD, PASTA, attack trees)

</details>

<details><summary><b>2. Governance, Risk & Compliance (GRC)</b> — <a href="02-grc.md">deep dive →</a></summary>

- Security governance, policies, standards, procedures, guidelines
- Risk management frameworks (NIST RMF, ISO 27005, FAIR)
- Compliance frameworks & standards: ISO/IEC 27001/27002, NIST CSF, NIST 800-53, SOC 2, PCI-DSS, HIPAA, GDPR, CCPA, FedRAMP, CIS Controls, COBIT, Essential Eight
- Audit (internal/external), evidence, controls (preventive/detective/corrective/compensating)
- Business continuity (BCP) & disaster recovery (DR), RTO/RPO
- Third-party / supply-chain / vendor risk management
- Data governance, classification, retention, and data loss prevention (DLP)
- Security awareness & training programs
- Cyber insurance, legal liability, regulatory reporting
- Privacy engineering and privacy law

</details>

<details><summary><b>3. Identity & Access Management (IAM)</b> — <a href="03-iam.md">deep dive →</a></summary>

- Identification, authentication, authorization, accounting (AAA)
- Authentication factors (knowledge, possession, inherence, location, behavior)
- Multi-factor authentication (MFA/2FA), passwordless, FIDO2/WebAuthn, passkeys
- Password security, hashing, salting, credential stuffing defense
- Single sign-on (SSO), federation, SAML, OAuth 2.0, OpenID Connect
- Directory services (Active Directory, LDAP, Entra ID/Azure AD)
- Access control models (DAC, MAC, RBAC, ABAC, PBAC)
- Privileged access management (PAM), just-in-time access
- Identity governance & administration (IGA), joiner/mover/leaver
- Kerberos, NTLM, and their attacks (covered in offensive too)
- Machine identity, secrets management, certificates

</details>

<details><summary><b>4. Network Security</b> — <a href="04-network-security.md">deep dive →</a></summary>

- OSI & TCP/IP models, packets, ports, protocols
- IP addressing, subnetting, NAT, DNS, DHCP, ARP
- Firewalls (packet-filter, stateful, next-gen/NGFW, WAF)
- IDS/IPS, network behavior analysis
- VPNs (IPsec, SSL/TLS, WireGuard), remote access
- Network segmentation, VLANs, microsegmentation, DMZ
- Secure protocols (TLS, SSH, HTTPS, DNSSEC, DoH/DoT)
- Wireless security (WPA2/3, WPS, Evil Twin, 802.1X)
- Network access control (NAC), 802.1X
- DDoS mitigation, traffic analysis, NetFlow
- Proxies, CDNs, load balancers as security controls
- SASE, SD-WAN, zero-trust network access (ZTNA)

</details>

<details><summary><b>5. Endpoint & OS Security</b> — <a href="05-endpoint-os.md">deep dive →</a></summary>

- OS internals relevant to security (processes, memory, privileges, syscalls)
- Linux hardening, permissions, SELinux/AppArmor, auditd
- Windows security (UAC, LSASS, SAM, registry, GPO, Defender)
- macOS security (SIP, Gatekeeper, XProtect, TCC)
- Endpoint protection: AV, EDR, XDR
- Patch & vulnerability management
- Host-based firewalls, application allowlisting
- Full-disk encryption (BitLocker, LUKS, FileVault)
- Mobile device management (MDM), BYOD
- Boot security (Secure Boot, TPM, measured boot), firmware/UEFI
- Malware families & analysis (static, dynamic, sandboxing)

</details>

<details><summary><b>6. Application Security (AppSec)</b> — <a href="06-appsec.md">deep dive →</a></summary>

- Secure SDLC, shift-left, DevSecOps
- OWASP Top 10 (web), OWASP API Top 10, OWASP Mobile Top 10
- Injection (SQL, NoSQL, command, LDAP, template/SSTI)
- XSS (reflected/stored/DOM), CSRF, SSRF, clickjacking
- Authentication & session flaws, broken access control, IDOR
- Deserialization, XXE, file-upload, path traversal
- Secrets in code, insecure dependencies, SCA
- Testing: SAST, DAST, IAST, fuzzing, manual code review
- Threat modeling for apps, security requirements
- API security (REST, GraphQL, gRPC), JWT pitfalls
- Software supply chain (SBOM, signing, SLSA), CI/CD security
- WAFs, RASP, content security policy (CSP)

</details>

<details><summary><b>7. Cloud & Container Security</b> — <a href="07-cloud-security.md">deep dive →</a></summary>

- Shared responsibility model
- IaaS/PaaS/SaaS security differences
- Cloud IAM, roles, policies, privilege escalation paths
- Misconfiguration (public buckets, open security groups) — the #1 cloud risk
- CSPM, CWPP, CNAPP, CIEM tooling categories
- Containers (Docker) & orchestration (Kubernetes) security
- Image scanning, admission control, runtime security, network policies
- Serverless (Lambda/Functions) security
- Infrastructure as Code (Terraform) scanning
- Secrets management in cloud (KMS, Vault, Secrets Manager)
- Logging/monitoring (CloudTrail, GuardDuty), multi-cloud

</details>

<details><summary><b>8. Cryptography</b> — <a href="08-cryptography.md">deep dive →</a></summary>

- Symmetric crypto (AES, ChaCha20, modes, block vs stream)
- Asymmetric crypto (RSA, ECC, Diffie–Hellman, key exchange)
- Hashing (SHA-2/3, bcrypt/scrypt/Argon2), MACs, HMAC
- Digital signatures, certificates, PKI, X.509, certificate authorities
- TLS handshake in depth, cipher suites, perfect forward secrecy
- Key management lifecycle, HSMs, key rotation
- Random number generation (CSPRNG), entropy
- Applied crypto pitfalls (ECB, IV reuse, padding oracles, nonce reuse)
- Encoding vs encryption vs hashing (the classic confusion)
- Post-quantum cryptography, homomorphic encryption, zero-knowledge proofs

</details>

<details><summary><b>9. Offensive Security (Red Team)</b> — <a href="09-offensive-security.md">deep dive →</a></summary>

- The engagement lifecycle: scoping → recon → scanning → exploitation → post-exploitation → reporting
- Penetration testing types (black/grey/white box; external/internal; web/network/wireless/physical/social)
- Reconnaissance (OSINT, passive/active), enumeration
- Vulnerability scanning & validation
- Exploitation (public exploits, Metasploit, manual)
- Web attacks (the OWASP set, applied offensively)
- Network attacks (MITM, relay, pivoting, lateral movement)
- Active Directory attacks (Kerberoasting, AS-REP, DCSync, Pass-the-Hash/Ticket, delegation abuse)
- Privilege escalation (Linux & Windows)
- Post-exploitation, persistence, C2 frameworks
- Evasion (AV/EDR bypass concepts — *defensive understanding*)
- Red teaming vs pentesting vs bug bounty vs purple teaming
- Exploit development & binary exploitation (buffer overflow, ROP, heap, format strings)
- Reverse engineering, malware development (for research)

</details>

<details><summary><b>10. Defensive Security (Blue Team)</b> — <a href="10-defensive-security.md">deep dive →</a></summary>

- Security Operations Center (SOC) tiers & workflow
- SIEM, log management, correlation, detection engineering
- Threat detection, use cases, Sigma rules, detection-as-code
- Incident response lifecycle (PICERL / NIST 800-61)
- Digital forensics (disk, memory, network, mobile), chain of custody
- Threat intelligence (strategic/operational/tactical, IOCs, TTPs)
- Threat hunting (hypothesis-driven, ATT&CK-aligned)
- Malware analysis & reverse engineering (defensive)
- Deception (honeypots, honeytokens, canaries)
- Vulnerability management programs
- Security orchestration & automation (SOAR)
- Purple teaming, detection validation, breach & attack simulation

</details>

<details><summary><b>11. Specialized & Emerging Domains</b> — <a href="11-specialized-domains.md">deep dive →</a></summary>

- OT / ICS / SCADA security (power, water, manufacturing)
- IoT & embedded security
- Mobile security (Android/iOS internals, app testing)
- Automotive & aviation security
- Medical device & healthcare security
- Hardware security (side channels, fault injection, chip security)
- AI/ML security (adversarial ML, prompt injection, model theft, data poisoning)
- Blockchain/smart-contract security
- Telecom/5G security
- Satellite/space systems security
- Physical security & its convergence with cyber
- Quantum-era security

</details>

<details><summary><b>12. Human Factors & Careers</b> — <a href="12-human-and-career.md">deep dive →</a></summary>

- Social engineering (phishing, vishing, smishing, pretexting, baiting, tailgating)
- Security awareness & culture
- Ethics, responsible disclosure, bug bounty etiquette, the law (CFAA, Computer Misuse Act, etc.)
- Career paths & role families (analyst, engineer, architect, tester, GRC, researcher, CISO)
- Certifications map (entry → expert) across every domain
- Building a lab, a portfolio, a brand
- Burnout, mental health, and sustainability in security

</details>

---

## ⚠️ The one rule that makes you a professional (not a criminal)

> **You may only attack systems you own or have *explicit, written* permission to test.**
>
> Every offensive technique in this curriculum is taught so you can *defend* against it and so you can test *authorized* targets. Running these tools against systems you don't own is a crime in nearly every country (CFAA in the US, Computer Misuse Act in the UK, IT Act in India, etc.) — regardless of intent. Chapter [12](12-human-and-career.md) covers the law in detail.

---

## 🗓️ Suggested paths through the map

You don't read 1→12 in order. Pick a path:

- **"I'm brand new"** → 01 → 04 → 05 → 03 → 08 → then choose offense (09) or defense (10)
- **"I want to be a pentester"** → 01 → 04 → 06 → 09 → 03 → 11(mobile/cloud)
- **"I want to be a SOC/blue teamer"** → 01 → 05 → 04 → 10 → 02
- **"I want cloud security"** → 01 → 04 → 06 → 07 → 03 → 02
- **"I want GRC / management"** → 01 → 02 → 03 → 12

---

## ✅ Master progress checklist

- [ ] I can draw the 12 pillars from memory
- [ ] I understand how threat, vulnerability, and risk relate
- [ ] I've chosen my path through the map
- [ ] I've read the ethics/law section before touching any offensive tool
- [ ] I've set up a lab (see [phase1-foundation](../phase1-foundation/))

---

*Next: [Chapter 01 — Foundations & Core Concepts →](01-foundations.md)*
