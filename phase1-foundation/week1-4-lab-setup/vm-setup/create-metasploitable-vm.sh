#!/bin/bash
# Metasploitable 2 VM Creation Script
# Creates a vulnerable VM for practice

set -e

VM_NAME="Metasploitable2"
VM_RAM=1024
VM_HDD=20000
VM_ISO_PATH=""

echo "[*] CyberSec Odyssey - Metasploitable 2 VM Creation"
echo "[*] WARNING: This VM is intentionally vulnerable. Use only in isolated lab environment!"

# Check if VM already exists
if VBoxManage list vms | grep -q "\"$VM_NAME\""; then
    echo "[!] VM $VM_NAME already exists"
    read -p "Do you want to remove it and create a new one? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "[*] Removing existing VM..."
        VBoxManage controlvm "$VM_NAME" poweroff 2>/dev/null || true
        VBoxManage unregistervm "$VM_NAME" --delete
    else
        echo "[*] Exiting..."
        exit 0
    fi
fi

# Prompt for ISO path
if [ -z "$VM_ISO_PATH" ]; then
    read -p "Enter path to Metasploitable 2 ISO: " VM_ISO_PATH
    if [ ! -f "$VM_ISO_PATH" ]; then
        echo "[!] ISO file not found: $VM_ISO_PATH"
        echo "[*] Download from: https://sourceforge.net/projects/metasploitable/"
        exit 1
    fi
fi

# Create VM
echo "[*] Creating virtual machine..."
VBoxManage createvm --name "$VM_NAME" --ostype "Ubuntu_64" --register

# Configure VM settings
echo "[*] Configuring VM settings..."
VBoxManage modifyvm "$VM_NAME" --memory $VM_RAM
VBoxManage modifyvm "$VM_NAME" --cpus 1
VBoxManage modifyvm "$VM_NAME" --vram 16
VBoxManage modifyvm "$VM_NAME" --graphicscontroller vboxsvga
VBoxManage modifyvm "$VM_NAME" --audio none
VBoxManage modifyvm "$VM_NAME" --usb off

# Create and attach hard disk
echo "[*] Creating virtual hard disk..."
VBoxManage createhd --filename "$HOME/VirtualBox VMs/$VM_NAME/$VM_NAME.vdi" --size $VM_HDD --format VDI
VBoxManage storagectl "$VM_NAME" --name "SATA Controller" --add sata --controller IntelAHCI
VBoxManage storageattach "$VM_NAME" --storagectl "SATA Controller" --port 0 --device 0 --type hdd --medium "$HOME/VirtualBox VMs/$VM_NAME/$VM_NAME.vdi"

# Attach ISO
echo "[*] Attaching ISO..."
VBoxManage storagectl "$VM_NAME" --name "IDE Controller" --add ide
VBoxManage storageattach "$VM_NAME" --storagectl "IDE Controller" --port 0 --device 0 --type dvddrive --medium "$VM_ISO_PATH"

# Enable network adapter
VBoxManage modifyvm "$VM_NAME" --nic1 nat

echo "[+] Metasploitable 2 VM created successfully!"
echo "[*] VM Name: $VM_NAME"
echo "[*] RAM: ${VM_RAM}MB"
echo "[*] WARNING: This VM contains known vulnerabilities. Never expose to public networks!"

