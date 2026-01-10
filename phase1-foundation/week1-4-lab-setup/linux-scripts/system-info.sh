#!/bin/bash
# Script 10: System Information
# Displays comprehensive system information

OUTPUT_FILE="$HOME/system_info_$(date +%Y%m%d_%H%M%S).txt"

echo "[*] Gathering system information..."

{
    echo "=== SYSTEM INFORMATION REPORT ==="
    echo "Generated: $(date)"
    echo ""
    
    echo "=== HOSTNAME ==="
    hostname
    echo ""
    
    echo "=== OS INFORMATION ==="
    if [ -f /etc/os-release ]; then
        cat /etc/os-release
    else
        uname -a
    fi
    echo ""
    
    echo "=== KERNEL VERSION ==="
    uname -r
    echo ""
    
    echo "=== UPTIME ==="
    uptime
    echo ""
    
    echo "=== CPU INFORMATION ==="
    lscpu | grep -E "Model name|CPU\(s\)|Thread|Core|Socket"
    echo ""
    
    echo "=== MEMORY INFORMATION ==="
    free -h
    echo ""
    
    echo "=== DISK INFORMATION ==="
    df -h
    echo ""
    
    echo "=== NETWORK INTERFACES ==="
    ip addr show
    echo ""
    
    echo "=== INSTALLED PACKAGES COUNT ==="
    if command -v dpkg &> /dev/null; then
        echo "Debian packages: $(dpkg -l | wc -l)"
    elif command -v rpm &> /dev/null; then
        echo "RPM packages: $(rpm -qa | wc -l)"
    fi
    echo ""
    
    echo "=== ENVIRONMENT VARIABLES ==="
    env | sort
    echo ""
    
} > "$OUTPUT_FILE"

cat "$OUTPUT_FILE"
echo ""
echo "[+] System information gathered!"
echo "[*] Report saved to: $OUTPUT_FILE"

