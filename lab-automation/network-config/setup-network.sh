#!/bin/bash
# Network Configuration Script
# Sets up host-only networking for lab environment

set -e

echo "[*] Setting up network configuration..."

# This script is a wrapper for the configure-networking.sh script
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BASE_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"

bash "$BASE_DIR/phase1-foundation/week1-4-lab-setup/vm-setup/configure-networking.sh"

echo "[+] Network configuration complete!"

