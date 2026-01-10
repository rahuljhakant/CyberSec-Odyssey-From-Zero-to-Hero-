#!/usr/bin/env python3
"""
Basic Packet Sniffer using Scapy
Captures and analyzes network packets
For educational purposes only - Use only on networks you own or have permission to monitor
"""

from scapy.all import *
import argparse
import sys

def packet_callback(packet):
    """Process each captured packet"""
    if packet.haslayer(IP):
        src_ip = packet[IP].src
        dst_ip = packet[IP].dst
        protocol = packet[IP].proto
        
        # Get protocol name
        protocol_map = {1: "ICMP", 6: "TCP", 17: "UDP"}
        protocol_name = protocol_map.get(protocol, f"Protocol-{protocol}")
        
        # Extract additional info based on protocol
        info = ""
        if packet.haslayer(TCP):
            src_port = packet[TCP].sport
            dst_port = packet[TCP].dport
            flags = packet[TCP].flags
            info = f"TCP {src_port} -> {dst_port} Flags: {flags}"
        elif packet.haslayer(UDP):
            src_port = packet[UDP].sport
            dst_port = packet[UDP].dport
            info = f"UDP {src_port} -> {dst_port}"
        elif packet.haslayer(ICMP):
            info = "ICMP"
        
        print(f"[*] {src_ip} -> {dst_ip} | {protocol_name} | {info}")
        
        # Show payload for small packets
        if packet.haslayer(Raw):
            payload = packet[Raw].load
            if len(payload) < 100:
                try:
                    payload_str = payload.decode('utf-8', errors='ignore')
                    if payload_str.strip():
                        print(f"    Payload: {payload_str[:50]}...")
                except:
                    pass

def main():
    parser = argparse.ArgumentParser(description='Basic Packet Sniffer')
    parser.add_argument('-i', '--interface', help='Network interface to sniff on',
                       default=None)
    parser.add_argument('-f', '--filter', help='BPF filter (e.g., tcp port 80)',
                       default='')
    parser.add_argument('-c', '--count', type=int, default=0,
                       help='Number of packets to capture (0 = unlimited)')
    
    args = parser.parse_args()
    
    # Warning
    print("[!] WARNING: Packet sniffing should only be performed on networks you own")
    print("[!] or have explicit permission to monitor. Unauthorized access is illegal.\n")
    
    # Get available interfaces
    if args.interface is None:
        interfaces = get_if_list()
        print("[*] Available interfaces:")
        for i, iface in enumerate(interfaces):
            print(f"    {i+1}. {iface}")
        print("\n[*] Using default interface")
        args.interface = None
    
    print(f"[*] Starting packet capture...")
    print(f"[*] Filter: {args.filter if args.filter else 'None (all packets)'}")
    print(f"[*] Count: {args.count if args.count > 0 else 'Unlimited'}\n")
    
    try:
        if args.count > 0:
            sniff(iface=args.interface, 
                  filter=args.filter, 
                  prn=packet_callback, 
                  count=args.count,
                  store=0)
        else:
            sniff(iface=args.interface, 
                  filter=args.filter, 
                  prn=packet_callback,
                  store=0)
    except KeyboardInterrupt:
        print("\n\n[!] Sniffing interrupted by user")
        sys.exit(0)
    except PermissionError:
        print("[!] Error: Permission denied. Try running with sudo.")
        sys.exit(1)
    except Exception as e:
        print(f"[!] Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()

