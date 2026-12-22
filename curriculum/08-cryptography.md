# 📖 Chapter 08 — Cryptography

> *Cryptography is the math that makes confidentiality, integrity, and authenticity possible. You don't need to invent crypto (please don't), but you must understand it well enough to use it correctly — because 99% of crypto failures are misuse, not broken algorithms.*

[← Back to the map](README.md) · Prev: [07](07-cloud-security.md) · Next: [09 — Offensive Security →](09-offensive-security.md)

---

## 8.1 The three things people confuse: encoding vs encryption vs hashing

📖 **Concept.** Beginners (and surprisingly many developers) mix these up. They are *completely different*:

| Operation | Reversible? | Needs a key? | Purpose |
|-----------|-------------|--------------|---------|
| **Encoding** (Base64, URL, hex) | Yes, by anyone | No | *Formatting* data for transport. **Not security.** |
| **Encryption** | Yes, with the key | Yes | *Confidentiality* — keep data secret |
| **Hashing** | **No** (one-way) | No (but can add salt/key) | *Integrity / fingerprinting* |

> **The classic blunder:** "I Base64-encoded the password, so it's encrypted." No — Base64 is trivially reversible by anyone. Encoding provides *zero* security. If someone calls encoding "encryption" in an interview, that's an instant red flag.

🧠 **Check yourself.** You see `cGFzc3dvcmQ=` in a token. Is this protecting anything?

<details><summary>Reveal</summary>

No — that's **Base64 encoding** of the word `password` (decode it: `echo cGFzc3dvcmQ= | base64 -d`). Anyone can reverse it instantly. Base64 is used to *format* binary data as text, not to secure it. Finding "sensitive" data in Base64 is a common finding in pentests precisely because people mistake it for protection.
</details>

---

## 8.2 Symmetric encryption

📖 **Concept.** **Same key** encrypts and decrypts. Fast, used for bulk data.
- **AES** — the standard (128/192/256-bit keys). Essentially unbreakable when used correctly.
- **ChaCha20** — a fast modern stream cipher (great on mobile/no-AES-hardware).
- **Block vs stream** — block ciphers (AES) work on fixed-size blocks and need a **mode of operation**; stream ciphers produce a keystream.
- **Modes matter enormously:**
  - **ECB** — ❌ never use; identical plaintext blocks → identical ciphertext (the infamous "ECB penguin" image leak).
  - **CBC** — needs a random IV; vulnerable to padding oracle attacks if done wrong.
  - **GCM / AEAD** — ✅ provides both confidentiality *and* integrity (authenticated encryption). Prefer this.

**The hard problem:** how do two parties share the secret key safely? → asymmetric crypto.

🧠 **Check yourself.** Why is AES-ECB considered broken even though AES itself is strong?

<details><summary>Reveal</summary>

Because **ECB encrypts each block independently**, identical plaintext blocks produce identical ciphertext blocks — so patterns in the data *leak through* the encryption (you can literally see the outline of an image encrypted with ECB). The *algorithm* (AES) is fine; the *mode* (ECB) destroys security. This is the perfect example of "crypto failures are usually misuse, not broken math."
</details>

---

## 8.3 Asymmetric (public-key) encryption

📖 **Concept.** **A key pair:** a *public* key (share freely) and a *private* key (keep secret). What one locks, only the other unlocks.
- **Encrypt with the recipient's public key** → only their private key decrypts → *confidentiality*.
- **Sign with your private key** → anyone verifies with your public key → *authenticity + non-repudiation*.
- **Algorithms:** **RSA** (based on factoring large numbers), **ECC** (elliptic curves — same security, smaller keys, faster).
- **Diffie–Hellman (DH/ECDH)** — a *key exchange*: two parties derive a shared secret over a public channel without ever transmitting it. The basis of TLS session keys.

> **The hybrid reality:** asymmetric crypto is slow, so real systems (like TLS) use asymmetric crypto to *exchange a symmetric key*, then use fast symmetric crypto for the actual data. Best of both.

🎯 **Challenge.** Explain, in two sentences, how "sign with private, verify with public" gives you *non-repudiation* — and why that's different from encryption.

---

## 8.4 Hashing and message authentication

📖 **Concept.** A **hash** is a one-way fingerprint: any input → fixed-size output, infeasible to reverse or to find two inputs with the same hash (collision resistance).
- **General-purpose:** SHA-256, SHA-3. Use for integrity/fingerprints.
- **Password hashing:** **Argon2** (best), **scrypt**, **bcrypt** — deliberately *slow and memory-hard* to resist brute force. **Never** use fast hashes (MD5, SHA-256) for passwords. (The repo's `auth.py` does exactly the wrong thing — SHA-256, unsalted — as a teaching counterexample.)
- **MD5 / SHA-1** — broken for security (collisions); OK only for non-security checksums.
- **HMAC** — a keyed hash proving a message's *integrity and authenticity* (you need the key to forge it). Used in APIs and tokens.

🧠 **Check yourself.** Why do we *salt* password hashes, and what attack does it defeat?

<details><summary>Reveal</summary>

A **salt** is a unique random value stored with each password hash. It ensures two users with the same password get *different* hashes, which defeats **rainbow tables** (giant precomputed hash→password lookups) and prevents an attacker from cracking many accounts at once. Salting + a slow algorithm (bcrypt/Argon2) is the standard. A **pepper** (a secret kept separate from the DB) adds another layer.
</details>

---

## 8.5 PKI, certificates, and trust

📖 **Concept.** How does your browser *trust* that `https://bank.com` is really the bank? **Public Key Infrastructure (PKI):**
- A **certificate** (X.509) binds a public key to an identity (a domain) and is **signed by a Certificate Authority (CA)**.
- Your browser/OS ships with a list of **trusted root CAs**. A chain of signatures (root → intermediate → leaf) establishes trust.
- **Revocation** — CRLs and OCSP let a compromised cert be invalidated.
- **Certificate pinning** — an app hardcodes the expected cert/key to resist rogue CAs.

> **This is why that "Not Secure" / certificate warning matters** — it means the chain of trust broke (expired, self-signed, wrong domain, or an active MITM). Teaching users to click through warnings trains them to be MITM'd.

---

## 8.6 TLS — putting it all together

📖 **Concept.** TLS (the "S" in HTTPS) combines everything above. A simplified TLS 1.3 handshake:
1. Client says hello, offers cipher suites.
2. Server sends its **certificate** (proving identity via PKI).
3. They do a **Diffie–Hellman key exchange** to agree a shared secret (nobody on the wire can derive it).
4. They switch to **symmetric encryption (AES-GCM)** for the actual data.

Key properties:
- **Perfect Forward Secrecy (PFS)** — ephemeral DH keys mean that even if the server's private key leaks later, *past* sessions can't be decrypted. Huge.
- **Cipher suites** — the negotiated combination of algorithms; disable weak ones.
- TLS 1.3 removed many legacy footguns; 1.0/1.1 are deprecated.

🧠 **Check yourself.** If an attacker records all your encrypted TLS traffic today and steals the server's private key in a year, can they read today's traffic? (Assume modern TLS.)

<details><summary>Reveal</summary>

**No — thanks to Perfect Forward Secrecy.** Modern TLS uses *ephemeral* Diffie–Hellman keys that are discarded after each session, so the long-term server private key can't decrypt recorded sessions. (This is *not* true for old RSA key-exchange TLS, where stealing the private key unlocks all recorded past traffic — which is exactly why "harvest now, decrypt later" and PFS both matter.)
</details>

---

## 8.7 Key management — where crypto really fails

📖 **Concept.** The algorithms are strong; the *key handling* is where real systems break:
- **Key lifecycle** — generate, distribute, store, rotate, revoke, destroy.
- **HSMs** (Hardware Security Modules) — tamper-resistant hardware that performs crypto so keys never leave.
- **Never** hardcode keys in source/git; use a vault/KMS.
- **CSPRNG** — cryptographically secure randomness is essential; predictable "random" IVs/nonces/keys have broken real systems.
- **Nonce/IV reuse** — reusing a nonce in GCM or a keystream in a stream cipher can catastrophically leak plaintext/keys.

---

## 8.8 Applied crypto pitfalls (the greatest hits)

📖 **Concept.** The failures you'll actually see:
- ECB mode (pattern leakage)
- IV/nonce reuse
- Padding oracle attacks (CBC done wrong)
- Weak/predictable randomness
- Rolling your own crypto
- Using encryption where you needed a signature (or vice versa)
- Timing attacks (use constant-time comparisons for secrets)
- Downgrade attacks (forcing weak ciphers)

> **The golden rule:** *Don't roll your own crypto.* Use vetted libraries (libsodium, the platform's crypto) and well-studied constructions (AEAD, Argon2, TLS). Your job is correct *use*, not invention.

---

## 8.9 The frontier

📖 **Concept.** Where crypto is heading:
- **Post-Quantum Cryptography (PQC)** — quantum computers could break RSA/ECC; NIST has standardized quantum-resistant algorithms (ML-KEM/Kyber, ML-DSA/Dilithium). "Harvest now, decrypt later" makes this urgent for long-lived secrets.
- **Homomorphic encryption** — compute on encrypted data without decrypting it.
- **Zero-knowledge proofs** — prove you know something without revealing it (big in privacy and blockchain).
- **Secure multi-party computation**, **threshold cryptography**.

---

## ✅ Chapter 08 checklist

- [ ] I can clearly distinguish encoding, encryption, and hashing
- [ ] I understand symmetric crypto and why ECB is bad / AEAD is good
- [ ] I understand asymmetric crypto and the sign-vs-encrypt directions
- [ ] I know why we use hybrid encryption (asymmetric to exchange a symmetric key)
- [ ] I can explain salting, slow password hashes, and HMAC
- [ ] I understand PKI, certificates, CAs, and why cert warnings matter
- [ ] I can outline a TLS handshake and explain Perfect Forward Secrecy
- [ ] I know the main applied-crypto pitfalls and the "don't roll your own" rule
- [ ] I've heard of post-quantum crypto and why it matters now

🔗 **Go deeper:** [Cryptopals challenges](https://cryptopals.com/) (the best hands-on crypto learning) · [Crypto 101](https://www.crypto101.io/) · [Serious Cryptography (book)](https://nostarch.com/seriouscrypto)

---

*Next: [Chapter 09 — Offensive Security →](09-offensive-security.md)*
