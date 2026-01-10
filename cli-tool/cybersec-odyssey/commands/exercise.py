"""Exercise management commands"""

import os

class ExerciseCommands:
    def __init__(self, db, config):
        self.db = db
        self.config = config
    
    def list_exercises(self):
        """List all exercises"""
        print("\n[*] Available Exercises")
        print("=" * 60)
        
        exercises = self.db.get_exercises()
        
        if not exercises:
            print("[*] No exercises found")
            return
        
        for exercise in exercises:
            status = exercise.get('status', 'not_started')
            print(f"[{status.upper()}] {exercise['id']}: {exercise['name']}")
    
    def start(self, exercise_id):
        """Start an exercise"""
        print(f"[*] Starting exercise: {exercise_id}")
        
        # Update status in database
        self.db.update_progress(exercise_id, 'in_progress')
        
        # Find exercise file
        exercise_path = self.find_exercise_file(exercise_id)
        if exercise_path:
            print(f"[+] Exercise file: {exercise_path}")
            print("[*] Open the file to begin the exercise")
        else:
            print(f"[!] Exercise file not found for {exercise_id}")
    
    def complete(self, exercise_id):
        """Mark exercise as complete"""
        print(f"[*] Marking exercise as complete: {exercise_id}")
        self.db.update_progress(exercise_id, 'completed')
        print(f"[+] Exercise {exercise_id} marked as complete")
    
    def find_exercise_file(self, exercise_id):
        """Find exercise file by ID"""
        # Search in phase directories
        base_dir = os.path.join(os.path.dirname(__file__), '../..')
        
        for root, dirs, files in os.walk(base_dir):
            if exercise_id in files or exercise_id in dirs:
                return os.path.join(root, exercise_id)
        
        return None

