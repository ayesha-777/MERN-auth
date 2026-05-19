# 🔐 MERN Authentication System

A full-stack authentication system built using the **MERN Stack (MongoDB, Express, React, Node.js)** with secure login, JWT authentication, OTP verification, and password reset functionality.

---

## ✨ Features

- 👤 Signup  
- 🔑 Secure Login  
- 🔐 JWT Authentication  
- 📩 OTP Email Verification  
- 🔄 Forgot Password Flow  
- 🔁 Reset Password via Email  
- 🛡️ Protected Routes (Middleware)  
- 📧 Welcome Email on Signup  
- 🔒 Password Hashing (bcrypt)  

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Axios
- Tailwind CSS  

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose  

### Authentication
- JWT (JSON Web Token)
- bcrypt.js
- Nodemailer  

---

## 📁 Project Structure

```
mern-auth/
├── frontend/
├── backend/
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/ayesha-777/MERN-auth.git
```

---

### 2. Install backend dependencies
```bash
cd backend
npm install
```

---

### 3. Install frontend dependencies
```bash
cd frontend
npm install
```

---

## ▶️ Run the Project

### Start Backend
```bash
cd backend
npm run dev
```

### Start Frontend
```bash
cd frontend
npm run dev
```

---

## 🔐 Environment Variables

Create a `.env` file inside backend:

```env
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
```

---

## 📌 API Routes

### Auth Routes
- POST `/api/auth/signup`
- POST `/api/auth/login`
- POST `/api/auth/logout`
- POST `/api/auth/send-verify-otp`
- POST `/api/auth/verify-account`
- GET `/api/auth/is-auth`
- POST `/api/auth/send-reset-OTP`
- POST `/api/auth/reset-password`

---

## 💡 Future Improvements

- Google OAuth Login
- Role-Based Access (Admin/User)
- User Profile Dashboard
- Dark Mode UI

---

## 👨‍💻 Author

**Ayesha Rafique**  
MERN Stack Developer

---

## ⭐ Support

If you like this project:
- ⭐ Star the repo
- Share it on LinkedIn