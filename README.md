# Fullstack MERN Movie App

A full-stack movie application built using the MERN stack (MongoDB, Express, React, Node.js).

## Project Structure

The project is divided into two main folders:

-   **client**: Contains the React frontend application.
-   **server**: Contains the Node.js/Express backend application.

## Prerequisites

Before you begin, ensure you have met the following requirements:

-   **Node.js**: Installed on your machine.
-   **MongoDB**: A running MongoDB instance (local or Atlas).

## Getting Started

### 1. Setup Server (Backend)

Navigate to the `server` directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
# or
yarn install
```

Create a `.env` file in the `server` directory and add your environment variables (e.g., MongoDB connection string, JWT secret).

Start the server:

```bash
npm start
```

The server should now be running (default port is usually 5000 or specified in your `.env`).

### 2. Setup Client (Frontend)

Navigate to the `client` directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
# or
yarn install
```

Start the client application:

```bash
npm start
```

The application should now be running on `http://localhost:3000`.

## Features

-   Browse movies
-   View movie details
-   (Add other features here based on application functionality)

## License

This project is licensed under the MIT License.
