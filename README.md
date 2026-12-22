Smart Study Planner

Project Description

Smart Study Planner is a web application that helps students organize their study sessions, set reminders, manage study tasks, and track their study progress.

Features

- User Registration and Login
- Add Study Sessions
- Edit and Delete Sessions
- Set Study Reminders
- Mark Sessions as Completed or Pending
- View Dashboard Statistics
- Track Study Progress
- Store Study Sessions in MongoDB

Technologies Used

- Frontend: React.js, CSS
- Backend: Node.js, Express.js
- Database: MongoDB
- Authentication: JWT and bcryptjs

Project Structure

- client/client-new – Frontend application
- server – Backend application
- server/models – Database models
- server/routes – API routes

Installation and Setup

Backend

1. Open the server folder.
2. Run "npm install".
3. Create a ".env" file with the required environment variables.
4. Run "node server.js".

Frontend

1. Open "client/client-new".
2. Run "npm install".
3. Run "npm run dev".
4. Open the local URL shown in the terminal.

Environment Variables

Create a ".env" file in the server folder with:

- "PORT"
- "MONGO_URI"
- "JWT_SECRET"

Do not upload the ".env" file to GitHub.

API Endpoints

Method| Endpoint| Purpose
POST| "/api/auth/register"| Register user
POST| "/api/auth/login"| Login user
POST| "/api/sessions/add"| Add session
GET| "/api/sessions/all/:userId"| Get sessions
PUT| "/api/sessions/update/:id"| Update session
DELETE| "/api/sessions/delete/:id"| Delete session

Screenshots

Add screenshots of:

- Login Page
- Dashboard
- Add Study Session
- Progress Summary

AI Prompts Used

1. Prompt: Create a Smart Study Planner using React.
   
   - Note: Used the generated structure and corrected the component code.

2. Prompt: Connect React frontend with Node.js and Express backend.
   
   - Note: Corrected API connection and server configuration.

3. Prompt: Store study sessions using MongoDB.
   
   - Note: Corrected database model and API operations.

Project Type

Individual Project

Live Demo

If deployment is unavailable, a screen recording of the application running locally can be provided.

