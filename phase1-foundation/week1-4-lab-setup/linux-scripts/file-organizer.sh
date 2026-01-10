#!/bin/bash
# Script 3: File Organizer
# Organizes files in Downloads directory by extension

DOWNLOADS_DIR="$HOME/Downloads"
ORGANIZED_DIR="$HOME/Downloads_Organized"

if [ ! -d "$DOWNLOADS_DIR" ]; then
    echo "[!] Downloads directory not found: $DOWNLOADS_DIR"
    exit 1
fi

echo "[*] Organizing files in $DOWNLOADS_DIR..."

# Create organized directory structure
mkdir -p "$ORGANIZED_DIR"/{Images,Documents,Archives,Videos,Audio,Scripts,Other}

# Move files by extension
for file in "$DOWNLOADS_DIR"/*; do
    if [ -f "$file" ]; then
        filename=$(basename "$file")
        extension="${filename##*.}"
        extension_lower=$(echo "$extension" | tr '[:upper:]' '[:lower:]')
        
        case "$extension_lower" in
            jpg|jpeg|png|gif|bmp|svg|webp)
                mv "$file" "$ORGANIZED_DIR/Images/"
                echo "[*] Moved $filename to Images/"
                ;;
            pdf|doc|docx|txt|rtf|odt)
                mv "$file" "$ORGANIZED_DIR/Documents/"
                echo "[*] Moved $filename to Documents/"
                ;;
            zip|tar|gz|bz2|rar|7z)
                mv "$file" "$ORGANIZED_DIR/Archives/"
                echo "[*] Moved $filename to Archives/"
                ;;
            mp4|avi|mkv|mov|wmv|flv)
                mv "$file" "$ORGANIZED_DIR/Videos/"
                echo "[*] Moved $filename to Videos/"
                ;;
            mp3|wav|flac|ogg|m4a)
                mv "$file" "$ORGANIZED_DIR/Audio/"
                echo "[*] Moved $filename to Audio/"
                ;;
            sh|py|js|pl|rb)
                mv "$file" "$ORGANIZED_DIR/Scripts/"
                echo "[*] Moved $filename to Scripts/"
                ;;
            *)
                mv "$file" "$ORGANIZED_DIR/Other/"
                echo "[*] Moved $filename to Other/"
                ;;
        esac
    fi
done

echo "[+] File organization complete!"
echo "[*] Organized files in: $ORGANIZED_DIR"

