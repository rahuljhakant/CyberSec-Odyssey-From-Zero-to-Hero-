#!/bin/bash
# Script 5: Network Monitor
# Monitors network connections and bandwidth

echo "[*] Network Monitoring Report"
echo "Generated: $(date)"
echo ""

echo "=== ACTIVE NETWORK CONNECTIONS ==="
netstat -tunap 2>/dev/null | grep ESTABLISHED | head -20
echo ""

echo "=== LISTENING PORTS ==="
netstat -tunlp 2>/dev/null | grep LISTEN
echo ""

echo "=== NETWORK INTERFACES ==="
ip addr show | grep -E "^[0-9]+:|inet "
echo ""

echo "=== ROUTING TABLE ==="
ip route show
echo ""

echo "=== BANDWIDTH USAGE (if available) ==="
if command -v iftop &> /dev/null; then
    echo "Run 'sudo iftop' for real-time monitoring"
else
    echo "Install iftop for bandwidth monitoring: sudo apt install iftop"
fi

echo ""
echo "[+] Network monitoring complete!"

