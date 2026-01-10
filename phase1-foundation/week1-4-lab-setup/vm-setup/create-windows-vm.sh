#!/bin/bash
# Windows 10 VM Creation Script
# Creates a Windows 10 VM for diversity in lab environment

set -e

VM_NAME="Windows10"
VM_RAM=4096
VM_HDD=60000
VM_ISO_PATH=""

echo "[*] CyberSec Odyssey - Windows 10 VM Creation"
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

# Prompt for ISO path
if [ -z "$VM_ISO_PATH" ]; then
    read -p "Enter path to Windows 10 ISO: " VM_ISO_PATH
    if [ ! -f "$VM_ISO_PATH" ]; then
        echo "[!] ISO file not found: $VM_ISO_PATH"
        echo "[*] Download Windows 10 ISO from: https://www.microsoft.com/software-download/windows10"
        exit 1
    fi
fi

# Create VM
echo "[*] Creating virtual machine..."
VBoxManage createvm --name "$VM_NAME" --ostype "Windows10_64" --register

# Configure VM settings
echo "[*] Configuring VM settings..."
VBoxManage modifyvm "$VM_NAME" --memory $VM_RAM
VBoxManage modifyvm "$VM_NAME" --cpus 2
VBoxManage modifyvm "$VM_NAME" --vram 128
VBoxManage modifyvm "$VM_NAME" --graphicscontroller vboxsvga
VBoxManage modifyvm "$VM_NAME" --audio none
VBoxManage modifyvm "$VM_NAME" --usb on
VBoxManage modifyvm "$VM_NAME" --clipboard bidirectional
VBoxManage modifyvm "$VM_NAME" --draganddrop bidirectional

# Enable PAE/NX for Windows
VBoxManage modifyvm "$VM_NAME" --pae on
VBoxManage modifyvm "$VM_NAME" --longmode on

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

# Enable RDP for remote access
VBoxManage modifyvm "$VM_NAME" --vrde on --vrdeport 3389

echo "[+] Windows 10 VM created successfully!"
echo "[*] VM Name: $VM_NAME"
echo "[*] RAM: ${VM_RAM}MB"
echo "[*] HDD: ${VM_HDD}MB"
echo "[*] Next step: Start the VM and install Windows 10"
echo "[*] After installation, run configure-networking.sh to set up host-only networking"

