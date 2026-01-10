#!/usr/bin/env python3
"""
Subdomain Enumerator
Enumerates subdomains using multiple techniques
For educational purposes only
"""

import requests
import dns.resolver
import sys
import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed

class SubdomainEnumerator:
    def __init__(self, domain, wordlist=None):
        self.domain = domain
        self.wordlist = wordlist or self.get_default_wordlist()
        self.found_subdomains = []
    
    def get_default_wordlist(self):
        """Default common subdomain wordlist"""
        return [
            'www', 'mail', 'ftp', 'localhost', 'webmail', 'smtp', 'pop', 'ns1',
            'webdisk', 'ns2', 'cpanel', 'whm', 'autodiscover', 'autoconfig',
            'm', 'imap', 'test', 'ns', 'blog', 'pop3', 'dev', 'www2', 'admin',
            'exchange', 'vpn', 'ns3', 'mail2', 'new', 'mysql', 'old', 'lists',
            'support', 'mobile', 'mx', 'static', 'docs', 'beta', 'web2', 'www1',
            'api', 'secure', 'demo', 'cp', 'calendar', 'wiki', 'gw', 'ns4',
            'www3', 'ftp2', 'mail1', 'sites', 'proxy', 'api2', 'blog2', 'vps',
            'ns5', 'shop', 'test2', 'mx1', 'chat', 'ns6', 'wwww', 'panel',
            'srv', 'www4', 'smtp2', 'mail3', 'mx2', 'i', 'server', 'mx3',
            'co', 'email', 'owa', 'biz', 'www5', 'git', 'portal', 'live',
            'ad', 'adfs', 'app', 'archive', 'backup', 'cdn', 'cloud', 'db',
            'dns', 'download', 'files', 'forum', 'help', 'host', 'img', 'img2',
            'info', 'internal', 'irc', 'jabber', 'ldap', 'local', 'media',
            'news', 'ns0', 'ns7', 'ns8', 'ns9', 'online', 'owa2', 'photo',
            'photos', 'pic', 'pics', 'pop3', 'remote', 'search', 'secure2',
            'share', 'site', 'smtp3', 'sql', 'ssh', 'ssl', 'status', 'store',
            'stream', 'svn', 'telnet', 'test3', 'video', 'videos', 'vpn2',
            'web', 'webapp', 'webmail2', 'webserver', 'www6', 'www7', 'www8',
            'www9', 'xml', 'xmpp', 'youtube', 'zabbix'
        ]
    
    def dns_bruteforce(self, subdomain):
        """Try to resolve a subdomain"""
        try:
            full_domain = f"{subdomain}.{self.domain}"
            answers = dns.resolver.resolve(full_domain, 'A')
            return full_domain, [str(rdata) for rdata in answers]
        except (dns.resolver.NXDOMAIN, dns.resolver.NoAnswer, dns.resolver.Timeout):
            return None, None
        except Exception:
            return None, None
    
    def certificate_transparency(self):
        """Enumerate subdomains from Certificate Transparency logs"""
        print("[*] Checking Certificate Transparency logs...")
        try:
            url = f"https://crt.sh/?q=%.{self.domain}&output=json"
            response = requests.get(url, timeout=10)
            if response.status_code == 200:
                data = response.json()
                subdomains = set()
                for entry in data:
                    name = entry.get('name_value', '')
                    if name:
                        # Clean up the name
                        name = name.replace('*.', '').strip()
                        if self.domain in name:
                            subdomains.add(name)
                return list(subdomains)
        except Exception as e:
            print(f"[!] CT log enumeration failed: {e}")
        return []
    
    def enumerate(self, threads=50):
        """Enumerate subdomains using multiple techniques"""
        print(f"[*] Enumerating subdomains for {self.domain}")
        print(f"[*] Using {len(self.wordlist)} subdomains from wordlist")
        print(f"[*] Using {threads} threads\n")
        
        # Certificate Transparency
        ct_subdomains = self.certificate_transparency()
        if ct_subdomains:
            print(f"[+] Found {len(ct_subdomains)} subdomains from CT logs")
            self.found_subdomains.extend(ct_subdomains)
        
        # DNS Bruteforce
        print("[*] Performing DNS bruteforce...")
        with ThreadPoolExecutor(max_workers=threads) as executor:
            futures = {executor.submit(self.dns_bruteforce, subdomain): subdomain 
                      for subdomain in self.wordlist}
            
            for future in as_completed(futures):
                subdomain, ips = future.result()
                if subdomain:
                    print(f"[+] Found: {subdomain} -> {', '.join(ips)}")
                    self.found_subdomains.append(subdomain)
        
        # Remove duplicates and sort
        self.found_subdomains = sorted(list(set(self.found_subdomains)))
        
        print(f"\n[*] Enumeration complete!")
        print(f"[+] Total unique subdomains found: {len(self.found_subdomains)}")
        
        return self.found_subdomains

def main():
    parser = argparse.ArgumentParser(description='Subdomain Enumerator')
    parser.add_argument('domain', help='Target domain')
    parser.add_argument('-w', '--wordlist', help='Wordlist file (one subdomain per line)')
    parser.add_argument('-t', '--threads', type=int, default=50,
                       help='Number of threads (default: 50)')
    parser.add_argument('-o', '--output', help='Output file to save results')
    
    args = parser.parse_args()
    
    # Load wordlist if provided
    wordlist = None
    if args.wordlist:
        try:
            with open(args.wordlist, 'r') as f:
                wordlist = [line.strip() for line in f if line.strip()]
        except Exception as e:
            print(f"[!] Error loading wordlist: {e}")
            sys.exit(1)
    
    enumerator = SubdomainEnumerator(args.domain, wordlist)
    subdomains = enumerator.enumerate(args.threads)
    
    # Save results
    if args.output:
        with open(args.output, 'w') as f:
            for subdomain in subdomains:
                f.write(f"{subdomain}\n")
        print(f"[+] Results saved to {args.output}")
    else:
        print("\n[*] Found subdomains:")
        for subdomain in subdomains:
            print(f"    {subdomain}")

if __name__ == "__main__":
    main()

