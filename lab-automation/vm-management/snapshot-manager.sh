#!/bin/bash
# VM Snapshot Management Script

set -e

VM_NAME="$1"
ACTION="$2"
SNAPSHOT_NAME="$3"

if [ -z "$VM_NAME" ] || [ -z "$ACTION" ]; then
    echo "Usage: $0 <vm-name> <action> [snapshot-name]"
    echo "Actions: create, list, restore, delete"
    exit 1
fi

case "$ACTION" in
    create)
        if [ -z "$SNAPSHOT_NAME" ]; then
            SNAPSHOT_NAME="snapshot_$(date +%Y%m%d_%H%M%S)"
        fi
        echo "[*] Creating snapshot: $SNAPSHOT_NAME"
        VBoxManage snapshot "$VM_NAME" take "$SNAPSHOT_NAME"
        echo "[+] Snapshot created"
        ;;
    list)
        echo "[*] Listing snapshots for $VM_NAME"
        VBoxManage snapshot "$VM_NAME" list
        ;;
    restore)
        if [ -z "$SNAPSHOT_NAME" ]; then
            echo "[!] Snapshot name required for restore"
            exit 1
        fi
        echo "[*] Restoring snapshot: $SNAPSHOT_NAME"
        VBoxManage controlvm "$VM_NAME" poweroff 2>/dev/null || true
        VBoxManage snapshot "$VM_NAME" restore "$SNAPSHOT_NAME"
        echo "[+] Snapshot restored"
        ;;
    delete)
        if [ -z "$SNAPSHOT_NAME" ]; then
            echo "[!] Snapshot name required for delete"
            exit 1
        fi
        echo "[*] Deleting snapshot: $SNAPSHOT_NAME"
        VBoxManage snapshot "$VM_NAME" delete "$SNAPSHOT_NAME"
        echo "[+] Snapshot deleted"
        ;;
    *)
        echo "[!] Unknown action: $ACTION"
        exit 1
        ;;
esac

