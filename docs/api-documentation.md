# API Documentation

## Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Progress

- `GET /api/progress/` - Get user progress
- `POST /api/progress/` - Update progress

### Exercises

- `GET /api/exercises/` - List all exercises
- `GET /api/exercises/{exercise_id}` - Get exercise details

## Authentication

Most endpoints require authentication. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

