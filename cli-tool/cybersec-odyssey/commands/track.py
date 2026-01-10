"""Time tracking commands"""

import json
import os
from datetime import datetime, timedelta

class TrackCommands:
    def __init__(self, db, config):
        self.db = db
        self.config = config
        self.session_file = os.path.join(os.path.expanduser('~'), '.cybersec_odyssey_session.json')
    
    def start(self):
        """Start study session timer"""
        if os.path.exists(self.session_file):
            print("[!] Session already in progress")
            self.status()
            return
        
        session = {
            'started_at': datetime.now().isoformat(),
            'phase': None
        }
        
        with open(self.session_file, 'w') as f:
            json.dump(session, f, indent=2)
        
        print(f"[+] Study session started at {session['started_at']}")
        print("[*] Use 'cybersec-odyssey track stop' to end the session")
    
    def stop(self):
        """Stop study session timer"""
        if not os.path.exists(self.session_file):
            print("[!] No active session")
            return
        
        with open(self.session_file, 'r') as f:
            session = json.load(f)
        
        started_at = datetime.fromisoformat(session['started_at'])
        ended_at = datetime.now()
        duration = ended_at - started_at
        
        # Save to database
        self.db.save_session(session.get('phase'), started_at, ended_at, duration.total_seconds() / 60)
        
        # Remove session file
        os.remove(self.session_file)
        
        print(f"[+] Study session ended")
        print(f"[*] Duration: {duration}")
        print(f"[*] Time logged: {duration.total_seconds() / 60:.1f} minutes")
    
    def status(self):
        """Show current session status"""
        if not os.path.exists(self.session_file):
            print("[*] No active session")
            return
        
        with open(self.session_file, 'r') as f:
            session = json.load(f)
        
        started_at = datetime.fromisoformat(session['started_at'])
        duration = datetime.now() - started_at
        
        print(f"[*] Active session")
        print(f"[*] Started: {started_at.strftime('%Y-%m-%d %H:%M:%S')}")
        print(f"[*] Duration: {duration}")
        print(f"[*] Phase: {session.get('phase', 'Not specified')}")

