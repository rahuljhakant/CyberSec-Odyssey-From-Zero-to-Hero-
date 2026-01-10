#!/bin/bash
# Script 7: Security Audit
# Performs basic security checks

OUTPUT_FILE="$HOME/security_audit_$(date +%Y%m%d_%H%M%S).txt"

echo "[*] Performing security audit..."

{
    echo "=== SECURITY AUDIT REPORT ==="
    echo "Generated: $(date)"
    echo ""
    
    echo "=== OPEN PORTS ==="
    sudo netstat -tunlp 2>/dev/null | grep LISTEN || echo "Cannot check ports (requires sudo)"
    echo ""
    
    echo "=== SUID/SGID FILES ==="
    find /usr -type f -perm -4000 -o -perm -2000 2>/dev/null | head -20 || echo "Cannot check (requires sudo)"
    echo ""
    
    echo "=== WORLD-WRITABLE FILES ==="
    find /tmp /var/tmp -type f -perm -002 2>/dev/null | head -20 || echo "Cannot check (requires sudo)"
    echo ""
    
    echo "=== RECENT LOGIN ATTEMPTS ==="
    last -n 10 2>/dev/null || echo "Cannot check login history"
    echo ""
    
    echo "=== FAILED LOGIN ATTEMPTS ==="
    sudo grep "Failed password" /var/log/auth.log 2>/dev/null | tail -10 || echo "No failed attempts or cannot access logs"
    echo ""
    
    echo "=== CRON JOBS ==="
    crontab -l 2>/dev/null || echo "No user cron jobs"
    echo ""
    
    echo "=== SYSTEM UPDATES AVAILABLE ==="
    if command -v apt &> /dev/null; then
        apt list --upgradable 2>/dev/null | grep -v "Listing" | head -10 || echo "System is up to date"
    fi
    echo ""
    
} > "$OUTPUT_FILE"

cat "$OUTPUT_FILE"
echo ""
echo "[+] Security audit complete!"
echo "[*] Report saved to: $OUTPUT_FILE"

