#!/usr/bin/env python3
"""
Automated Threat Intelligence Gathering
Collects threat intelligence from various sources
For educational purposes only
"""

import requests
import sys
import argparse
from datetime import datetime
from bs4 import BeautifulSoup
import json

class ThreatIntel:
    def __init__(self):
        self.results = {
            'cves': [],
            'threats': [],
            'iocs': []
        }
    
    def get_cves(self, keyword, limit=10):
        """Get CVEs from MITRE database"""
        print(f"[*] Searching for CVEs related to: {keyword}")
        
        try:
            url = f"https://cve.mitre.org/cgi-bin/cvekey.cgi?keyword={keyword}"
            response = requests.get(url, timeout=10)
            
            if response.status_code == 200:
                soup = BeautifulSoup(response.text, 'html.parser')
                cves = []
                
                # Parse CVE table
                table = soup.find('table', {'id': 'TableWithRules'})
                if table:
                    rows = table.find_all('tr')[1:]  # Skip header
                    for row in rows[:limit]:
                        cells = row.find_all('td')
                        if len(cells) >= 2:
                            cve_id = cells[0].get_text(strip=True)
                            description = cells[1].get_text(strip=True)
                            cves.append({
                                'id': cve_id,
                                'description': description
                            })
                            print(f"  [+] {cve_id}: {description[:80]}...")
                
                self.results['cves'].extend(cves)
                return cves
            else:
                print(f"[!] Error: HTTP {response.status_code}")
                return []
        except requests.exceptions.RequestException as e:
            print(f"[!] Error fetching CVEs: {e}")
            return []
        except Exception as e:
            print(f"[!] Error parsing CVEs: {e}")
            return []
    
    def get_cve_details(self, cve_id):
        """Get detailed information about a specific CVE"""
        print(f"[*] Fetching details for {cve_id}")
        
        try:
            url = f"https://cve.mitre.org/cgi-bin/cvename.cgi?name={cve_id}"
            response = requests.get(url, timeout=10)
            
            if response.status_code == 200:
                soup = BeautifulSoup(response.text, 'html.parser')
                
                # Extract description
                description = ""
                desc_div = soup.find('div', {'id': 'GeneratedTable'})
                if desc_div:
                    description = desc_div.get_text(strip=True)
                
                return {
                    'id': cve_id,
                    'description': description,
                    'url': url
                }
        except Exception as e:
            print(f"[!] Error fetching CVE details: {e}")
            return None
    
    def search_threat_intel(self, query):
        """Search threat intelligence (placeholder - would integrate with real TI feeds)"""
        print(f"[*] Searching threat intelligence for: {query}")
        print("[*] Note: This is a placeholder. Integrate with real TI feeds in production.")
        
        # In production, this would query:
        # - VirusTotal API
        # - Abuse.ch
        # - AlienVault OTX
        # - MISP
        # - ThreatConnect
        # etc.
        
        return []
    
    def get_iocs(self, threat_name):
        """Get Indicators of Compromise for a threat"""
        print(f"[*] Searching for IOCs related to: {threat_name}")
        print("[*] Note: This is a placeholder. Integrate with real IOC feeds in production.")
        
        # In production, this would query IOC databases
        return []
    
    def generate_report(self, output_file="threat_intel_report.json"):
        """Generate threat intelligence report"""
        report = {
            'timestamp': datetime.now().isoformat(),
            'results': self.results,
            'summary': {
                'cves_found': len(self.results['cves']),
                'threats_found': len(self.results['threats']),
                'iocs_found': len(self.results['iocs'])
            }
        }
        
        with open(output_file, 'w') as f:
            json.dump(report, f, indent=2)
        
        print(f"\n[+] Threat intelligence report saved to {output_file}")
        print(f"[*] Summary:")
        print(f"    CVEs: {report['summary']['cves_found']}")
        print(f"    Threats: {report['summary']['threats_found']}")
        print(f"    IOCs: {report['summary']['iocs_found']}")

def main():
    parser = argparse.ArgumentParser(description='Threat Intelligence Gathering Tool')
    parser.add_argument('-k', '--keyword', help='Keyword to search for CVEs')
    parser.add_argument('-c', '--cve', help='Specific CVE ID to lookup')
    parser.add_argument('-l', '--limit', type=int, default=10,
                       help='Limit number of results (default: 10)')
    parser.add_argument('-o', '--output', default='threat_intel_report.json',
                       help='Output file for report')
    
    args = parser.parse_args()
    
    if not args.keyword and not args.cve:
        parser.print_help()
        sys.exit(1)
    
    ti = ThreatIntel()
    
    if args.keyword:
        ti.get_cves(args.keyword, args.limit)
    
    if args.cve:
        details = ti.get_cve_details(args.cve)
        if details:
            ti.results['cves'].append(details)
    
    ti.generate_report(args.output)

if __name__ == "__main__":
    main()

