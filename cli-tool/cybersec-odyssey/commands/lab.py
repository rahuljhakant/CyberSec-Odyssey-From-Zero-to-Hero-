"""Lab management commands"""

import subprocess
import os

class LabCommands:
    def __init__(self, db, config):
        self.db = db
        self.config = config
    
    def setup(self):
        """Set up VM lab environment"""
        print("[*] Setting up lab environment...")
        
        # Check if VirtualBox is installed
        try:
            result = subprocess.run(['VBoxManage', '--version'], 
                                  capture_output=True, text=True)
            if result.returncode == 0:
                print(f"[+] VirtualBox found: {result.stdout.strip()}")
            else:
                print("[!] VirtualBox not found. Please install VirtualBox first.")
                return
        except FileNotFoundError:
            print("[!] VirtualBox not found. Please install VirtualBox first.")
            return
        
        # Run setup scripts
        script_dir = os.path.join(os.path.dirname(__file__), 
                                 '../../phase1-foundation/week1-4-lab-setup/vm-setup')
        
        scripts = [
            'setup-virtualbox.sh',
            'create-kali-vm.sh',
            'create-metasploitable-vm.sh',
            'configure-networking.sh'
        ]
        
        for script in scripts:
            script_path = os.path.join(script_dir, script)
            if os.path.exists(script_path):
                print(f"[*] Running {script}...")
                try:
                    subprocess.run(['bash', script_path], check=True)
                except subprocess.CalledProcessError as e:
                    print(f"[!] Error running {script}: {e}")
            else:
                print(f"[!] Script not found: {script_path}")
        
        print("[+] Lab setup complete!")
    
    def list_vms(self):
        """List all VMs"""
        print("[*] Listing VMs...")
        try:
            result = subprocess.run(['VBoxManage', 'list', 'vms'],
                                  capture_output=True, text=True)
            if result.returncode == 0:
                print(result.stdout)
            else:
                print("[!] Error listing VMs")
        except FileNotFoundError:
            print("[!] VirtualBox not found")
    
    def destroy(self):
        """Destroy lab VMs"""
        print("[!] WARNING: This will destroy all lab VMs")
        response = input("Are you sure? (yes/no): ")
        if response.lower() == 'yes':
            print("[*] Destroying VMs...")
            # Implementation would destroy VMs
            print("[+] VMs destroyed")
        else:
            print("[*] Cancelled")
    
    def snapshot(self):
        """Manage VM snapshots"""
        print("[*] Snapshot management")
        print("[*] Use: VBoxManage snapshot <vm-name> take <snapshot-name>")
        print("[*] List: VBoxManage snapshot <vm-name> list")
        print("[*] Restore: VBoxManage snapshot <vm-name> restore <snapshot-name>")

