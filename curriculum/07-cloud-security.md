# 📖 Chapter 07 — Cloud & Container Security

> *Almost everything runs in the cloud now. The cloud isn't "someone else's computer" — it's a new operating model with its own security rules. The #1 cause of cloud breaches isn't exotic hacking; it's misconfiguration.*

[← Back to the map](README.md) · Prev: [06](06-appsec.md) · Next: [08 — Cryptography →](08-cryptography.md)

---

## 7.1 The shared responsibility model

📖 **Concept.** The foundational idea of cloud security: **the provider secures the cloud; you secure what you put *in* it.** Where the line falls depends on the service model:

| Model | Provider secures | You secure |
|-------|-----------------|------------|
| **IaaS** (VMs, e.g. EC2) | Physical, hypervisor, network | OS, apps, data, access, config |
| **PaaS** (managed DB, functions) | + OS and runtime | App, data, access, config |
| **SaaS** (Gmail, Salesforce) | + the app | Mostly just your data + access |

> **The most common cloud security mistake** is assuming "it's in the cloud, so the provider secures it." The provider secures *their* layer; your S3 bucket being public is *your* problem. Every cloud incident starts with "whose responsibility was that?"

🧠 **Check yourself.** You run a VM in AWS EC2 and forget to patch the OS; it gets exploited. Whose responsibility was the patch?

<details><summary>Reveal</summary>

**Yours.** EC2 is **IaaS** — AWS secures the hardware and hypervisor, but the *guest OS and everything above* is yours to patch and configure. If you'd used a managed PaaS database instead, the OS patching would've shifted to AWS. The service model literally determines who's to blame.
</details>

---

## 7.2 Cloud IAM — the real perimeter

📖 **Concept.** In the cloud, identity *is* the perimeter. Everything is an API call authorized by a policy. Key concepts:
- **Principals** — users, groups, roles, service accounts.
- **Policies** — JSON documents granting permissions; least privilege is everything here.
- **Roles & temporary credentials** — short-lived, assumable; far safer than long-lived keys.
- **Privilege escalation paths** — a principal with `iam:PassRole` or `iam:CreatePolicyVersion` can often escalate to admin. Tools like **PMapper**, **Pacu**, and **ScoutSuite** map these.

> **Overly permissive IAM is the cloud's version of the flat network.** One leaked access key with `*:*` permissions = total compromise. Scope everything tightly and prefer roles over static keys.

🎯 **Challenge.** Find and read AWS's managed `AdministratorAccess` policy JSON. Then explain why a dev with `iam:*` is nearly as dangerous as a full admin.

---

## 7.3 Misconfiguration — the #1 cloud risk

📖 **Concept.** Most cloud breaches are *configuration* failures, not zero-days:
- **Public storage buckets** (S3, Azure Blob, GCS) exposing data — the classic headline breach.
- **Open security groups** (0.0.0.0/0 on SSH/RDP/databases).
- **Unencrypted data** at rest, **public snapshots/AMIs**.
- **Disabled logging** (no CloudTrail = no forensics).
- **Hardcoded credentials** in code, env vars, or images.

> ⚠️ The repo contains `recon_www.nkintteriors.com` output — a reminder that *data left lying around* (in buckets, repos, or logs) is itself an exposure. Clean up artifacts.

---

## 7.4 The cloud security tooling landscape

📖 **Concept.** You'll hear a soup of acronyms — here's what each *category* does:

| Acronym | Full name | What it does |
|---------|-----------|-------------|
| **CSPM** | Cloud Security Posture Management | Finds misconfigurations across your cloud |
| **CWPP** | Cloud Workload Protection Platform | Protects VMs/containers/serverless at runtime |
| **CIEM** | Cloud Infrastructure Entitlement Management | Manages/right-sizes cloud *permissions* |
| **CNAPP** | Cloud-Native Application Protection Platform | The umbrella combining the above |
| **CASB** | Cloud Access Security Broker | Controls/monitors SaaS usage |

You don't need every tool — but you should recognize which problem each solves.

---

## 7.5 Container security (Docker)

📖 **Concept.** Containers package an app with its dependencies. Security surface:
- **Image security** — base images with CVEs, embedded secrets. Scan images (Trivy, Grype); use minimal base images (distroless, Alpine).
- **Isolation** — containers share the host kernel (unlike VMs), so a container escape = host compromise. Don't run as root inside containers; drop capabilities.
- **The docker socket** — mounting `/var/run/docker.sock` into a container is effectively root on the host. A classic escape.
- **Registry security** — sign images, control who can push/pull.

🧠 **Check yourself.** Why is "container escape" more serious than "escaping a process sandbox," and what makes containers weaker than VMs for isolation?

<details><summary>Reveal</summary>

Containers **share the host's kernel** — there's no hypervisor boundary like a VM has. A container escape (via a kernel bug, a misconfigured capability, or a mounted docker socket) lands the attacker directly on the *host*, often as root, and from there to *every other container* on that host. VMs virtualize hardware and have a much stronger boundary — which is why sensitive multi-tenant workloads sometimes use VMs or microVMs (Firecracker) instead of plain containers.
</details>

---

## 7.6 Kubernetes security

📖 **Concept.** Kubernetes (K8s) orchestrates containers at scale, and it's complex — complexity breeds misconfiguration. Key areas:
- **RBAC** — who can do what in the cluster (often dangerously permissive by default).
- **Network policies** — by default, all pods can talk to all pods (flat network again!). Lock it down.
- **Admission controllers / OPA/Gatekeeper / Kyverno** — enforce policy ("no privileged pods").
- **Secrets** — K8s secrets are only base64-encoded by default (not encrypted) — integrate a real secrets manager.
- **The API server & etcd** — the brain and the datastore; protect ruthlessly.
- **Pod Security Standards** — restrict privileged containers, host mounts, capabilities.

---

## 7.7 Serverless & Infrastructure as Code

📖 **Concept.**
- **Serverless (Lambda/Functions)** — no servers to patch, but new risks: over-permissioned function roles, event-data injection, dependency vulns, and SSRF reaching cloud metadata.
- **Infrastructure as Code (IaC)** — Terraform/CloudFormation define infra in code. *Scan it before deploy* (Checkov, tfsec, Terrascan) so you catch "this makes the bucket public" at the pull request, not after a breach. This is shift-left for infrastructure.

---

## 7.8 Cloud logging, monitoring & secrets

📖 **Concept.**
- **Logging** — CloudTrail (AWS), Activity Log (Azure), Cloud Audit Logs (GCP) record every API call. Without them, you're blind during an incident.
- **Threat detection** — GuardDuty, Microsoft Defender for Cloud, Security Command Center.
- **Secrets management** — KMS, Secrets Manager, HashiCorp Vault; encrypt data with customer-managed keys where it matters; rotate automatically.
- **The metadata endpoint** (`169.254.169.254`) — functions/instances fetch their credentials here; SSRF that reaches it steals those credentials. IMDSv2 mitigates this on AWS.

---

## ✅ Chapter 07 checklist

- [ ] I can explain the shared responsibility model and apply it to IaaS/PaaS/SaaS
- [ ] I understand why identity/IAM is the cloud perimeter and how keys get abused
- [ ] I can list the top cloud misconfigurations
- [ ] I can say what CSPM, CWPP, CIEM, CNAPP, and CASB each do
- [ ] I understand container isolation limits and the docker socket risk
- [ ] I know the main Kubernetes security concerns (RBAC, network policy, secrets)
- [ ] I understand serverless risks and IaC scanning
- [ ] I know why the metadata endpoint + SSRF is dangerous

🔗 **Go deeper:** [AWS Well-Architected Security Pillar](https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html) · [flaws.cloud](http://flaws.cloud/) (hands-on AWS CTF) · [Kubernetes Goat](https://madhuakula.com/kubernetes-goat/)

---

*Next: [Chapter 08 — Cryptography →](08-cryptography.md)*
