# 📖 Chapter 12 — Human Factors, Ethics & Careers

> *Technology is only half of security. The other half is people — the attacker's favorite target and the defender's greatest asset. This chapter also covers the law, ethics, and how to actually build a career.*

[← Back to the map](README.md) · Prev: [11](11-specialized-domains.md)

---

## 12.1 Social engineering — hacking the human

📖 **Concept.** Why pick a lock when you can ask someone to open the door? Social engineering exploits trust, authority, urgency, and helpfulness. The techniques:

| Technique | Channel / method |
|-----------|------------------|
| **Phishing** | Mass deceptive emails |
| **Spear phishing** | Targeted, personalized phishing |
| **Whaling** | Phishing aimed at executives |
| **Vishing** | Voice/phone |
| **Smishing** | SMS |
| **Pretexting** | Inventing a believable scenario ("I'm from IT…") |
| **Baiting** | Leaving infected USB drives / lures |
| **Quid pro quo** | Offering something in exchange |
| **Tailgating / piggybacking** | Following someone through a secure door |
| **Business Email Compromise (BEC)** | Impersonating a trusted party to redirect payments — one of the costliest attack types |

**The psychological levers** (Cialdini): authority, urgency, scarcity, social proof, liking, reciprocity, commitment. Attackers press these on purpose.

🧠 **Check yourself.** An email from "the CEO" demands an urgent, secret wire transfer before a deadline. Which levers are being pulled, and what single control defeats most BEC?

<details><summary>Reveal</summary>

**Authority** (CEO), **urgency** (deadline), and **secrecy** (bypasses normal checks). The single most effective control is **out-of-band verification** — confirm the request through a *different, known channel* (call the CEO on a known number), plus a policy that payment changes always require dual authorization. Technology (SPF/DKIM/DMARC, banners) helps, but process + verification defeats BEC.
</details>

---

## 12.2 Security awareness & culture

📖 **Concept.** People aren't the "weakest link" by nature — they're *untrained* and often *set up to fail*. Good programs:
- Teach by *doing* (simulated phishing with coaching, not punishment).
- Make the secure path the *easy* path (password managers, SSO, MFA).
- Build a **blameless** culture where people *report* mistakes fast instead of hiding them.
- Measure behavior change, not just "training completed."

> **A blame culture is a security risk:** if reporting a click gets you fired, people hide incidents, and hidden incidents are the ones that become breaches.

---

## 12.3 Ethics & the law — the line you never cross

📖 **Concept.** This is the most important page in the whole curriculum.

**The core laws (illustrative — know your own jurisdiction):**
- **USA — Computer Fraud and Abuse Act (CFAA):** criminalizes unauthorized access. Intent to "just learn" is *not* a defense.
- **UK — Computer Misuse Act 1990.**
- **India — Information Technology Act, 2000 (esp. §43, §66).**
- **EU — directives on attacks against information systems; plus GDPR for data.**
- Many countries have equivalents; accessing systems across borders can trigger *multiple* jurisdictions.

**Professional ethics:**
- **Authorization first, always.** Written scope before you touch anything.
- **Responsible / coordinated disclosure** — report vulnerabilities privately to the owner, give reasonable time to fix, then (optionally) publish. Don't drop 0-days on production systems.
- **Bug bounty etiquette** — stay in scope, don't exfiltrate real user data, don't test with DoS unless allowed, report clearly.
- **Stay in scope and minimize harm** — prove risk without causing damage; don't pivot beyond what's authorized.
- **Confidentiality** — client data and findings are not yours to share.

> ⚠️ **Applied to this repo:** the offensive tools here are for *authorized labs and targets you own*. The committed recon output against a real third-party domain is exactly the kind of thing that, done without permission, violates the laws above. Learn the tools; respect the line.

🧠 **Check yourself.** You find a serious SQL injection in a company's public site that has *no* bug-bounty program. What's the ethical path?

<details><summary>Reveal</summary>

**Coordinated disclosure, carefully.** You did *not* have authorization to test, so even finding it is legally gray — stop immediately, don't extract data, don't keep probing. Report it privately and professionally to the company (security@ or a known contact / a CERT), describe it responsibly, and don't publish until it's fixed (or follow a recognized disclosure-timeline norm). Do **not** demand payment (that reads as extortion) and do **not** post it publicly first. When in doubt, route through a national CERT.
</details>

---

## 12.4 Career paths & role families

📖 **Concept.** "Cybersecurity" is dozens of distinct jobs. The main families:

- **Operations / Blue** — SOC Analyst (T1–T3), Incident Responder, DFIR, Threat Hunter, Detection Engineer.
- **Offensive / Red** — Penetration Tester, Red Teamer, Bug Bounty Hunter, Exploit Developer, Vulnerability Researcher.
- **Engineering / Architecture** — Security Engineer, Security Architect, Cloud Security Engineer, DevSecOps, IAM Engineer.
- **AppSec / Product** — Application Security Engineer, Product Security, Secure Code Reviewer.
- **GRC / Management** — GRC Analyst, Risk Analyst, Auditor, Compliance, Privacy, CISO.
- **Specialist** — OT/ICS, Malware Analyst, Reverse Engineer, Forensic Examiner, Threat Intel Analyst, AI Security.

> **You don't start at the top.** Most careers begin in **SOC analyst, IT/helpdesk, sysadmin, or junior pentest** roles, then specialize. A strong IT foundation (networking, OS, scripting) accelerates everything.

---

## 12.5 The certification map

📖 **Concept.** Certs don't replace skill, but they open doors (and some are HR filters). A rough ladder by domain:

| Level | General | Offensive | Defensive | Cloud | GRC |
|-------|---------|-----------|-----------|-------|-----|
| **Entry** | CompTIA Security+, Google Cyber Cert | eJPT, PNPT, PJPT | CompTIA CySA+, BTL1 | — | — |
| **Intermediate** | CompTIA CySA+ | OSCP, PNPT, CRTP | GCIH, GCFA, BTL2 | AWS/Azure/GCP Security | ISACA CRISC |
| **Advanced** | CISSP (broad/management) | OSEP, OSWE, CRTO, GXPN | GCTI, GNFA, GREM | CCSP | CISA, CISM |
| **Expert** | — | OSEE | — | — | — |

> **Practical > paper.** For hands-on roles, the OffSec (OSCP…) and GIAC certs that require *doing* carry the most weight. CISSP is the management/breadth benchmark (and needs 5 years' experience). Don't collect certs for their own sake — match them to the job you want.

🎯 **Challenge.** Pick your target role from 12.4. Write down (a) one entry cert, (b) one lab platform to grind, and (c) one project you'll build to prove the skill.

---

## 12.6 Building a lab, a portfolio, and a brand

📖 **Concept.** You get hired on *demonstrated* skill. Build:
- **A home lab** — VMs, a vulnerable network, a small AD domain. (This repo's [phase1 lab setup](../phase1-foundation/week1-4-lab-setup/) is a starting point.)
- **A portfolio** — write-ups of boxes you've rooted, tools you've built, CTF solutions, a blog. Public proof beats claims.
- **A presence** — contribute to open source, write, speak, engage with the community (responsibly).
- **CTFs** — competitive, addictive, and a superb way to learn breadth fast.

---

## 12.7 Sustainability — the part nobody mentions

📖 **Concept.** Security has high burnout: always-on threats, on-call, alert fatigue, impostor syndrome in a field that's impossible to fully "know." Protect yourself:
- You will *never* learn all of it — nobody has. Depth in a few areas + breadth across the map (this curriculum!) is the realistic goal.
- Pace over intensity (the README says it: *2 hours daily for 2 years beats 8 hours for 2 months then burnout*).
- Community and mentorship matter. Ask for help; it's not weakness.

---

## ✅ Chapter 12 checklist

- [ ] I can name the main social-engineering techniques and the psychological levers
- [ ] I understand out-of-band verification and why it defeats BEC
- [ ] I can explain why a blameless reporting culture improves security
- [ ] I know the key computer-crime laws and that "just learning" isn't a legal defense
- [ ] I understand responsible/coordinated disclosure and bug-bounty etiquette
- [ ] I can name the major career families and typical entry points
- [ ] I've mapped a target role → cert → lab → portfolio project
- [ ] I have a plan to learn sustainably without burning out

🔗 **Go deeper:** [SANS Reading Room](https://www.sans.org/white-papers/) · [Krebs on Security](https://krebsonsecurity.com/) · [r/cybersecurity wiki](https://www.reddit.com/r/cybersecurity/wiki/) · the [certification roadmap](https://pauljerimy.com/security-certification-roadmap/)

---

*You've reached the end of the map. Back to [the overview →](README.md) · Try the [interactive labs & quiz →](INTERACTIVE.md)*
