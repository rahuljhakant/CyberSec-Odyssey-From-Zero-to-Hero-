#!/bin/bash
# Script 1: Auto-update and clean
# Automatically updates the system and cleans up

echo "[*] Starting system update and cleanup..."

# Update package lists
sudo apt update

# Upgrade packages
sudo apt upgrade -y

# Remove unnecessary packages
sudo apt autoremove -y

# Clean package cache
sudo apt autoclean

# Log the update
LOG_FILE="/var/log/auto_update.log"
TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')
echo "System updated on $TIMESTAMP" | sudo tee -a "$LOG_FILE"

echo "[+] System update and cleanup complete!"

