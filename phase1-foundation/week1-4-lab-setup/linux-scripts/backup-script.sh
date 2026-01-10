#!/bin/bash
# Script 4: Backup Script
# Creates backups of important directories

BACKUP_DIR="$HOME/backups"
SOURCE_DIRS=("$HOME/Documents" "$HOME/scripts" "$HOME/.config")
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_NAME="backup_$TIMESTAMP.tar.gz"

echo "[*] Starting backup process..."

# Create backup directory
mkdir -p "$BACKUP_DIR"

# Create backup archive
tar -czf "$BACKUP_DIR/$BACKUP_NAME" "${SOURCE_DIRS[@]}" 2>/dev/null

if [ $? -eq 0 ]; then
    echo "[+] Backup created successfully: $BACKUP_NAME"
    
    # Calculate backup size
    SIZE=$(du -h "$BACKUP_DIR/$BACKUP_NAME" | cut -f1)
    echo "[*] Backup size: $SIZE"
    
    # Keep only last 5 backups
    cd "$BACKUP_DIR"
    ls -t backup_*.tar.gz | tail -n +6 | xargs rm -f 2>/dev/null
    echo "[*] Old backups cleaned (keeping last 5)"
else
    echo "[!] Backup failed!"
    exit 1
fi

echo "[+] Backup process complete!"

