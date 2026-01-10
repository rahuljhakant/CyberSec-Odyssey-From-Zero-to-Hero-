#!/bin/bash
# Kali Linux VM Creation Script
# Creates a Kali Linux VM with optimal settings for penetration testing

set -e

VM_NAME="Kali-Linux"
VM_RAM=4096
VM_HDD=50000
VM_ISO_PATH=""

echo "[*] CyberSec Odyssey - Kali Linux VM Creation"
echo "[*] Creating VM: $VM_NAME"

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

# Prompt for ISO path if not provided
if [ -z "$VM_ISO_PATH" ]; then
    read -p "Enter path to Kali Linux ISO (or press Enter to skip): " VM_ISO_PATH
fi

# Create VM
echo "[*] Creating virtual machine..."
VBoxManage createvm --name "$VM_NAME" --ostype "Debian_64" --register

# Configure VM settings
echo "[*] Configuring VM settings..."
VBoxManage modifyvm "$VM_NAME" --memory $VM_RAM
VBoxManage modifyvm "$VM_NAME" --cpus 2
VBoxManage modifyvm "$VM_NAME" --vram 128
VBoxManage modifyvm "$VM_NAME" --graphicscontroller vboxsvga
VBoxManage modifyvm "$VM_NAME" --audio none
VBoxManage modifyvm "$VM_NAME" --usb off

# Create and attach hard disk
echo "[*] Creating virtual hard disk..."
VBoxManage createhd --filename "$HOME/VirtualBox VMs/$VM_NAME/$VM_NAME.vdi" --size $VM_HDD --format VDI
VBoxManage storagectl "$VM_NAME" --name "SATA Controller" --add sata --controller IntelAHCI
VBoxManage storageattach "$VM_NAME" --storagectl "SATA Controller" --port 0 --device 0 --type hdd --medium "$HOME/VirtualBox VMs/$VM_NAME/$VM_NAME.vdi"

# Attach ISO if provided
if [ -n "$VM_ISO_PATH" ] && [ -f "$VM_ISO_PATH" ]; then
    echo "[*] Attaching ISO..."
    VBoxManage storagectl "$VM_NAME" --name "IDE Controller" --add ide
    VBoxManage storageattach "$VM_NAME" --storagectl "IDE Controller" --port 0 --device 0 --type dvddrive --medium "$VM_ISO_PATH"
fi

# Enable network adapter (will be configured separately)
VBoxManage modifyvm "$VM_NAME" --nic1 nat

# Enable RDP for remote access
VBoxManage modifyvm "$VM_NAME" --vrde on --vrdeport 3389

echo "[+] Kali Linux VM created successfully!"
echo "[*] VM Name: $VM_NAME"
echo "[*] RAM: ${VM_RAM}MB"
echo "[*] HDD: ${VM_HDD}MB"
echo "[*] Next step: Run configure-networking.sh to set up host-only networking"

