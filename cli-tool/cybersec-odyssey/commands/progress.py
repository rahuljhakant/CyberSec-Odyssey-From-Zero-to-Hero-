"""Progress tracking commands"""

import json
from datetime import datetime

class ProgressCommands:
    def __init__(self, db, config):
        self.db = db
        self.config = config
    
    def show(self):
        """Show current progress"""
        print("\n[*] Current Progress")
        print("=" * 60)
        
        # Get progress from database
        progress = self.db.get_progress()
        
        if not progress:
            print("[*] No progress recorded yet")
            return
        
        # Calculate statistics
        total_exercises = len(progress)
        completed = sum(1 for p in progress if p['status'] == 'completed')
        in_progress = sum(1 for p in progress if p['status'] == 'in_progress')
        
        print(f"Total Exercises: {total_exercises}")
        print(f"Completed: {completed}")
        print(f"In Progress: {in_progress}")
        print(f"Not Started: {total_exercises - completed - in_progress}")
        print()
        
        # Show by phase
        phases = {}
        for p in progress:
            phase = p.get('phase', 'Unknown')
            if phase not in phases:
                phases[phase] = {'total': 0, 'completed': 0}
            phases[phase]['total'] += 1
            if p['status'] == 'completed':
                phases[phase]['completed'] += 1
        
        print("Progress by Phase:")
        for phase, stats in phases.items():
            percentage = (stats['completed'] / stats['total'] * 100) if stats['total'] > 0 else 0
            print(f"  {phase}: {stats['completed']}/{stats['total']} ({percentage:.1f}%)")
    
    def update(self):
        """Update progress"""
        print("[*] Update progress")
        exercise_id = input("Exercise ID: ")
        status = input("Status (not_started/in_progress/completed): ")
        
        self.db.update_progress(exercise_id, status)
        print(f"[+] Progress updated for {exercise_id}")
    
    def export(self):
        """Export progress report"""
        filename = f"progress_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
        
        progress = self.db.get_progress()
        
        report = {
            'timestamp': datetime.now().isoformat(),
            'progress': progress
        }
        
        with open(filename, 'w') as f:
            json.dump(report, f, indent=2)
        
        print(f"[+] Progress report exported to {filename}")

