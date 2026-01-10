"""Database management"""

import sqlite3
import os
from datetime import datetime

class Database:
    def __init__(self):
        db_dir = os.path.join(os.path.expanduser('~'), '.cybersec_odyssey')
        os.makedirs(db_dir, exist_ok=True)
        self.db_path = os.path.join(db_dir, 'progress.db')
        self.conn = None
    
    def get_connection(self):
        """Get database connection"""
        if self.conn is None:
            self.conn = sqlite3.connect(self.db_path)
            self.conn.row_factory = sqlite3.Row
        return self.conn
    
    def init_db(self):
        """Initialize database tables"""
        conn = self.get_connection()
        cursor = conn.cursor()
        
        # Progress table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS progress (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                exercise_id TEXT,
                status TEXT,
                started_at TIMESTAMP,
                completed_at TIMESTAMP,
                notes TEXT
            )
        ''')
        
        # Study sessions table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS study_sessions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                phase TEXT,
                started_at TIMESTAMP,
                ended_at TIMESTAMP,
                duration_minutes REAL
            )
        ''')
        
        conn.commit()
    
    def get_progress(self):
        """Get all progress records"""
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM progress')
        return [dict(row) for row in cursor.fetchall()]
    
    def update_progress(self, exercise_id, status):
        """Update progress for an exercise"""
        conn = self.get_connection()
        cursor = conn.cursor()
        
        # Check if record exists
        cursor.execute('SELECT * FROM progress WHERE exercise_id = ?', (exercise_id,))
        existing = cursor.fetchone()
        
        if existing:
            if status == 'completed':
                cursor.execute('''
                    UPDATE progress 
                    SET status = ?, completed_at = ?
                    WHERE exercise_id = ?
                ''', (status, datetime.now(), exercise_id))
            else:
                cursor.execute('''
                    UPDATE progress 
                    SET status = ?, started_at = ?
                    WHERE exercise_id = ?
                ''', (status, datetime.now(), exercise_id))
        else:
            cursor.execute('''
                INSERT INTO progress (exercise_id, status, started_at)
                VALUES (?, ?, ?)
            ''', (exercise_id, status, datetime.now()))
        
        conn.commit()
    
    def get_exercises(self):
        """Get all exercises (placeholder - would load from exercise definitions)"""
        return []
    
    def save_session(self, phase, started_at, ended_at, duration_minutes):
        """Save study session"""
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO study_sessions (phase, started_at, ended_at, duration_minutes)
            VALUES (?, ?, ?, ?)
        ''', (phase, started_at, ended_at, duration_minutes))
        conn.commit()

