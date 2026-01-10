#!/usr/bin/env python3
"""
Basic Port Scanner
Scans a target host for open ports
For educational purposes only
"""

import socket
import sys
import argparse
from datetime import datetime

def scan_port(target, port, timeout=1):
    """Scan a single port on the target host"""
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(timeout)
        result = sock.connect_ex((target, port))
        sock.close()
        return result == 0
    except socket.error:
        return False

def scan_target(target, ports, timeout=1):
    """Scan multiple ports on a target host"""
    print(f"\n[*] Scanning target: {target}")
    print(f"[*] Started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
    
    open_ports = []
    
    for port in ports:
        if scan_port(target, port, timeout):
            try:
                service = socket.getservbyport(port, 'tcp')
                print(f"[+] Port {port}: OPEN - Service: {service}")
            except OSError:
                print(f"[+] Port {port}: OPEN - Service: Unknown")
            open_ports.append(port)
        else:
            print(f"[-] Port {port}: CLOSED", end='\r')
    
    print(f"\n\n[*] Scan completed: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"[*] Open ports found: {len(open_ports)}")
    
    return open_ports

def main():
    parser = argparse.ArgumentParser(description='Basic Port Scanner')
    parser.add_argument('target', help='Target IP address or hostname')
    parser.add_argument('-p', '--ports', help='Port range (e.g., 1-1000 or 80,443,8080)', 
                       default='1-1024')
    parser.add_argument('-t', '--timeout', type=float, default=1.0,
                       help='Connection timeout in seconds (default: 1.0)')
    
    args = parser.parse_args()
    
    # Parse port range
    if '-' in args.ports:
        start, end = map(int, args.ports.split('-'))
        ports = list(range(start, end + 1))
    elif ',' in args.ports:
        ports = [int(p) for p in args.ports.split(',')]
    else:
        ports = [int(args.ports)]
    
    # Resolve hostname to IP
    try:
        target_ip = socket.gethostbyname(args.target)
        print(f"[*] Resolved {args.target} to {target_ip}")
    except socket.gaierror:
        print(f"[!] Error: Could not resolve hostname {args.target}")
        sys.exit(1)
    
    # Perform scan
    try:
        open_ports = scan_target(target_ip, ports, args.timeout)
        if open_ports:
            print(f"\n[+] Summary: Open ports - {', '.join(map(str, open_ports))}")
    except KeyboardInterrupt:
        print("\n\n[!] Scan interrupted by user")
        sys.exit(1)
    except Exception as e:
        print(f"\n[!] Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()

