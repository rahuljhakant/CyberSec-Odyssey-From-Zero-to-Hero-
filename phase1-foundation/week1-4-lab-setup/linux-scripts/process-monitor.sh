#!/bin/bash
# Script 6: Process Monitor
# Monitors system processes and resource usage

OUTPUT_FILE="$HOME/process_monitor_$(date +%Y%m%d_%H%M%S).txt"

echo "[*] Monitoring system processes..."

{
    echo "=== PROCESS MONITORING REPORT ==="
    echo "Generated: $(date)"
    echo ""
    
    echo "=== TOP CPU CONSUMING PROCESSES ==="
    ps aux --sort=-%cpu | head -11
    echo ""
    
    echo "=== TOP MEMORY CONSUMING PROCESSES ==="
    ps aux --sort=-%mem | head -11
    echo ""
    
    echo "=== SYSTEM LOAD AVERAGE ==="
    uptime
    echo ""
    
    echo "=== RUNNING PROCESSES COUNT ==="
    echo "Total processes: $(ps aux | wc -l)"
    echo ""
    
    echo "=== ZOMBIE PROCESSES ==="
    ps aux | grep -w Z | grep -v grep || echo "No zombie processes"
    echo ""
    
} > "$OUTPUT_FILE"

cat "$OUTPUT_FILE"
echo ""
echo "[+] Process monitoring complete!"
echo "[*] Report saved to: $OUTPUT_FILE"

