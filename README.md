# 🧠 Full-Stack Task Management App

A **full-stack web application** built using **React.js** for the frontend and **Node.js + Express + MongoDB** for the backend.  
This app features **JWT authentication**, **profile management**, and full **CRUD operations** for managing tasks — including **search and filter** capabilities.

---
## 🚀 Features

### 🔐 Authentication & Security
- User registration and login using **JWT**
- Password hashing via **bcrypt**
- **Protected routes** with JWT middleware
- **Client-side & server-side validation**
- Centralized **error handling** for all API endpoints

### 👤 User Profile
- Fetch and display the logged-in user’s profile
- Update profile details (name, email)

### ✅ Tasks Management (CRUD)
- Create, Read, Update, and Delete tasks
- **Owner-only** access for editing/deleting tasks
- **Search and filter** tasks by title or description
- **Debounced search** to optimize API requests

### 💅 UI / UX
- Built with **React.js** and **Bootstrap**
- **Responsive** and mobile-friendly design
- **Dismissible alerts** for feedback messages
- **Dynamic Navbar** (Login/Logout visibility based on auth state)

### ⚙️ Scalability & Structure
- Clean, modular project structure
- Frontend and backend separated for flexibility
- Uses **environment variables** for configuration

---

## 🛠 Tech Stack

### **Frontend**
- React.js  
- React Router DOM  
- Axios  
- Bootstrap  

### **Backend**
- Node.js  
- Express.js  
- MongoDB + Mongoose  
- bcryptjs  
- jsonwebtoken  
- dotenv  
- cors  
- nodemon *(for development)*

---

## ⚙️ Installation & Setup

### **1️⃣ Clone the repository**
```bash
git clone <your-repo-url>
cd <your-repo-folder>

2️⃣ Backend Setup
cd backend
npm install

Create .env file inside backend:
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskapp
JWT_SECRET=your_jwt_secret_here

Run backend:
npm start
or for dev mode with auto-restart:
npx nodemon index.js

3️⃣ Frontend Setup
cd ../frontend
npm install

Run frontend:
npm start

Start backend:
Runs on: http://localhost:5000

Start frontend:
Runs on: http://localhost:3000

API Endpoints
Auth
POST /api/auth/register – Register new user
POST /api/auth/login – Login user
Profile
GET /api/user/profile – Get logged-in user profile
PUT /api/user/profile – Update profile
Tasks
POST /api/auth/tasks – Create task
GET /api/auth/tasks?search=keyword – Get tasks (searchable)
PUT /api/auth/tasks/:id – Update task
DELETE /api/auth/tasks/:id – Delete task


Testing with Postman
Register a new user.
Login to get a JWT token.
In Postman, set Authorization → Bearer <token> for protected routes.
Test CRUD endpoints for tasks.


Notes on Scaling
Frontend can be deployed to Vercel/Netlify.
Backend can be deployed to Render/Heroku/DigitalOcean.
Use MongoDB Atlas for cloud DB.
Add pagination for large datasets.
Implement role-based access for admin features (optional).

---
