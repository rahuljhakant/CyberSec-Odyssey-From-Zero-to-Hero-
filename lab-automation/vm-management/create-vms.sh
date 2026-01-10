#!/bin/bash
# Automated VM Creation Script
# Creates all required VMs for the lab environment

set -e

echo "[*] CyberSec Odyssey - Automated VM Creation"
echo "[*] This script will create all required VMs"

# Source the individual VM creation scripts
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BASE_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"

echo "[*] Creating Kali Linux VM..."
bash "$BASE_DIR/phase1-foundation/week1-4-lab-setup/vm-setup/create-kali-vm.sh"

echo "[*] Creating Metasploitable 2 VM..."
bash "$BASE_DIR/phase1-foundation/week1-4-lab-setup/vm-setup/create-metasploitable-vm.sh"

echo "[*] Creating Windows 10 VM..."
bash "$BASE_DIR/phase1-foundation/week1-4-lab-setup/vm-setup/create-windows-vm.sh"

echo "[*] Configuring networking..."
bash "$BASE_DIR/phase1-foundation/week1-4-lab-setup/vm-setup/configure-networking.sh"

echo "[+] All VMs created successfully!"

