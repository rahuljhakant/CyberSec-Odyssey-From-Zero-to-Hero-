#!/bin/bash
# VM Destruction Script
# Destroys all lab VMs

set -e

echo "[!] WARNING: This will destroy all lab VMs"
read -p "Are you sure? (yes/no): " -r
echo

if [[ ! $REPLY =~ ^[Yy][Ee][Ss]$ ]]; then
    echo "[*] Cancelled"
    exit 0
fi

VMS=("Kali-Linux" "Metasploitable2" "Windows10")

for vm in "${VMS[@]}"; do
    if VBoxManage list vms | grep -q "\"$vm\""; then
        echo "[*] Destroying $vm..."
        VBoxManage controlvm "$vm" poweroff 2>/dev/null || true
        VBoxManage unregistervm "$vm" --delete
        echo "[+] $vm destroyed"
    else
        echo "[*] $vm not found, skipping"
    fi
done

echo "[+] All VMs destroyed"

