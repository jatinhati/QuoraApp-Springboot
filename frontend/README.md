# Quora Clone Frontend

A React-based frontend for the Quora clone application that integrates with your Spring Boot backend.

## Features

- **Home Page**: Browse all questions with pagination
- **Question Details**: View questions with answers and nested comments
- **Ask Questions**: Create new questions with tags
- **User Profiles**: View user feeds and follow tags
- **Responsive Design**: Works on desktop and mobile devices

## API Integration

The frontend integrates with all your backend APIs:

### User APIs
- `GET /api/v1/users` - Get all users
- `GET /api/v1/users/{id}` - Get user by ID
- `POST /api/v1/users` - Create user
- `DELETE /api/v1/users/{id}` - Delete user
- `POST /api/v1/users/{userId}/followTag/{tagId}` - Follow tag

### Question APIs
- `GET /api/v1/questions` - Get questions with pagination
- `GET /api/v1/questions/{id}` - Get question by ID
- `POST /api/v1/questions` - Create question
- `DELETE /api/v1/questions/{id}` - Delete question

### Answer APIs
- `GET /api/v1/answers/question/{questionId}` - Get answers for question
- `GET /api/v1/answers/{id}` - Get answer by ID
- `POST /api/v1/answers` - Create answer
- `DELETE /api/v1/answers/{id}` - Delete answer

### Comment APIs
- `GET /api/v1/comments/answer/{answerId}` - Get comments for answer
- `GET /api/v1/comments/comment/{commentId}` - Get replies for comment
- `POST /api/v1/comments` - Create comment
- `DELETE /api/v1/comments/{id}` - Delete comment

### Tag APIs
- `GET /api/v1/tags` - Get all tags
- `POST /api/v1/tags` - Create tag
- `DELETE /api/v1/tags/{id}` - Delete tag

### Feed API
- `GET /api/v1/feed/{userId}` - Get personalized user feed

## Setup Instructions

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Make sure your backend is running**:
   - The frontend is configured to proxy API requests to `http://localhost:8080`
   - Start your Spring Boot backend on port 8080

5. **Access the application**:
   - Open http://localhost:3000 in your browser

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header/
│   │   ├── QuestionCard/
│   │   ├── AnswerCard/
│   │   ├── AnswerForm/
│   │   ├── CommentCard/
│   │   ├── CommentForm/
│   │   └── TagList/
│   ├── pages/
│   │   ├── Home/
│   │   ├── QuestionDetail/
│   │   ├── AskQuestion/
│   │   └── UserProfile/
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Key Components

- **Header**: Navigation with user selection and main menu
- **Home**: Main feed with questions and sidebar with tags
- **QuestionDetail**: Full question view with answers and comments
- **AskQuestion**: Form to create new questions
- **UserProfile**: User dashboard with personalized feed and tag following

## Technologies Used

- React 18
- React Router DOM for navigation
- Axios for API calls
- CSS Modules for styling
- Responsive design principles

## Development Notes

- The app uses a proxy configuration to forward API calls to your backend
- User authentication is simplified - users are selected from a dropdown
- All forms include proper validation and error handling
- The UI follows modern design principles similar to Quora
- Comments support nested replies with depth limiting
- Pagination is implemented for questions, answers, and comments