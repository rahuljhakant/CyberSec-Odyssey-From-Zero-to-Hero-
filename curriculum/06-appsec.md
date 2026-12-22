# 📖 Chapter 06 — Application Security (AppSec)

> *Software runs the world, and software has bugs. AppSec is about building software that resists attack and finding the flaws before attackers do. This is the single largest source of real-world breaches and the richest area for pentesters and bug bounty hunters.*

[← Back to the map](README.md) · Prev: [05](05-endpoint-os.md) · Next: [07 — Cloud Security →](07-cloud-security.md)

---

## 6.1 Secure SDLC, shift-left, and DevSecOps

📖 **Concept.** The cheapest bug to fix is one you never ship. **Shift-left** means moving security *earlier* in the software development lifecycle (SDLC): requirements → design → code → test → deploy → operate. A bug caught at design costs pennies; the same bug in production costs a breach.

**DevSecOps** bakes security *into* the CI/CD pipeline — automated scans on every commit, security as code, fast feedback to developers. Security stops being a gate at the end and becomes a continuous property.

> **The core mindset:** developers aren't the enemy. AppSec succeeds by giving developers fast, actionable feedback and secure defaults — not by blocking releases with a 200-page PDF.

---

## 6.2 The OWASP Top 10 — the canon

📖 **Concept.** OWASP's Top 10 is the industry's shared list of the most critical web risks. Learn every one; they're interview staples and real-world killers. (2021 edition categories, with the perennial classics:)

1. **Broken Access Control** — users doing things they shouldn't (IDOR, privilege escalation, forced browsing). *The #1 risk.*
2. **Cryptographic Failures** — weak/missing encryption, secrets exposed.
3. **Injection** — untrusted input treated as code (SQLi, command injection, LDAP, **SSTI**).
4. **Insecure Design** — flaws baked into the architecture, not just the code.
5. **Security Misconfiguration** — default creds, verbose errors, open cloud buckets.
6. **Vulnerable & Outdated Components** — using libraries with known CVEs (Log4Shell!).
7. **Identification & Authentication Failures** — weak login, session handling.
8. **Software & Data Integrity Failures** — insecure deserialization, unverified updates, CI/CD tampering.
9. **Security Logging & Monitoring Failures** — can't detect what you don't log.
10. **Server-Side Request Forgery (SSRF)** — tricking the server into making requests (huge in cloud — hitting metadata endpoints).

There are sibling lists: **OWASP API Security Top 10** and **OWASP Mobile Top 10**.

---

## 6.3 Injection — the family explained

📖 **Concept.** Injection happens when **untrusted input crosses into an interpreter** (SQL engine, shell, template). The root cause is always the same: *mixing data with code.*

- **SQL Injection (SQLi)** — input alters a database query. `' OR '1'='1` is the canonical example. Variants: in-band, blind (boolean/time-based), out-of-band.
- **Command Injection** — input reaches a shell: `; rm -rf /`.
- **LDAP / NoSQL / XPath injection** — same idea, different interpreter.
- **SSTI** (Server-Side Template Injection) — input evaluated by a template engine → often full RCE.

**The universal fix:** *separate code from data.* Use **parameterized queries / prepared statements** (not string concatenation), safe APIs, and input validation as defense-in-depth (allowlist, not blocklist). Output encoding handles the display side.

> ⚠️ The repo's `sqli-tester.py` demonstrates *detecting* SQLi against **authorized** targets. The fix in the app is always parameterized queries.

🧠 **Check yourself.** Why does `"SELECT * FROM users WHERE name = '" + input + "'"` break, and how does a parameterized query fix it?

<details><summary>Reveal</summary>

String concatenation lets input like `' OR '1'='1` *become part of the SQL command* — the quote closes the string and the rest is executed as logic. A **parameterized query** sends the SQL structure and the data *separately* to the database, so the input is only ever treated as a *value*, never as SQL syntax. The injection becomes literally impossible, not just filtered.
</details>

---

## 6.4 Cross-Site Scripting (XSS) and friends

📖 **Concept.** **XSS** = injecting JavaScript that runs in *another user's* browser, in the context of the vulnerable site. Types:

- **Reflected** — payload in the request is echoed back immediately (via a crafted link).
- **Stored/Persistent** — payload saved on the server (a comment) and served to every viewer. Worst kind.
- **DOM-based** — the vulnerability is in client-side JS handling of input.

**Impact:** stealing session cookies, keylogging, defacement, performing actions as the victim. **Fixes:** context-aware output **encoding**, a strong **Content Security Policy (CSP)**, `HttpOnly` cookies, and frameworks that auto-escape.

**Related client-side attacks:**
- **CSRF** (Cross-Site Request Forgery) — tricking a logged-in user's browser into making an unwanted request. Fix: anti-CSRF tokens, SameSite cookies.
- **SSRF** — server-side, tricking the *server* into making requests (not the browser). Fix: allowlist outbound destinations, block metadata IPs.
- **Clickjacking** — invisible iframes tricking clicks. Fix: `X-Frame-Options`/CSP `frame-ancestors`.

🧠 **Check yourself.** CSRF and SSRF sound similar — what's the fundamental difference?

<details><summary>Reveal</summary>

**CSRF** abuses the *victim's browser* (and its cookies) to make requests to a site the user is logged into. **SSRF** abuses the *server* to make requests to places the attacker couldn't reach directly (internal services, cloud metadata at `169.254.169.254`). Client-side vs server-side is the key axis — and SSRF is especially devastating in cloud environments.
</details>

---

## 6.5 The rest of the web-vuln zoo

📖 **Concept.** Beyond injection/XSS, know these:
- **IDOR / Broken Access Control** — `/account?id=123` → change to `124` and see someone else's data.
- **Insecure Deserialization** — untrusted serialized objects → RCE.
- **XXE** (XML External Entity) — malicious XML reads server files or triggers SSRF.
- **Path Traversal** — `../../etc/passwd` escapes the intended directory.
- **File Upload flaws** — uploading a web shell.
- **Open Redirect** — abused in phishing.
- **Business logic flaws** — the app works "correctly" but the *logic* is exploitable (buy an item for -1 quantity to get a refund). Scanners can't find these; humans must.

---

## 6.6 APIs, JWTs, and modern attack surface

📖 **Concept.** Apps are increasingly APIs (REST, GraphQL, gRPC). API-specific risks (OWASP API Top 10):
- **Broken Object-Level Authorization (BOLA)** — the API version of IDOR; the #1 API risk.
- **Broken authentication**, excessive data exposure, mass assignment, lack of rate limiting.
- **GraphQL** — introspection leaks the schema; deeply nested queries cause DoS.

**JWT (JSON Web Token) pitfalls** — a favorite interview/CTF topic:
- `alg: none` attack (accepting unsigned tokens).
- Algorithm confusion (RS256 → HS256, signing with the public key).
- Weak signing secrets (brute-forceable HS256).
- Not checking expiry/claims.

---

## 6.7 How we test applications

📖 **Concept.** The testing toolkit:

| Method | What it is | Strength | Weakness |
|--------|-----------|----------|----------|
| **SAST** | Static analysis of source code | Finds bugs early, full coverage | False positives, no runtime context |
| **DAST** | Testing the running app from outside | Real behavior, few false positives | Only finds reachable paths, late |
| **IAST** | Instrumented runtime analysis | Combines both | Setup complexity |
| **SCA** | Scans dependencies for known CVEs | Catches Log4Shell-type issues | Only known vulns |
| **Fuzzing** | Throwing malformed input to find crashes | Finds weird edge cases | Needs tooling/time |
| **Manual pentest / code review** | Humans | Finds logic flaws machines can't | Expensive, doesn't scale |

> **Nothing replaces a human for business-logic flaws.** Automated tools find the known patterns; creativity finds the rest.

🧪 **Try it.** Install OWASP **Juice Shop** (a deliberately vulnerable app) and solve the first few challenges. It's the best hands-on AppSec playground.

---

## 6.8 Software supply chain & CI/CD security

📖 **Concept.** You don't just write code — you assemble it from thousands of dependencies and ship it through pipelines. Both are attack surface:
- **SCA + SBOM** — know every component (Software Bill of Materials) and its vulnerabilities.
- **Dependency confusion / typosquatting** — malicious packages impersonating real ones.
- **Code signing & SLSA** — provenance and integrity of build artifacts.
- **CI/CD security** — pipeline secrets, poisoned build steps, overly permissive runners (a top emerging risk).

---

## 6.9 Defensive building blocks

📖 **Concept.** What secure apps actually do:
- Input validation (allowlist) + output encoding.
- Parameterized queries everywhere.
- Secure session management, `HttpOnly`+`Secure`+`SameSite` cookies.
- **CSP**, security headers (HSTS, `X-Content-Type-Options`).
- Secrets in a vault, never in code or git (see the repo's own weak `auth.py` as a cautionary tale).
- **WAF** (detection/mitigation) and **RASP** (in-app runtime protection) as extra layers, not substitutes for secure code.

---

## ✅ Chapter 06 checklist

- [ ] I can explain shift-left and DevSecOps
- [ ] I can name all OWASP Top 10 categories and give an example of each
- [ ] I understand injection's root cause and why parameterized queries fix it
- [ ] I can distinguish reflected/stored/DOM XSS and CSRF vs SSRF
- [ ] I can explain IDOR/BOLA, deserialization, XXE, path traversal
- [ ] I know the main JWT attacks
- [ ] I can compare SAST, DAST, IAST, SCA, fuzzing, and manual testing
- [ ] I understand supply-chain and CI/CD risks
- [ ] I've tried a deliberately-vulnerable app (Juice Shop / DVWA)

🔗 **Go deeper:** [PortSwigger Web Security Academy](https://portswigger.net/web-security) (free, world-class) · [OWASP Top 10](https://owasp.org/Top10/) · [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/)

---

*Next: [Chapter 07 — Cloud & Container Security →](07-cloud-security.md)*
