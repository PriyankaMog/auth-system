# Authentication & Authorization System

## Introduction

This project is a backend authentication and authorization system developed using Node.js, Express.js, and MongoDB.

It provides:

- User Registration
- User Login
- JWT Authentication
- Role-Based Authorization

---

# Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

---

# Setup Instructions

## Install Dependencies

```bash
npm install
```

## Start Server

```bash
npm run dev
```

Server runs on:

```bash
http://localhost:5000
```

---

# API Endpoints

## Register User

### POST

```bash
/api/auth/register
```

### Sample Request

```json
{
  "name": "Priya",
  "email": "priya@gmail.com",
  "password": "123456",
  "role": "student"
}
```

### Sample Response

```json
{
  "message": "User registered successfully"
}
```

---

# Login User

### POST

```bash
/api/auth/login
```

### Sample Request

```json
{
  "email": "priya@gmail.com",
  "password": "123456"
}
```

### Sample Response

```json
{
  "token": "sample_token"
}
```
