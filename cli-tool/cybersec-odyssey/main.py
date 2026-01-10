#!/usr/bin/env python3
"""
CyberSec Odyssey CLI Tool - Main Entry Point
"""

import sys
import argparse
from commands.lab import LabCommands
from commands.progress import ProgressCommands
from commands.exercise import ExerciseCommands
from commands.track import TrackCommands
from utils.config import Config
from utils.database import Database

def main():
    parser = argparse.ArgumentParser(
        description='CyberSec Odyssey - Learning Management CLI',
        formatter_class=argparse.RawDescriptionHelpFormatter
    )
    
    subparsers = parser.add_subparsers(dest='command', help='Available commands')
    
    # Lab commands
    lab_parser = subparsers.add_parser('lab', help='Lab management commands')
    lab_subparsers = lab_parser.add_subparsers(dest='lab_action')
    
    lab_subparsers.add_parser('setup', help='Set up VM lab environment')
    lab_subparsers.add_parser('list', help='List all VMs')
    lab_subparsers.add_parser('destroy', help='Destroy lab VMs')
    lab_subparsers.add_parser('snapshot', help='Manage VM snapshots')
    
    # Progress commands
    progress_parser = subparsers.add_parser('progress', help='Progress tracking commands')
    progress_subparsers = progress_parser.add_subparsers(dest='progress_action')
    
    progress_subparsers.add_parser('show', help='Show current progress')
    progress_subparsers.add_parser('update', help='Update progress')
    progress_subparsers.add_parser('export', help='Export progress report')
    
    # Exercise commands
    exercise_parser = subparsers.add_parser('exercise', help='Exercise management commands')
    exercise_subparsers = exercise_parser.add_subparsers(dest='exercise_action')
    
    exercise_subparsers.add_parser('list', help='List all exercises')
    start_parser = exercise_subparsers.add_parser('start', help='Start an exercise')
    start_parser.add_argument('exercise_id', help='Exercise ID to start')
    
    complete_parser = exercise_subparsers.add_parser('complete', help='Mark exercise as complete')
    complete_parser.add_argument('exercise_id', help='Exercise ID to complete')
    
    # Track commands
    track_parser = subparsers.add_parser('track', help='Time tracking commands')
    track_subparsers = track_parser.add_subparsers(dest='track_action')
    
    track_subparsers.add_parser('start', help='Start study session timer')
    track_subparsers.add_parser('stop', help='Stop study session timer')
    track_subparsers.add_parser('status', help='Show current session status')
    
    args = parser.parse_args()
    
    if not args.command:
        parser.print_help()
        sys.exit(1)
    
    # Initialize database
    db = Database()
    db.init_db()
    
    # Initialize config
    config = Config()
    
    # Route commands
    if args.command == 'lab':
        lab_cmd = LabCommands(db, config)
        if args.lab_action == 'setup':
            lab_cmd.setup()
        elif args.lab_action == 'list':
            lab_cmd.list_vms()
        elif args.lab_action == 'destroy':
            lab_cmd.destroy()
        elif args.lab_action == 'snapshot':
            lab_cmd.snapshot()
        else:
            lab_parser.print_help()
    
    elif args.command == 'progress':
        progress_cmd = ProgressCommands(db, config)
        if args.progress_action == 'show':
            progress_cmd.show()
        elif args.progress_action == 'update':
            progress_cmd.update()
        elif args.progress_action == 'export':
            progress_cmd.export()
        else:
            progress_parser.print_help()
    
    elif args.command == 'exercise':
        exercise_cmd = ExerciseCommands(db, config)
        if args.exercise_action == 'list':
            exercise_cmd.list_exercises()
        elif args.exercise_action == 'start':
            exercise_cmd.start(args.exercise_id)
        elif args.exercise_action == 'complete':
            exercise_cmd.complete(args.exercise_id)
        else:
            exercise_parser.print_help()
    
    elif args.command == 'track':
        track_cmd = TrackCommands(db, config)
        if args.track_action == 'start':
            track_cmd.start()
        elif args.track_action == 'stop':
            track_cmd.stop()
        elif args.track_action == 'status':
            track_cmd.status()
        else:
            track_parser.print_help()

if __name__ == "__main__":
    main()

