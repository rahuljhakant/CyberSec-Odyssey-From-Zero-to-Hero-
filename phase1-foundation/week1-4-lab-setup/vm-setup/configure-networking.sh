#!/bin/bash
# Host-Only Network Configuration Script
# Configures host-only networking for isolated lab environment

set -e

NETWORK_NAME="vboxnet0"
NETWORK_IP="192.168.56.1"
NETWORK_MASK="255.255.255.0"

echo "[*] CyberSec Odyssey - Network Configuration"
echo "[*] Setting up host-only network for lab environment"

# Check if network already exists
if VBoxManage list hostonlyifs | grep -q "$NETWORK_NAME"; then
    echo "[!] Host-only network $NETWORK_NAME already exists"
    read -p "Do you want to recreate it? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "[*] Removing existing network..."
        VBoxManage hostonlyif remove "$NETWORK_NAME" 2>/dev/null || true
    else
        echo "[*] Using existing network..."
        exit 0
    fi
fi

# Create host-only network
echo "[*] Creating host-only network..."
VBoxManage hostonlyif create

# Get the created interface name
INTERFACE=$(VBoxManage list hostonlyifs | grep -oP 'Name:\s+\K\S+' | tail -1)

if [ -z "$INTERFACE" ]; then
    echo "[!] Failed to create host-only interface"
    exit 1
fi

echo "[*] Created interface: $INTERFACE"

# Configure network
echo "[*] Configuring network settings..."
VBoxManage hostonlyif ipconfig "$INTERFACE" --ip "$NETWORK_IP" --netmask "$NETWORK_MASK"

# Configure VMs to use host-only network
echo "[*] Configuring VMs to use host-only network..."

# Configure Kali VM
if VBoxManage list vms | grep -q "Kali-Linux"; then
    echo "[*] Configuring Kali-Linux VM..."
    VBoxManage modifyvm "Kali-Linux" --nic1 hostonly --hostonlyadapter1 "$INTERFACE"
    echo "[+] Kali-Linux configured"
fi

# Configure Metasploitable VM
if VBoxManage list vms | grep -q "Metasploitable2"; then
    echo "[*] Configuring Metasploitable2 VM..."
    VBoxManage modifyvm "Metasploitable2" --nic1 hostonly --hostonlyadapter1 "$INTERFACE"
    echo "[+] Metasploitable2 configured"
fi

# Configure Windows 10 VM
if VBoxManage list vms | grep -q "Windows10"; then
    echo "[*] Configuring Windows10 VM..."
    VBoxManage modifyvm "Windows10" --nic1 hostonly --hostonlyadapter1 "$INTERFACE"
    echo "[+] Windows10 configured"
fi

echo "[+] Network configuration complete!"
echo "[*] Network Interface: $INTERFACE"
echo "[*] Host IP: $NETWORK_IP"
echo "[*] Network Mask: $NETWORK_MASK"
echo "[*] VMs can now communicate on the isolated network"

