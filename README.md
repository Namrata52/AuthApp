# AuthApp

A Node.js backend application that implements secure authentication and authorization with role-based access control. The project supports **Student** and **Admin** accounts, using **JWT** for authentication and **bcrypt** for password hashing.

## Features

* 🔐 User authentication with Login and Signup
* 👨‍🎓 Student role support
* 👨‍💼 Admin role support
* 🛡️ Role-based authorization and protected routes
* 🔑 JWT-based authentication
* 🔒 Password hashing using bcrypt
* 🪪 Token verification middleware to extract authenticated user information
* ⚙️ Modular backend architecture for easy extension and maintenance

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token (JWT)
* bcrypt

## Authentication Flow

1. A user signs up as either a **Student** or an **Admin**.
2. Passwords are securely hashed using **bcrypt** before being stored.
3. Upon successful login, the server generates a **JWT** containing user information.
4. The client includes the token in subsequent requests.
5. Authentication middleware verifies the token, extracts the user details, and authorizes access based on the assigned role.

## API Functionality

* Student Signup
* Student Login
* Admin Signup
* Admin Login
* Protected routes requiring valid JWT authentication
* Role-based access control for Student and Admin users

## Security

* Passwords are never stored in plain text.
* JWT is used for stateless authentication.
* Protected endpoints validate tokens before granting access.
* User information is extracted from verified JWT payloads to identify the authenticated user and enforce role-based permissions.

## Getting Started

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file and add the required configuration, for example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### Run the server

```bash
npm start
```

or, if using a development script:

```bash
npm run dev
```

## Project Purpose

This project demonstrates the implementation of secure authentication and authorization practices in a backend application. It provides a reusable foundation for applications requiring user login, protected routes, and role-based access control.
