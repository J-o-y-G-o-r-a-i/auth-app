# Auth App

This is a auth app testing project for Backend development built using the Postgresql, Fastify, React and Node.js . This project allows users simple signup and login. Store login credintials into Postgres database.

## Getting Started

These instructions will help you set up the project on your local machine for development and testing purposes.

### Prerequisites

- Node.js, Postgresql and npm installed on your machine

### Installation

1. Fork the repository on GitHub.
2. Clone the repository to your local machine.
3. Create a postgresql database in local machine authdb and run this query in this database " CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );"
4. Navigate to the backend directory and create a new file named `.env`.
5. Add your Postgresql database password to the `.env` file in the following format: `PASSWORD="password"`.
6. In the backend directory, run `npm install` to install the necessary dependencies.
7. Start the backend by running `node server.js`.
8. Navigate to the client directory and run `npm install` to install the necessary dependencies.
9. Start the client by running `npm run dev`.
