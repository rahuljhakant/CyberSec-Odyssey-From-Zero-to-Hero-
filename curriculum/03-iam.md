# 📖 Chapter 03 — Identity & Access Management (IAM)

> *Identity is the new perimeter. In a cloud, work-from-anywhere world, the firewall matters less and "who are you and what can you do?" matters most. Most modern breaches are really identity breaches.*

[← Back to the map](README.md) · Prev: [02](02-grc.md) · Next: [04 — Network Security →](04-network-security.md)

---

## 3.1 AAA — the four jobs of IAM

📖 **Concept.** IAM does four things, often called **AAA** (the first A is implicit):

1. **Identification** — you *claim* an identity ("I'm alice").
2. **Authentication** — you *prove* it (password, token, fingerprint).
3. **Authorization** — the system decides *what you're allowed to do*.
4. **Accounting / Auditing** — the system *records* what you did.

> **The classic confusion:** *Authentication* (AuthN) = "who are you?" *Authorization* (AuthZ) = "what can you do?" You authenticate *once*, then get authorized for *many* actions. Mixing these up causes real vulnerabilities (e.g., checking login but not checking permissions → broken access control).

🧠 **Check yourself.** You log into a banking app, then try to view *someone else's* account by changing the URL. Login worked but you see their data. Which of the four A's failed?

<details><summary>Reveal</summary>

**Authorization.** You *authenticated* fine (you proved you're you), but the system failed to *authorize* — it didn't check that *this* account belongs to *you*. This exact bug is **IDOR** (Insecure Direct Object Reference), one of the most common real-world web flaws.
</details>

---

## 3.2 Authentication factors

📖 **Concept.** Factors are *categories* of proof:

- **Something you know** — password, PIN, security question.
- **Something you have** — phone, hardware token, smart card.
- **Something you are** — biometrics (fingerprint, face, iris).
- **Somewhere you are** — location/geofencing.
- **Something you do** — behavioral (typing rhythm, gait).

**Multi-factor authentication (MFA)** means using factors from *different categories*. Two passwords is **not** MFA (same category). Password + SMS code *is* (know + have).

> **Not all MFA is equal.** SMS codes can be SIM-swapped or phished. App-based TOTP is better. **FIDO2/WebAuthn hardware keys and passkeys** are phishing-*resistant* because they cryptographically bind to the real site — this is the gold standard.

🧠 **Check yourself.** A site asks for your password *and* your mother's maiden name. Is that MFA?

<details><summary>Reveal</summary>

**No.** Both are "something you know" — same factor category. A phisher who tricks you once gets both. Real MFA requires a *second category* (a device, a biometric). This is a common way sites create a false sense of security.
</details>

---

## 3.3 How passwords are actually stored (and attacked)

📖 **Concept.** Passwords should *never* be stored in plaintext or even encrypted — they're **hashed** (one-way). Key ideas:

- **Hashing** turns a password into a fixed fingerprint that can't be reversed. On login, you hash the input and compare.
- **Salt** — a unique random value added per-password, so identical passwords hash differently and precomputed **rainbow tables** are useless.
- **Pepper** — a secret added to all passwords, stored separately from the database.
- Use **slow, memory-hard hashes** designed for passwords: **Argon2** (best), **scrypt**, **bcrypt**. *Never* plain SHA-256/MD5 for passwords — they're too fast to brute-force.

> ⚠️ The sample `auth.py` in *this very repo* uses plain SHA-256 with no salt and returns a fake token — that's a teaching example of **what not to do in production.** See [Chapter 06](06-appsec.md) and [Chapter 08](08-cryptography.md).

**Attacks you're defending against:** brute force, dictionary attacks, **credential stuffing** (reusing leaked passwords from other breaches), and password spraying (one common password against many accounts).

🧪 **Try it.** Hash the word `password` with both `echo -n password | sha256sum` and a bcrypt tool. Notice SHA-256 is instant (bad for passwords) and look up how long bcrypt deliberately takes.

---

## 3.4 SSO, federation, and the protocols

📖 **Concept.** Logging in separately to 50 apps is unmanageable, so we use **Single Sign-On (SSO)** — authenticate once, access many. This requires **federation** — trusting an identity provider (IdP) across organizational boundaries. The protocols:

- **SAML 2.0** — XML-based; dominant in *enterprise* SSO (your work apps). The IdP sends a signed "assertion" to the app (Service Provider).
- **OAuth 2.0** — an *authorization* framework ("let this app access my Google Drive"). It's about *delegated access*, NOT authentication — a crucial distinction.
- **OpenID Connect (OIDC)** — a thin *authentication* layer built *on top of* OAuth 2.0. This is what "Log in with Google" actually uses.

> **The #1 OAuth misconception:** OAuth 2.0 by itself does *not* log you in — it grants an app permission to act on your behalf. OIDC adds the "who you are" identity token on top. Confusing these causes real security bugs.

🧠 **Check yourself.** "Log in with GitHub" on a third-party site — which protocol family is doing the *authentication*?

<details><summary>Reveal</summary>

**OpenID Connect (OIDC)**, which rides on OAuth 2.0. OAuth handles the delegated-access/token mechanics; OIDC's *ID token* is what actually tells the site "this is user X." If a site built login on raw OAuth without OIDC, it risks classic auth bugs.
</details>

---

## 3.5 Directory services & the Windows world

📖 **Concept.** Large orgs centralize identity in a **directory**:

- **Active Directory (AD)** — Microsoft's on-prem directory; organizes users, computers, groups into domains/forests. Uses **Kerberos** and (legacy) **NTLM** for authentication.
- **LDAP** — the protocol for querying directories.
- **Entra ID (Azure AD)** — Microsoft's *cloud* identity service.

AD is *the* crown jewel in most enterprise networks — compromise it and you own everything. That's why AD attacks (Kerberoasting, Pass-the-Hash, DCSync — see [Chapter 09](09-offensive-security.md)) are a huge part of pentesting.

---

## 3.6 Access control models

📖 **Concept.** *How* does the system decide what you can access?

| Model | How access is decided | Example |
|-------|----------------------|---------|
| **DAC** (Discretionary) | The resource *owner* grants access | File permissions you set on your own docs |
| **MAC** (Mandatory) | A central policy / labels enforce it; users can't override | Military classification (Top Secret) |
| **RBAC** (Role-Based) | Access tied to your *role/job* | "Accountants can read the ledger" |
| **ABAC** (Attribute-Based) | Rules over *attributes* (user, resource, context) | "Allow if dept=HR AND time=business-hours AND device=managed" |
| **PBAC/ReBAC** | Policy/relationship-based | "You can edit docs you *own* or that are shared with you" |

RBAC is the workhorse of enterprises; ABAC is more flexible and increasingly used in cloud/zero-trust.

🎯 **Challenge.** Design roles for a small hospital's record system: who are the roles, and what can each read/write? Where would RBAC alone be too coarse (needing ABAC)?

---

## 3.7 Privileged access & identity governance

📖 **Concept.**
- **PAM** (Privileged Access Management) — special handling for admin/root accounts: vaulting credentials, session recording, **just-in-time (JIT)** elevation (you get admin for 30 minutes, then it's revoked).
- **IGA** (Identity Governance & Administration) — the lifecycle: **joiner** (new hire gets right access), **mover** (role change updates access), **leaver** (departure revokes everything). Orphaned accounts of ex-employees are a classic breach vector.
- **Secrets management** — machines need identities too; store API keys/passwords in a vault (HashiCorp Vault, cloud KMS), never in code.

🧠 **Check yourself.** An employee moves from Sales to Finance but keeps *both* sets of access for two years. What IAM failure is this, and what principle does it violate?

<details><summary>Reveal</summary>

A **"mover" process failure** in identity governance — access accumulated instead of being updated. It violates **least privilege** (Chapter 01) and creates "privilege creep." Over time, long-tenured employees often end up with dangerous access no one remembers granting. Regular **access reviews/recertification** catch this.
</details>

---

## ✅ Chapter 03 checklist

- [ ] I can define identification, authentication, authorization, accounting
- [ ] I can explain the difference between AuthN and AuthZ with a breach example
- [ ] I can list the authentication factor categories and say what makes real MFA
- [ ] I know why we salt+slow-hash passwords and which algorithms to use
- [ ] I can explain SAML vs OAuth vs OIDC and the OAuth-isn't-login gotcha
- [ ] I know what AD, LDAP, and Entra ID are
- [ ] I can distinguish DAC, MAC, RBAC, ABAC
- [ ] I understand PAM, JIT, and the joiner/mover/leaver lifecycle

🔗 **Go deeper:** [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) · [OAuth 2.0 simplified](https://aaronparecki.com/oauth-2-simplified/)

---

*Next: [Chapter 04 — Network Security →](04-network-security.md)*
