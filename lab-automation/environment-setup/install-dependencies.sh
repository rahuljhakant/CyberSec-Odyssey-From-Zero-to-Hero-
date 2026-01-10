#!/bin/bash
# Dependency Installation Script
# Installs all required tools for the lab environment

set -e

echo "[*] Installing dependencies..."

# Detect OS
if [[ "$OSTYPE" == "linux-gnu"* ]]; then
    echo "[*] Detected Linux system"
    
    # Update package list
    sudo apt-get update
    
    # Install tools
    TOOLS=(
        "nmap"
        "wireshark"
        "burpsuite"
        "metasploit-framework"
        "john"
        "hashcat"
        "sqlmap"
        "nikto"
        "dirb"
        "gobuster"
        "ffuf"
        "subfinder"
        "amass"
        "masscan"
        "rustscan"
    )
    
    for tool in "${TOOLS[@]}"; do
        echo "[*] Installing $tool..."
        sudo apt-get install -y "$tool" || echo "[!] Failed to install $tool"
    done
    
    # Install Python tools
    echo "[*] Installing Python tools..."
    pip3 install --user scapy impacket requests beautifulsoup4
    
elif [[ "$OSTYPE" == "darwin"* ]]; then
    echo "[*] Detected macOS system"
    
    if ! command -v brew &> /dev/null; then
        echo "[!] Homebrew not found. Please install Homebrew first."
        exit 1
    fi
    
    # Install tools via Homebrew
    brew install nmap wireshark john hashcat sqlmap nikto gobuster ffuf masscan
    
    # Install Python tools
    pip3 install --user scapy impacket requests beautifulsoup4
    
else
    echo "[!] Unsupported OS: $OSTYPE"
    exit 1
fi

echo "[+] Dependencies installed!"

