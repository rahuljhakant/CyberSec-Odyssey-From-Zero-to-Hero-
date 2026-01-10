"""Input validation utilities"""

def validate_exercise_id(exercise_id):
    """Validate exercise ID format"""
    if not exercise_id or not isinstance(exercise_id, str):
        return False
    # Add validation logic
    return True

def validate_status(status):
    """Validate status value"""
    valid_statuses = ['not_started', 'in_progress', 'completed']
    return status in valid_statuses

