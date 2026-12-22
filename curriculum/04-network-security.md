# 📖 Chapter 04 — Network Security

> *Networks are how computers talk, so they're how attacks travel. Understanding packets and protocols is the single most transferable skill in security — it underpins offense, defense, cloud, and forensics alike.*

[← Back to the map](README.md) · Prev: [03](03-iam.md) · Next: [05 — Endpoint & OS →](05-endpoint-os.md)

---

## 4.1 The models: OSI and TCP/IP

📖 **Concept.** To reason about networks, we split them into layers. Each layer talks to its peer on the other machine and relies on the one below.

| OSI Layer | Name | What lives here | Example |
|-----------|------|-----------------|---------|
| 7 | Application | App protocols | HTTP, DNS, SMTP |
| 6 | Presentation | Encoding/encryption | TLS, JPEG |
| 5 | Session | Connections/sessions | — |
| 4 | Transport | End-to-end delivery | **TCP, UDP** |
| 3 | Network | Routing between networks | **IP, ICMP** |
| 2 | Data Link | Local addressing | **Ethernet, MAC, ARP** |
| 1 | Physical | Bits on wire/radio | cables, Wi-Fi |

> **Memory hook (7→1):** "**A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing." Attacks and defenses map to layers: ARP spoofing = L2, IP spoofing = L3, SYN floods = L4, SQLi = L7. Saying which layer a problem lives on instantly narrows the tools.

🧠 **Check yourself.** A firewall that only looks at source/destination IP and port operates at which layers? A WAF inspecting HTTP request bodies?

<details><summary>Reveal</summary>

- IP/port firewall = **Layers 3–4** (network/transport).
- WAF reading HTTP = **Layer 7** (application).

This is why you need *both*: a basic firewall can't see a SQL injection payload (it's L7 content), and a WAF isn't the right tool to block a raw port. Defense in depth across layers.
</details>

---

## 4.2 TCP, UDP, and the three-way handshake

📖 **Concept.**
- **TCP** — reliable, ordered, connection-oriented. Starts with the **three-way handshake**: `SYN → SYN-ACK → ACK`. Used when every byte must arrive (web, email, SSH).
- **UDP** — fast, connectionless, "fire and forget." No handshake, no guarantee. Used for speed (DNS, video, VoIP, games).

Understanding the handshake explains many attacks: a **SYN flood** sends SYNs but never completes the handshake, exhausting the server's connection table (a DoS). Port scanners (like the one in this repo) use the handshake to tell open from closed ports.

🧪 **Try it.** Run the repo's scanner against a host *you own*, then watch the handshake in Wireshark (`tcp.flags.syn==1`). Correlate "port open" with a completed handshake.

---

## 4.3 Core infrastructure protocols

📖 **Concept.** A few protocols make the internet work — and each has security implications:

- **IP** — addressing (IPv4 `192.168.1.1`, IPv6 `2001:db8::1`). **Subnetting** divides networks; **NAT** lets many private IPs share one public IP.
- **DNS** — turns `example.com` into an IP. Attacks: DNS spoofing/cache poisoning, DNS tunneling (exfil), subdomain takeover. Defenses: **DNSSEC** (signs records), **DoH/DoT** (encrypts DNS queries).
- **DHCP** — auto-assigns IP addresses. Attacks: rogue DHCP servers.
- **ARP** — maps IP → MAC on the local network. **ARP spoofing** is the classic man-in-the-middle technique (covered below).

🧠 **Check yourself.** Why is plain DNS a privacy and integrity problem, and what fixes each?

<details><summary>Reveal</summary>

Plain DNS is **unencrypted** (anyone on-path sees every site you look up → privacy) and **unauthenticated** (a response can be forged → integrity, enabling cache poisoning). **DoH/DoT** encrypt the queries (privacy); **DNSSEC** cryptographically signs records so forgeries are detected (integrity). They solve *different* problems — you may want both.
</details>

---

## 4.4 Firewalls — the layered gatekeepers

📖 **Concept.** Firewalls control what traffic is allowed. Generations:

- **Packet-filter** — allow/deny by IP/port/protocol. Stateless, fast, dumb.
- **Stateful** — tracks connection state (knows a response belongs to a request you made). The baseline today.
- **Next-Gen Firewall (NGFW)** — adds deep packet inspection, application awareness, IDS/IPS, TLS inspection.
- **WAF** (Web Application Firewall) — L7, specifically protects web apps from SQLi/XSS/etc. (ModSecurity, cloud WAFs).
- **Proxy firewall** — terminates and re-originates connections.

**Rule of thumb:** default-deny (block everything, allow what's needed) beats default-allow. Also filter *outbound* (egress) traffic, not just inbound — it catches malware beaconing to C2.

---

## 4.5 IDS/IPS and network monitoring

📖 **Concept.**
- **IDS** (Intrusion Detection System) — *detects* and alerts (passive).
- **IPS** (Intrusion Prevention System) — detects *and blocks* inline (active).
- Detection methods: **signature-based** (known bad patterns — like antivirus) vs **anomaly-based** (deviations from normal — catches novel attacks but more false positives).
- Tools: Snort, Suricata, Zeek (network analysis).

**False positives** (alert but benign) vs **false negatives** (missed real attack) is a constant tradeoff — tune aggressively and you drown in noise; tune loosely and you miss attacks.

---

## 4.6 Encryption in transit & VPNs

📖 **Concept.** Data on the wire must be protected from eavesdropping and tampering:

- **TLS** — secures HTTP (→HTTPS), email, etc. (Crypto details in [Chapter 08](08-cryptography.md).)
- **SSH** — secure remote shell and tunneling, replacing insecure Telnet/rlogin.
- **VPNs** — encrypted tunnels:
  - **IPsec** — network-layer, site-to-site and remote access.
  - **SSL/TLS VPN** — application-layer, browser-friendly.
  - **WireGuard** — modern, fast, simple, increasingly the default.

🧠 **Check yourself.** A VPN encrypts your traffic to the VPN server. Does using a commercial VPN make you "anonymous" or "secure" on the internet?

<details><summary>Reveal</summary>

**No, not by itself.** A VPN moves the trust from your ISP to the VPN provider (who can now see your traffic) and hides your IP from destination sites — useful for privacy on untrusted Wi-Fi. But the site you visit still uses HTTPS for actual content encryption, the VPN provider can log you, and your browser/account logins still identify you. "VPN = anonymity" is marketing, not reality.
</details>

---

## 4.7 Segmentation and zero-trust networking

📖 **Concept.** Don't build one big flat network — **segment** it so a breach in one area can't spread:

- **VLANs** — logical network separation.
- **DMZ** — a buffer zone for public-facing servers, isolated from the internal network.
- **Microsegmentation** — fine-grained, per-workload isolation (big in data centers/cloud).
- **Zero-Trust Network Access (ZTNA)** — replaces "trusted internal network" with per-request verification; **SASE** and **SD-WAN** are the cloud-era delivery models.
- **NAC** (Network Access Control) + **802.1X** — devices must authenticate before joining the network.

> **Why segmentation matters:** in flat networks, one compromised laptop → attacker pivots everywhere (see *lateral movement*, Chapter 09). Segmentation is how you contain the blast radius.

---

## 4.8 Wireless security

📖 **Concept.** Radio is inherently "broadcast to everyone nearby," so Wi-Fi needs strong crypto:

- **WEP** — broken, never use.
- **WPA2** — baseline; vulnerable to offline cracking of weak passphrases and the KRACK attack.
- **WPA3** — current standard; adds forward secrecy and protection against offline cracking (SAE).
- **Enterprise (802.1X/EAP)** — per-user credentials instead of one shared password.
- **Attacks:** Evil Twin (fake AP), deauth attacks, WPS PIN brute force, handshake capture + offline cracking.

🎯 **Challenge.** Explain to a non-technical friend why connecting to "Free Airport WiFi" is risky even when sites use HTTPS — and what an "Evil Twin" is.

---

## 4.9 The classic network attacks (defender's view)

📖 **Concept.** Know these so you can detect/prevent them:

- **Man-in-the-Middle (MITM)** — attacker sits between two parties. Enabled by ARP spoofing, rogue APs, DNS spoofing. Defeated by encryption + authentication (TLS, certificate pinning).
- **DoS / DDoS** — overwhelm a target. Mitigated by rate limiting, scrubbing services, anycast/CDN.
- **Packet sniffing** — reading traffic (trivial on unencrypted protocols; why the repo's packet sniffer finds creds on plaintext POP3/SMTP).
- **Spoofing** — forging source IP/MAC/email.

> ⚠️ The repo's `sniffer.py` and `email-sniffer.py` demonstrate *why* plaintext protocols are dangerous — run them **only on your own lab traffic**.

---

## ✅ Chapter 04 checklist

- [ ] I can list the OSI layers and map an attack to its layer
- [ ] I can explain the TCP three-way handshake and how scans/SYN floods use it
- [ ] I know what DNS/DHCP/ARP do and one attack against each
- [ ] I can distinguish packet-filter, stateful, NGFW, and WAF
- [ ] I can explain IDS vs IPS and signature vs anomaly detection
- [ ] I understand TLS/SSH/IPsec/WireGuard roles and VPN limits
- [ ] I can explain segmentation, DMZ, and zero-trust networking
- [ ] I know WPA2 vs WPA3 and the main Wi-Fi attacks
- [ ] I can describe MITM, DDoS, sniffing, and spoofing and their defenses

🔗 **Go deeper:** [Practical Networking](https://www.practicalnetworking.net/) · [Wireshark](https://www.wireshark.org/) · the repo's [networking labs](../phase1-foundation/week5-12-networking-python/)

---

*Next: [Chapter 05 — Endpoint & OS Security →](05-endpoint-os.md)*
