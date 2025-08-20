# JWT Authentication Project

This project demonstrates the implementation of JWT (JSON Web Token) authentication in a Node.js application.

## Folder Structure

```
/Home/node/app/jwt/
├── readme.md
├── index.js
├── auth.server.js
├── eslint.config.mjs
├── package.json
└── .env
```

- **index.js/**: Handles request logic, contains JWT authentication middleware.
- **auth.server.js/**: Generates an access token and refresh token when a user successfully logs in and signs up.
- **eslint.config.mjs/**: Defines lintng rules using eslint.
- **package.json/**: App details and dependecy details.

## Purpose

The main goal is to provide a secure authentication mechanism using JWTs for Node.js applications. It covers user registration, login, and protected routes.

## Getting Started

1. Install dependencies:
    ```bash
    npm install
    ```
2. Set environment variables in `.env`.
3. Run the application:
    ```bash
    npm run dev
    ```
    ```bash
    npm run authDev
    ```

## Features

- User registration and login
- JWT-based authentication
- Protected API endpoints
- Genaret access tokens and refresh tokens

## License

MIT