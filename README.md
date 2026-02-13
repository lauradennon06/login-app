# Login Application - Admin & Customer Authentication

A full-stack login application built with **React.js** (frontend), **Express.js** (backend), and **PostgreSQL** (database). The app supports role-based authentication for Admin and Customer users with secure password hashing using bcrypt.

## Features

✅ **User Registration (SignUp)**

- Register as Admin or Customer
- Email validation to prevent duplicates
- Secure password hashing with bcrypt

✅ **User Login (SignIn)**

- Authenticate with email and password
- Password comparison with stored hashed password
- Role-specific welcome messages

✅ **Role-Based Management**

- Two user roles: Admin and Customer
- Different welcome messages based on role
- Role information stored in database

✅ **Responsive UI**

- Modern, clean interface
- Smooth transitions and animations
- Mobile-friendly design

## Project Structure

```
block72/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/
│   │   │   ├── SignUp.jsx   # Registration component
│   │   │   └── SignIn.jsx   # Login component
│   │   ├── App.jsx          # Main app component
│   │   ├── App.css
│   │   ├── index.css        # Global styles
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
│
└── backend/                  # Express backend API
    ├── routes/
    │   └── auth.js          # Authentication routes
    ├── server.js            # Express server setup
    ├── db.js                # PostgreSQL configuration
    ├── package.json
    ├── .env                 # Environment variables
    └── .gitignore
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **PostgreSQL** (v12 or higher)

## Installation & Setup

### 1. **Database Setup**

First, create a PostgreSQL database:

```bash
# Open PostgreSQL CLI
psql

# Create database
CREATE DATABASE login_app;

# Exit
\q
```

### 2. **Backend Setup**

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create a .env file (already provided with default values)
# Update .env with your PostgreSQL credentials if needed
# Default values:
# DB_USER=postgres
# DB_PASSWORD=password
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=login_app
# PORT=5000

# Start the backend server
npm run dev
# or
npm start
```

The backend will be running at `http://localhost:5000`

### 3. **Frontend Setup**

In a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be running at `http://localhost:3000`

## API Endpoints

### SignUp Endpoint

```
POST http://localhost:5000/api/auth/signup
Content-Type: application/json

Body:
{
  "email": "user@example.com",
  "password": "securepassword",
  "role": "customer" or "admin"
}

Response (201):
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "role": "customer"
  }
}
```

### SignIn Endpoint

```
POST http://localhost:5000/api/auth/signin
Content-Type: application/json

Body:
{
  "email": "user@example.com",
  "password": "securepassword"
}

Response (200):
{
  "message": "Welcome Customer, user@example.com",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "role": "customer"
  }
}
```

## Usage

1. **Open the application** at `http://localhost:3000`

2. **Create an Account (SignUp)**
   - Click "Sign Up" tab (default)
   - Enter your email
   - Enter a secure password
   - Select your role (Admin or Customer)
   - Click "Sign Up" button

3. **Log In (SignIn)**
   - Click "Sign In" tab
   - Enter your email
   - Enter your password
   - Click "Sign In" button
   - If successful, you'll see a welcome message with your role-specific greeting

## Database Schema

The application uses a single `users` table:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'customer')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Security Features

🔒 **Password Hashing**

- All passwords are hashed using bcrypt with 10 rounds
- Passwords are never stored in plain text

🔒 **Input Validation**

- Email format validation
- Required field validation
- Role validation (only 'admin' or 'customer')

🔒 **Database Constraints**

- Unique email constraint to prevent duplicate registrations
- Role check constraint in database

🔒 **Error Handling**

- Generic error messages to prevent user enumeration
- No sensitive information exposed in responses

## Technologies Used

### Frontend

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client for API requests

### Backend

- **Express.js** - Web framework
- **PostgreSQL** - Relational database
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests
- **dotenv** - Environment variables

## Troubleshooting

### Connection Refused Error

- Ensure PostgreSQL is running
- Check if the database `login_app` exists
- Verify `.env` file has correct database credentials

### Port Already in Use

- Backend: Change `PORT` in `.env`
- Frontend: Change port in `vite.config.js`

### CORS Error

- Ensure backend is running on port 5000
- Check that frontend URL matches CORS configuration

### Database Table Not Created

- Ensure you've run the backend server once to initialize the table
- Check PostgreSQL error logs

## Future Enhancements

- JWT token-based authentication
- Session management
- Email verification
- Password reset functionality
- Admin dashboard
- User profile management
- Activity logging

## License

MIT

## Author

Created as a learning project for full-stack authentication.
