#!/bin/bash
# Script 9: User Management
# Manages user accounts and permissions

echo "[*] User Management Script"
echo ""

# List all users
echo "=== SYSTEM USERS ==="
cut -d: -f1 /etc/passwd | sort
echo ""

# List users with shell access
echo "=== USERS WITH SHELL ACCESS ==="
grep -E "/bin/(bash|sh|zsh)" /etc/passwd | cut -d: -f1
echo ""

# List sudo users
echo "=== SUDO USERS ==="
getent group sudo | cut -d: -f4 | tr ',' '\n' | sort
echo ""

# Show current user info
echo "=== CURRENT USER INFO ==="
echo "Username: $(whoami)"
echo "UID: $(id -u)"
echo "GID: $(id -g)"
echo "Groups: $(groups)"
echo ""

# Show last login
echo "=== LAST LOGIN ==="
last -n 5 "$(whoami)" 2>/dev/null || echo "No login history available"
echo ""

echo "[+] User management report complete!"

