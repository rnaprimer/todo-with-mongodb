# 🚀 Todo Backend API

A production-ready backend built using Node.js, Express, MongoDB, and JWT authentication.

## 🔥 Features

* User Signup & Signin (JWT आधारित auth)
* Secure password hashing (bcrypt)
* Create / Delete / Fetch Todos
* Protected routes (middleware आधारित)

## 🛠️ Tech Stack

* Node.js + Express
* MongoDB + Mongoose
* JWT Authentication
* bcrypt

## 📦 API Endpoints

### Signup

POST /signup

```json
{
  "username": "test",
  "password": "123456"
}
```

### Signin

POST /signin
→ Returns JWT token

### Create Todo

POST /todo
Headers: authorization: TOKEN

### Get Todos

GET /todos

### Delete Todo

DELETE /todo/:id

## ⚙️ Setup

```bash
git clone <repo>
cd todo-backend
npm install
```

Create `.env`:

```
MONGO_URL=your_mongodb_url
JWT_SECRET=your_secret
```

Run:

```bash
nodemon index.js
```

## 🌍 Future Improvements

* Refresh tokens
* Rate limiting
* Role-based access
* Deployment scaling
