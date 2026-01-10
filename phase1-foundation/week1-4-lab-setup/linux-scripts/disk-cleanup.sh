#!/bin/bash
# Script 8: Disk Cleanup
# Cleans up disk space by removing unnecessary files

echo "[*] Starting disk cleanup..."

# Clean package cache
if command -v apt &> /dev/null; then
    echo "[*] Cleaning APT cache..."
    sudo apt clean
    sudo apt autoclean
fi

# Remove old logs (keep last 7 days)
echo "[*] Cleaning old log files..."
sudo find /var/log -type f -name "*.log" -mtime +7 -delete 2>/dev/null || true
sudo find /var/log -type f -name "*.gz" -delete 2>/dev/null || true

# Clean temporary files
echo "[*] Cleaning temporary files..."
rm -rf /tmp/* 2>/dev/null || true
rm -rf "$HOME/.cache"/* 2>/dev/null || true

# Clean old thumbnails
echo "[*] Cleaning thumbnails..."
rm -rf "$HOME/.thumbnails"/* 2>/dev/null || true

# Show disk usage
echo ""
echo "=== DISK USAGE AFTER CLEANUP ==="
df -h | grep -E "^/dev/|Filesystem"

# Calculate freed space (approximate)
echo ""
echo "[+] Disk cleanup complete!"
echo "[*] Check disk usage above for freed space"

