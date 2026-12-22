// The Consultant's Arsenal — a curated, tiered catalog of the real tools of the trade.
// Tiers:  low = foundational/easy  |  med = daily-driver professional  |
//         high = advanced, needs skill  |  ultra = elite / red-team / heavy-authorization
// `runnable: true` means this app can execute it against an AUTHORIZED target (lab tools only).
// `cmd` is a copy-ready command template — {target} is replaced by what you type in the builder.
// You run `cmd` in YOUR OWN authorized environment/CLI. The web app never executes these for you.
// Use ANY of these only against systems you own or have explicit written permission to test.

export const TIERS = ["low", "med", "high", "ultra"];

export const PHASES = [
  "Recon & OSINT",
  "Scanning & Enum",
  "Web & API",
  "Network & AD",
  "Wireless",
  "Cloud & Container",
  "Exploitation",
  "Post-Ex & C2",
  "Mobile & Hardware",
  "Passwords & Cracking",
  "Reporting & GRC",
  "Defensive & Purple",
];

export const ARSENAL = [
  // ---------------- RECON & OSINT ----------------
  { name: "WHOIS / dig / host", tier: "low", phase: "Recon & OSINT", what: "Domain registration, DNS records, name resolution.", when: "First passive look at a target's footprint.", link: "https://linux.die.net/man/1/dig", cmd: "whois {target}; dig +nocmd {target} any +multiline +noall +answer" },
  { name: "theHarvester", tier: "low", phase: "Recon & OSINT", what: "Emails, subdomains, hosts from public sources.", when: "Early passive OSINT sweep.", link: "https://github.com/laramies/theHarvester", cmd: "theHarvester -d {target} -b all" },
  { name: "Subdomain Enumerator", tier: "low", phase: "Recon & OSINT", what: "This kit's built-in subdomain finder.", when: "Quick subdomain discovery in the lab.", link: "#", runnable: true, cmd: "python3 phase1-foundation/week13-24-web-recon/recon-tools/subdomain-enumerator.py {target}" },
  { name: "Automated Recon", tier: "low", phase: "Recon & OSINT", what: "This kit's WHOIS + DNS recon wrapper.", when: "One-shot passive recon in the lab.", link: "#", runnable: true, cmd: "python3 phase1-foundation/week13-24-web-recon/recon-tools/automated-recon.py {target}" },
  { name: "Amass", tier: "med", phase: "Recon & OSINT", what: "In-depth attack-surface mapping & subdomain enum.", when: "Serious external footprinting.", link: "https://github.com/owasp-amass/amass", cmd: "amass enum -d {target} -o amass_{target}.txt" },
  { name: "subfinder", tier: "med", phase: "Recon & OSINT", what: "Fast passive subdomain discovery.", when: "Pair with httpx/nuclei in a recon pipeline.", link: "https://github.com/projectdiscovery/subfinder", cmd: "subfinder -d {target} -all -o subs_{target}.txt" },
  { name: "Shodan / Censys", tier: "med", phase: "Recon & OSINT", what: "Internet-wide device & service search engines.", when: "Find exposed assets and services by org/IP.", link: "https://www.shodan.io/", cmd: "shodan host {target}   # or: shodan search 'hostname:{target}'" },
  { name: "SpiderFoot", tier: "high", phase: "Recon & OSINT", what: "Automated OSINT correlation across 200+ sources.", when: "Deep target-org intelligence gathering.", link: "https://github.com/smicallef/spiderfoot", cmd: "python3 sf.py -s {target} -u footprint,investigate" },
  { name: "Maltego", tier: "high", phase: "Recon & OSINT", what: "Link-analysis / entity graphing for OSINT.", when: "Mapping people/infra relationships visually.", link: "https://www.maltego.com/", cmd: "# GUI tool — start a graph, add a Domain entity: {target}, run transforms" },
  { name: "Sherlock", tier: "high", phase: "Recon & OSINT", what: "Hunt a username across social platforms.", when: "Authorized social-engineering recon.", link: "https://github.com/sherlock-project/sherlock", cmd: "sherlock {target}" },

  // ---------------- SCANNING & ENUM ----------------
  { name: "Network Scanner", tier: "low", phase: "Scanning & Enum", what: "This kit's threaded TCP port scanner.", when: "Fast port check against a lab host.", link: "#", runnable: true, cmd: "python3 phase1-foundation/week5-12-networking-python/network-scanner/threaded-scanner.py {target}" },
  { name: "Nmap", tier: "low", phase: "Scanning & Enum", what: "The port/service/OS scanner + NSE scripts.", when: "Every engagement. The universal scanner.", link: "https://nmap.org/", cmd: "nmap -sC -sV -p- -oA nmap_{target} {target}" },
  { name: "Masscan", tier: "med", phase: "Scanning & Enum", what: "Internet-scale asynchronous port scanner.", when: "Sweeping large IP ranges fast, then nmap the hits.", link: "https://github.com/robertdavidgraham/masscan", cmd: "masscan {target} -p1-65535 --rate 1000 -oL masscan_{target}.txt" },
  { name: "httpx", tier: "med", phase: "Scanning & Enum", what: "Fast HTTP probing/fingerprinting of hosts.", when: "Triaging live web services from a host list.", link: "https://github.com/projectdiscovery/httpx", cmd: "echo {target} | httpx -title -tech-detect -status-code" },
  { name: "Nuclei", tier: "high", phase: "Scanning & Enum", what: "Template-based vuln scanner (thousands of checks).", when: "Fast, current CVE/misconfig scanning at scale.", link: "https://github.com/projectdiscovery/nuclei", cmd: "nuclei -u https://{target} -severity critical,high" },
  { name: "Nessus / OpenVAS", tier: "high", phase: "Scanning & Enum", what: "Full enterprise vulnerability scanners.", when: "Authenticated vuln assessments & compliance scans.", link: "https://www.tenable.com/products/nessus", cmd: "# GUI/web tool — create a scan, set target: {target}, run an Advanced/Credentialed scan" },
  { name: "Packet Sniffer", tier: "med", phase: "Scanning & Enum", what: "This kit's scapy-based packet capture.", when: "Inspect lab traffic / demonstrate plaintext risk.", link: "#", runnable: true, cmd: "sudo python3 phase1-foundation/week5-12-networking-python/packet-sniffer/sniffer.py" },

  // ---------------- WEB & API ----------------
  { name: "SQL Injection Tester", tier: "low", phase: "Web & API", what: "This kit's SQLi probe.", when: "Teach/demonstrate SQLi on a lab app.", link: "#", runnable: true, cmd: "python3 phase2-attackers-toolkit/month7-9-web-security/sql-injection/sqli-tester.py {target}" },
  { name: "XSS Payload Generator", tier: "low", phase: "Web & API", what: "This kit's XSS payload builder.", when: "Generate test payloads for authorized web tests.", link: "#", runnable: true, cmd: "python3 phase2-attackers-toolkit/month7-9-web-security/xss/xss-generator.py -f json" },
  { name: "Burp Suite", tier: "med", phase: "Web & API", what: "The web proxy/scanner — the web pentester's IDE.", when: "Core of every web app engagement.", link: "https://portswigger.net/burp", cmd: "# GUI — set browser proxy to 127.0.0.1:8080, browse https://{target}, then Scan/Intruder/Repeater" },
  { name: "OWASP ZAP", tier: "low", phase: "Web & API", what: "Free web proxy/scanner.", when: "Budget/CI web scanning; learning the proxy workflow.", link: "https://www.zaproxy.org/", cmd: "zap.sh -cmd -quickurl https://{target} -quickout zap_{target}.html" },
  { name: "ffuf", tier: "med", phase: "Web & API", what: "Fast content & parameter fuzzing/brute-forcing.", when: "Finding hidden endpoints, params, vhosts.", link: "https://github.com/ffuf/ffuf", cmd: "ffuf -u https://{target}/FUZZ -w /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt" },
  { name: "sqlmap", tier: "high", phase: "Web & API", what: "Automated SQL injection detection & exploitation.", when: "Confirming/exploiting SQLi on authorized targets.", link: "https://sqlmap.org/", cmd: "sqlmap -u 'https://{target}/?id=1' --batch --level 3 --risk 2" },
  { name: "Nikto", tier: "med", phase: "Web & API", what: "Web server vuln scanner.", when: "Quick server misconfig/known-issue checks.", link: "https://github.com/sullo/nikto", cmd: "nikto -h https://{target}" },
  { name: "wpscan", tier: "med", phase: "Web & API", what: "WordPress security scanner.", when: "Assessing WordPress sites.", link: "https://wpscan.com/", cmd: "wpscan --url https://{target} --enumerate vp,vt,u" },
  { name: "mitmproxy", tier: "med", phase: "Web & API", what: "Interactive HTTPS proxy for API testing.", when: "REST/GraphQL API assessments.", link: "https://mitmproxy.org/", cmd: "mitmproxy --mode regular -p 8080   # point client at this proxy, then hit {target}" },
  { name: "Caido", tier: "high", phase: "Web & API", what: "Modern Burp-alternative web proxy.", when: "Fast, scriptable web testing workflows.", link: "https://caido.io/", cmd: "# GUI — proxy browser through Caido, intercept and replay requests to https://{target}" },

  // ---------------- NETWORK & AD ----------------
  { name: "NetExec (CrackMapExec)", tier: "high", phase: "Network & AD", what: "Swiss-army knife for AD/SMB/WinRM at scale.", when: "Spraying, enumeration, lateral movement in AD.", link: "https://github.com/Pennyw0rth/NetExec", cmd: "nxc smb {target} -u users.txt -p passwords.txt --continue-on-success" },
  { name: "Impacket", tier: "high", phase: "Network & AD", what: "Python classes for Windows protocols (SMB, Kerberos).", when: "secretsdump, psexec, Kerberoasting, relaying.", link: "https://github.com/fortra/impacket", cmd: "impacket-secretsdump DOMAIN/user:password@{target}" },
  { name: "BloodHound / SharpHound", tier: "high", phase: "Network & AD", what: "Graphs AD attack paths to Domain Admin.", when: "Every internal AD engagement.", link: "https://github.com/SpecterOps/BloodHound", cmd: "bloodhound-python -u user -p password -d {target} -c all -ns <DC-IP>" },
  { name: "Responder", tier: "high", phase: "Network & AD", what: "LLMNR/NBT-NS/mDNS poisoning & credential capture.", when: "Internal network credential harvesting (authorized).", link: "https://github.com/lgandx/Responder", cmd: "sudo responder -I eth0 -wd   # capture hashes on the authorized internal segment" },
  { name: "Certipy", tier: "ultra", phase: "Network & AD", what: "AD Certificate Services (ADCS) abuse toolkit.", when: "ESC1-ESC16 certificate-based escalation.", link: "https://github.com/ly4k/Certipy", cmd: "certipy find -u user@{target} -p password -dc-ip <DC-IP> -vulnerable" },
  { name: "Lateral Movement (SSH)", tier: "med", phase: "Network & AD", what: "This kit's SSH credential-test framework.", when: "Teach lateral movement in a lab.", link: "#", runnable: true, cmd: "python3 phase2-attackers-toolkit/month10-12-network-pentest/lateral-movement/lateral-movement.py {target}" },
  { name: "Wireshark / tshark", tier: "low", phase: "Network & AD", what: "The network protocol analyzer.", when: "Traffic analysis, forensics, debugging.", link: "https://www.wireshark.org/", cmd: "sudo tshark -i eth0 -f 'host {target}' -w capture_{target}.pcap" },
  { name: "Bettercap", tier: "high", phase: "Network & AD", what: "MITM / network attack framework.", when: "Authorized on-path attacks & recon.", link: "https://www.bettercap.org/", cmd: "sudo bettercap -iface eth0 -eval 'set arp.spoof.targets {target}; arp.spoof on; net.sniff on'" },

  // ---------------- WIRELESS ----------------
  { name: "Aircrack-ng", tier: "med", phase: "Wireless", what: "WEP/WPA capture & cracking suite.", when: "Authorized Wi-Fi assessments.", link: "https://www.aircrack-ng.org/", cmd: "airodump-ng wlan0mon --bssid {target} -w capture   # then: aircrack-ng -w wordlist capture-01.cap" },
  { name: "Kismet", tier: "med", phase: "Wireless", what: "Wireless detector/sniffer/IDS.", when: "Wireless surveys and rogue-AP detection.", link: "https://www.kismetwireless.net/", cmd: "sudo kismet -c wlan0   # web UI at http://localhost:2501" },
  { name: "WiFi Pineapple", tier: "high", phase: "Wireless", what: "Rogue-AP / evil-twin hardware platform.", when: "Authorized wireless & phishing-landing tests.", link: "https://shop.hak5.org/products/wifi-pineapple", cmd: "# Hardware device — configure SSID pool and campaigns in its web UI (authorized scope only)" },
  { name: "hcxdumptool + hashcat", tier: "high", phase: "Wireless", what: "PMKID capture → offline WPA cracking.", when: "Modern WPA2 handshake/PMKID attacks (authorized).", link: "https://github.com/ZerBea/hcxdumptool", cmd: "sudo hcxdumptool -i wlan0mon -o {target}.pcapng   # then hashcat -m 22000 {target}.pcapng wordlist" },

  // ---------------- CLOUD & CONTAINER ----------------
  { name: "ScoutSuite", tier: "med", phase: "Cloud & Container", what: "Multi-cloud security posture auditing.", when: "AWS/Azure/GCP config review (authorized).", link: "https://github.com/nccgroup/ScoutSuite", cmd: "scout aws --report-dir scout_{target}   # uses your authorized cloud credentials" },
  { name: "Prowler", tier: "med", phase: "Cloud & Container", what: "AWS/Azure/GCP CIS-benchmark & posture checks.", when: "Cloud compliance & misconfig assessments.", link: "https://github.com/prowler-cloud/prowler", cmd: "prowler aws --compliance cis_2.0_aws" },
  { name: "Pacu", tier: "high", phase: "Cloud & Container", what: "AWS exploitation framework.", when: "Authorized AWS attack-path testing.", link: "https://github.com/RhinoSecurityLabs/pacu", cmd: "pacu   # then: set_keys; run iam__enum_permissions; run iam__privesc_scan" },
  { name: "Trivy", tier: "low", phase: "Cloud & Container", what: "Container image / IaC / dependency scanner.", when: "Shift-left scanning in pipelines.", link: "https://github.com/aquasecurity/trivy", cmd: "trivy image {target}   # or: trivy fs ." },
  { name: "kube-bench", tier: "high", phase: "Cloud & Container", what: "Kubernetes CIS-benchmark checks.", when: "K8s cluster hardening assessments.", link: "https://github.com/aquasecurity/kube-bench", cmd: "kube-bench run --targets master,node" },
  { name: "Checkov", tier: "low", phase: "Cloud & Container", what: "Infrastructure-as-Code misconfig scanning.", when: "Catch bad Terraform before deploy.", link: "https://www.checkov.io/", cmd: "checkov -d .   # scan the current IaC directory" },

  // ---------------- EXPLOITATION ----------------
  { name: "Metasploit Framework", tier: "high", phase: "Exploitation", what: "The exploitation framework (modules, payloads).", when: "Validated exploitation & payload delivery (authorized).", link: "https://www.metasploit.com/", cmd: "msfconsole -q -x 'use <module>; set RHOSTS {target}; run'" },
  { name: "searchsploit / Exploit-DB", tier: "med", phase: "Exploitation", what: "Searchable archive of public exploits.", when: "Mapping a known version to a public PoC.", link: "https://www.exploit-db.com/", cmd: "searchsploit {target}" },
  { name: "Buffer Overflow Framework", tier: "high", phase: "Exploitation", what: "This kit's teaching exploit-dev scaffold.", when: "Learn stack overflow stages in the lab.", link: "#", runnable: true, cmd: "python3 phase3-professional/exploitation/buffer-overflow/exploit-framework.py {target}" },
  { name: "pwntools", tier: "high", phase: "Exploitation", what: "CTF/exploit-dev Python toolkit.", when: "Binary exploitation & scripting exploits.", link: "https://github.com/Gallopsled/pwntools", cmd: "python3 -c \"from pwn import *; r=remote('{target}', 1337); r.interactive()\"" },
  { name: "Ghidra", tier: "ultra", phase: "Exploitation", what: "Disassembler/decompiler for reverse engineering.", when: "Vuln research, malware analysis, exploit dev.", link: "https://ghidra-sre.org/", cmd: "ghidraRun   # import the target binary into a new project and analyze" },

  // ---------------- POST-EX & C2 ----------------
  { name: "C2 Server (educational)", tier: "med", phase: "Post-Ex & C2", what: "This kit's minimal teaching C2.", when: "Understand C2 concepts in a lab.", link: "#", runnable: true, cmd: "python3 phase3-professional/exploitation/c2-framework/c2-server.py" },
  { name: "Sliver", tier: "ultra", phase: "Post-Ex & C2", what: "Open-source adversary-emulation C2 framework.", when: "Authorized red-team operations.", link: "https://github.com/BishopFox/sliver", cmd: "sliver-server   # then: generate --mtls {target} --save implant" },
  { name: "Mythic", tier: "ultra", phase: "Post-Ex & C2", what: "Modular, multi-agent C2 platform.", when: "Advanced authorized red-team engagements.", link: "https://github.com/its-a-feature/Mythic", cmd: "sudo ./mythic-cli start   # web UI at https://127.0.0.1:7443" },
  { name: "Cobalt Strike", tier: "ultra", phase: "Post-Ex & C2", what: "Commercial adversary-simulation platform.", when: "Licensed, formally-authorized red teaming.", link: "https://www.cobaltstrike.com/", cmd: "./teamserver <team-server-ip> <password>   # licensed product; authorized engagements only" },
  { name: "Havoc", tier: "ultra", phase: "Post-Ex & C2", what: "Modern open-source C2 framework.", when: "Authorized red-team ops & detection building.", link: "https://github.com/HavocFramework/Havoc", cmd: "./havoc server --profile ./profiles/havoc.yaotl" },
  { name: "LinPEAS / WinPEAS", tier: "med", phase: "Post-Ex & C2", what: "Local privilege-escalation enumeration scripts.", when: "After a foothold, find the privesc path.", link: "https://github.com/peass-ng/PEASS-ng", cmd: "curl -L https://github.com/peass-ng/PEASS-ng/releases/latest/download/linpeas.sh | sh" },

  // ---------------- MOBILE & HARDWARE ----------------
  { name: "MobSF", tier: "med", phase: "Mobile & Hardware", what: "Mobile app static+dynamic analysis framework.", when: "Android/iOS app assessments.", link: "https://github.com/MobSF/Mobile-Security-Framework-MobSF", cmd: "docker run -it -p 8000:8000 opensecurity/mobile-security-framework-mobsf   # upload {target}.apk in the web UI" },
  { name: "Frida / Objection", tier: "high", phase: "Mobile & Hardware", what: "Runtime instrumentation & mobile pentest tooling.", when: "Bypassing pinning, hooking app internals (authorized).", link: "https://frida.re/", cmd: "objection -g {target} explore   # then: android sslpinning disable" },
  { name: "jadx", tier: "med", phase: "Mobile & Hardware", what: "APK decompilation to readable Java.", when: "Static analysis of Android apps.", link: "https://github.com/skylot/jadx", cmd: "jadx -d out_{target} {target}.apk" },
  { name: "binwalk", tier: "high", phase: "Mobile & Hardware", what: "Firmware extraction & analysis.", when: "IoT/embedded assessments (authorized).", link: "https://github.com/ReFirmLabs/binwalk", cmd: "binwalk -e {target}.bin" },

  // ---------------- PASSWORDS & CRACKING ----------------
  { name: "hashcat", tier: "high", phase: "Passwords & Cracking", what: "GPU-accelerated password-hash cracking.", when: "Cracking captured hashes (authorized).", link: "https://hashcat.net/hashcat/", cmd: "hashcat -m 0 -a 0 {target} /usr/share/wordlists/rockyou.txt   # -m = hash type" },
  { name: "John the Ripper", tier: "med", phase: "Passwords & Cracking", what: "Versatile password cracker.", when: "Cracking varied hash types.", link: "https://www.openwall.com/john/", cmd: "john --wordlist=/usr/share/wordlists/rockyou.txt {target}" },
  { name: "Hydra", tier: "med", phase: "Passwords & Cracking", what: "Online login brute-forcer.", when: "Authorized credential testing of services.", link: "https://github.com/vanhauser-thc/thc-hydra", cmd: "hydra -L users.txt -P passwords.txt {target} ssh" },
  { name: "SecLists", tier: "low", phase: "Passwords & Cracking", what: "The de-facto wordlists & payloads collection.", when: "Fuel for every fuzzer/brute-forcer.", link: "https://github.com/danielmiessler/SecLists", cmd: "git clone https://github.com/danielmiessler/SecLists /usr/share/seclists" },

  // ---------------- REPORTING & GRC ----------------
  { name: "SysReptor", tier: "med", phase: "Reporting & GRC", what: "Open-source pentest reporting platform.", when: "Turning findings into client-ready reports.", link: "https://github.com/Syslifters/sysreptor", cmd: "curl -s https://docs.sysreptor.com/install.sh | bash   # then open the web UI" },
  { name: "Dradis", tier: "high", phase: "Reporting & GRC", what: "Collaboration & reporting for engagements.", when: "Team engagements & repeatable reporting.", link: "https://dradisframework.com/", cmd: "docker run -p 3000:3000 dradis/dradis   # import tool output, write up findings" },
  { name: "CVSS Calculator", tier: "low", phase: "Reporting & GRC", what: "Standardized severity scoring.", when: "Rating every finding consistently.", link: "https://www.first.org/cvss/calculator/4.0", cmd: "# Open the FIRST CVSS 4.0 calculator and score each finding; paste the vector into your report" },
  { name: "Vanta / Drata", tier: "med", phase: "Reporting & GRC", what: "SOC 2 / ISO compliance automation.", when: "Compliance-readiness consulting engagements.", link: "https://www.vanta.com/", cmd: "# SaaS platforms — connect the client's cloud/HR/IdP and track control evidence" },

  // ---------------- DEFENSIVE & PURPLE ----------------
  { name: "Wazuh", tier: "med", phase: "Defensive & Purple", what: "Open-source SIEM/XDR.", when: "Blue-team monitoring & detection consulting.", link: "https://wazuh.com/", cmd: "curl -sO https://packages.wazuh.com/4.9/wazuh-install.sh && sudo bash wazuh-install.sh -a" },
  { name: "Security Onion", tier: "med", phase: "Defensive & Purple", what: "Network security monitoring distro.", when: "IDS/NSM deployments & threat hunting.", link: "https://securityonionsolutions.com/", cmd: "sudo so-setup   # run on the Security Onion ISO after install" },
  { name: "Atomic Red Team", tier: "high", phase: "Defensive & Purple", what: "ATT&CK-mapped detection tests.", when: "Purple-team detection validation.", link: "https://github.com/redcanaryco/atomic-red-team", cmd: "Invoke-AtomicTest {target}   # e.g. T1059.001  (PowerShell module, authorized hosts)" },
  { name: "Caldera", tier: "ultra", phase: "Defensive & Purple", what: "MITRE's automated adversary-emulation platform.", when: "Continuous authorized breach-&-attack simulation.", link: "https://github.com/mitre/caldera", cmd: "python3 server.py --insecure   # web UI at http://localhost:8888" },
  { name: "Sigma", tier: "med", phase: "Defensive & Purple", what: "Vendor-neutral detection rules → any SIEM.", when: "Detection engineering as code.", link: "https://github.com/SigmaHQ/sigma", cmd: "sigma convert -t elasticsearch -p ecs_windows {target}.yml" },
];
