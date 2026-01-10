#!/bin/bash
# Automated VirtualBox Installation and Configuration Script
# For educational purposes only

set -e

echo "[*] CyberSec Odyssey - VirtualBox Setup Script"
echo "[*] This script will install and configure VirtualBox"

# Detect OS
if [[ "$OSTYPE" == "linux-gnu"* ]]; then
    echo "[*] Detected Linux system"
    
    # Check if VirtualBox is already installed
    if command -v VBoxManage &> /dev/null; then
        echo "[!] VirtualBox is already installed"
        VBoxManage --version
    else
        echo "[*] Installing VirtualBox..."
        sudo apt-get update
        sudo apt-get install -y virtualbox virtualbox-ext-pack
        echo "[+] VirtualBox installed successfully"
    fi
    
elif [[ "$OSTYPE" == "darwin"* ]]; then
    echo "[*] Detected macOS system"
    
    if command -v VBoxManage &> /dev/null; then
        echo "[!] VirtualBox is already installed"
        VBoxManage --version
    else
        echo "[*] Please install VirtualBox from https://www.virtualbox.org/wiki/Downloads"
        echo "[*] Or use Homebrew: brew install --cask virtualbox"
        exit 1
    fi
    
else
    echo "[!] Unsupported OS: $OSTYPE"
    exit 1
fi

# Verify installation
if ! command -v VBoxManage &> /dev/null; then
    echo "[!] VirtualBox installation failed"
    exit 1
fi

echo "[*] VirtualBox version: $(VBoxManage --version)"
echo "[+] VirtualBox setup complete!"

