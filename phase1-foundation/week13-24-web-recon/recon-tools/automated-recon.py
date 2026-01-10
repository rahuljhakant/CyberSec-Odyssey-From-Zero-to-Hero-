#!/usr/bin/env python3
"""
Automated Reconnaissance Script
Multi-tool reconnaissance script for web application security assessment
For educational purposes only - Only use on systems you own or have permission to test
"""

import os
import subprocess
import sys
import argparse
from datetime import datetime

class ReconTool:
    def __init__(self, domain, output_dir=None):
        self.domain = domain
        self.output_dir = output_dir or f"recon_{domain}_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        os.makedirs(self.output_dir, exist_ok=True)
        print(f"[*] Output directory: {self.output_dir}")
    
    def whois_lookup(self):
        """Perform WHOIS lookup"""
        print("[*] Performing WHOIS lookup...")
        try:
            result = subprocess.run(
                ["whois", self.domain],
                capture_output=True,
                text=True,
                timeout=30
            )
            output_file = os.path.join(self.output_dir, "whois.txt")
            with open(output_file, 'w') as f:
                f.write(result.stdout)
            print(f"[+] WHOIS data saved to {output_file}")
            return True
        except subprocess.TimeoutExpired:
            print("[!] WHOIS lookup timed out")
            return False
        except FileNotFoundError:
            print("[!] whois command not found. Install with: sudo apt install whois")
            return False
        except Exception as e:
            print(f"[!] WHOIS lookup failed: {e}")
            return False
    
    def subdomain_enumeration(self):
        """Enumerate subdomains using subfinder"""
        print("[*] Enumerating subdomains...")
        try:
            output_file = os.path.join(self.output_dir, "subdomains.txt")
            result = subprocess.run(
                ["subfinder", "-d", self.domain, "-o", output_file],
                capture_output=True,
                text=True,
                timeout=300
            )
            if os.path.exists(output_file):
                with open(output_file, 'r') as f:
                    count = len(f.readlines())
                print(f"[+] Found {count} subdomains. Saved to {output_file}")
            else:
                print("[!] Subfinder did not create output file")
            return True
        except FileNotFoundError:
            print("[!] subfinder not found. Install from: https://github.com/projectdiscovery/subfinder")
            print("[*] Alternative: Using manual DNS enumeration...")
            return self.dns_enumeration()
        except subprocess.TimeoutExpired:
            print("[!] Subdomain enumeration timed out")
            return False
        except Exception as e:
            print(f"[!] Subdomain enumeration failed: {e}")
            return False
    
    def dns_enumeration(self):
        """Manual DNS enumeration using dig/host"""
        print("[*] Performing DNS enumeration...")
        output_file = os.path.join(self.output_dir, "dns_info.txt")
        results = []
        
        try:
            # A record
            result = subprocess.run(
                ["dig", "+short", self.domain, "A"],
                capture_output=True,
                text=True,
                timeout=10
            )
            if result.stdout.strip():
                results.append(f"A Records:\n{result.stdout}\n")
            
            # MX records
            result = subprocess.run(
                ["dig", "+short", self.domain, "MX"],
                capture_output=True,
                text=True,
                timeout=10
            )
            if result.stdout.strip():
                results.append(f"MX Records:\n{result.stdout}\n")
            
            # NS records
            result = subprocess.run(
                ["dig", "+short", self.domain, "NS"],
                capture_output=True,
                text=True,
                timeout=10
            )
            if result.stdout.strip():
                results.append(f"NS Records:\n{result.stdout}\n")
            
            with open(output_file, 'w') as f:
                f.write('\n'.join(results))
            
            print(f"[+] DNS information saved to {output_file}")
            return True
        except FileNotFoundError:
            print("[!] dig command not found")
            return False
        except Exception as e:
            print(f"[!] DNS enumeration failed: {e}")
            return False
    
    def screenshotting(self):
        """Take screenshots of discovered subdomains using aquatone"""
        print("[*] Taking screenshots...")
        try:
            subdomains_file = os.path.join(self.output_dir, "subdomains.txt")
            if not os.path.exists(subdomains_file):
                print("[!] Subdomains file not found. Skipping screenshots.")
                return False
            
            aquatone_dir = os.path.join(self.output_dir, "aquatone")
            result = subprocess.run(
                ["aquatone", "-out", aquatone_dir, "-d", self.domain],
                capture_output=True,
                text=True,
                timeout=600
            )
            if os.path.exists(aquatone_dir):
                print(f"[+] Screenshots saved to {aquatone_dir}")
            else:
                print("[!] Aquatone did not create output directory")
            return True
        except FileNotFoundError:
            print("[!] aquatone not found. Install from: https://github.com/michenriksen/aquatone")
            return False
        except subprocess.TimeoutExpired:
            print("[!] Screenshotting timed out")
            return False
        except Exception as e:
            print(f"[!] Screenshotting failed: {e}")
            return False
    
    def port_scanning(self):
        """Perform port scanning on discovered hosts"""
        print("[*] Performing port scanning...")
        try:
            subdomains_file = os.path.join(self.output_dir, "subdomains.txt")
            if not os.path.exists(subdomains_file):
                print("[!] Subdomains file not found. Skipping port scan.")
                return False
            
            # Resolve main domain to IP
            result = subprocess.run(
                ["host", self.domain],
                capture_output=True,
                text=True,
                timeout=10
            )
            
            output_file = os.path.join(self.output_dir, "port_scan.txt")
            with open(output_file, 'w') as f:
                f.write(f"Port scan results for {self.domain}\n")
                f.write("=" * 50 + "\n")
                f.write(result.stdout)
            
            print(f"[+] Port scan results saved to {output_file}")
            print("[*] For detailed port scanning, use nmap manually:")
            print(f"    nmap -sV -p- {self.domain}")
            return True
        except FileNotFoundError:
            print("[!] host command not found")
            return False
        except Exception as e:
            print(f"[!] Port scanning failed: {e}")
            return False
    
    def run_all(self):
        """Run all reconnaissance tasks"""
        print(f"\n{'='*60}")
        print(f"[*] Starting reconnaissance on {self.domain}")
        print(f"{'='*60}\n")
        
        results = {
            'whois': self.whois_lookup(),
            'subdomains': self.subdomain_enumeration(),
            'screenshots': self.screenshotting(),
            'port_scan': self.port_scanning()
        }
        
        print(f"\n{'='*60}")
        print("[*] Reconnaissance complete!")
        print(f"{'='*60}")
        print(f"[*] Results saved to: {self.output_dir}")
        print(f"[*] Summary:")
        for task, success in results.items():
            status = "✓" if success else "✗"
            print(f"    {status} {task}")
        
        return results

def main():
    parser = argparse.ArgumentParser(
        description='Automated Reconnaissance Tool',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
WARNING: This tool is for educational purposes only.
Only use on systems you own or have explicit written permission to test.
Unauthorized reconnaissance is illegal.
        """
    )
    parser.add_argument('domain', help='Target domain to perform reconnaissance on')
    parser.add_argument('-o', '--output', help='Output directory for results')
    
    args = parser.parse_args()
    
    # Warning
    print("=" * 60)
    print("WARNING: RECONNAISSANCE TOOL")
    print("=" * 60)
    print("This tool is for EDUCATIONAL PURPOSES ONLY.")
    print("Only use on systems you OWN or have EXPLICIT PERMISSION to test.")
    print("Unauthorized reconnaissance is ILLEGAL.")
    print("=" * 60)
    print()
    
    recon = ReconTool(args.domain, args.output)
    recon.run_all()

if __name__ == "__main__":
    main()

