#!/usr/bin/env python3
"""
Multi-threaded Port Scanner with Service Detection
Advanced port scanner using threading for faster scanning
For educational purposes only
"""

import socket
import sys
import argparse
import threading
from queue import Queue
from datetime import datetime

class PortScanner:
    def __init__(self, target, timeout=1, threads=100):
        self.target = target
        self.timeout = timeout
        self.threads = threads
        self.open_ports = []
        self.lock = threading.Lock()
        self.q = Queue()
    
    def port_scan(self, port):
        """Scan a single port"""
        try:
            sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            sock.settimeout(self.timeout)
            result = sock.connect_ex((self.target, port))
            
            if result == 0:
                # Port is open, try to identify service
                try:
                    service = socket.getservbyport(port, 'tcp')
                except OSError:
                    service = "Unknown"
                
                with self.lock:
                    self.open_ports.append((port, service))
                    print(f"[+] Port {port}: OPEN - Service: {service}")
            
            sock.close()
        except socket.error:
            pass
        except Exception as e:
            print(f"[!] Error scanning port {port}: {e}")
    
    def threader(self):
        """Worker thread function"""
        while True:
            worker = self.q.get()
            if worker is None:
                break
            self.port_scan(worker)
            self.q.task_done()
    
    def scan(self, ports):
        """Scan multiple ports using threading"""
        print(f"\n[*] Scanning target: {self.target}")
        print(f"[*] Started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        print(f"[*] Using {self.threads} threads\n")
        
        # Start worker threads
        for _ in range(self.threads):
            t = threading.Thread(target=self.threader)
            t.daemon = True
            t.start()
        
        # Add ports to queue
        for port in ports:
            self.q.put(port)
        
        # Wait for all tasks to complete
        self.q.join()
        
        # Stop threads
        for _ in range(self.threads):
            self.q.put(None)
        
        print(f"\n[*] Scan completed: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        print(f"[*] Open ports found: {len(self.open_ports)}")
        
        return self.open_ports

def main():
    parser = argparse.ArgumentParser(description='Multi-threaded Port Scanner')
    parser.add_argument('target', help='Target IP address or hostname')
    parser.add_argument('-p', '--ports', help='Port range (e.g., 1-1000)', 
                       default='1-1024')
    parser.add_argument('-t', '--timeout', type=float, default=1.0,
                       help='Connection timeout in seconds (default: 1.0)')
    parser.add_argument('--threads', type=int, default=100,
                       help='Number of threads (default: 100)')
    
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
        scanner = PortScanner(target_ip, args.timeout, args.threads)
        open_ports = scanner.scan(ports)
        
        if open_ports:
            print(f"\n[+] Summary:")
            for port, service in sorted(open_ports):
                print(f"    Port {port}: {service}")
    except KeyboardInterrupt:
        print("\n\n[!] Scan interrupted by user")
        sys.exit(1)
    except Exception as e:
        print(f"\n[!] Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()

