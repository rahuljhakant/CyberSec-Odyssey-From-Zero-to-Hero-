#!/bin/bash
# Script 2: Log Analyzer
# Analyzes system logs for errors and suspicious activity

LOG_DIR="/var/log"
OUTPUT_FILE="$HOME/log_analysis_$(date +%Y%m%d_%H%M%S).txt"

echo "[*] Analyzing system logs..."

{
    echo "=== LOG ANALYSIS REPORT ==="
    echo "Generated: $(date)"
    echo ""
    
    echo "=== RECENT ERRORS ==="
    sudo grep -i error "$LOG_DIR/syslog" 2>/dev/null | tail -20 || echo "No errors found"
    echo ""
    
    echo "=== FAILED LOGIN ATTEMPTS ==="
    sudo grep -i "failed" "$LOG_DIR/auth.log" 2>/dev/null | tail -20 || echo "No failed logins"
    echo ""
    
    echo "=== RECENT SSH CONNECTIONS ==="
    sudo grep ssh "$LOG_DIR/auth.log" 2>/dev/null | tail -20 || echo "No SSH activity"
    echo ""
    
    echo "=== DISK USAGE ==="
    df -h
    echo ""
    
    echo "=== MEMORY USAGE ==="
    free -h
    echo ""
    
} > "$OUTPUT_FILE"

echo "[+] Log analysis complete!"
echo "[*] Report saved to: $OUTPUT_FILE"

