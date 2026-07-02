# The Data Hub

A RESTful API server built using **Node.js** and **Express.js** that demonstrates CRUD operations, custom middleware, and a mock authentication endpoint. This project was developed as part of a Full Stack Developer backend sprint to understand REST architecture and API development.

## Features

* RESTful API architecture
* Express.js server
* In-memory database using JavaScript arrays
* CRUD operations for blog posts
* Custom request logging middleware
* Mock login endpoint returning a sample JWT token
* JSON request and response handling
* API testing using Postman

---

## Tech Stack

* Node.js
* Express.js
* JavaScript
* REST API
* Postman

---

## Project Structure

```text
The-Data-Hub/
│── node_modules/
│── package.json
│── package-lock.json
│── server.js
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/Bhope-Varun/datahub.git
```

Navigate to the project folder:

```bash
cd datahub
```

Install dependencies:

```bash
npm install
```

---

## Run the Project

Start the server:

```bash
node server.js
```

The server runs on:

```text
http://localhost:5000
```

---

## API Endpoints

### 1. Get All Blog Posts

**GET**

```http
GET /posts
```

Example:

```text
http://localhost:5000/posts
```

---

### 2. Get Blog by ID

**GET**

```http
GET /posts/:id
```

Example:

```text
http://localhost:5000/posts/1
```

---

### 3. Create Blog

**POST**

```http
POST /posts
```

Request Body:

```json
{
  "id": 1,
  "title": "First Blog",
  "author": "Varun",
  "content": "Hello World"
}
```

---

### 4. Update Blog

**PUT**

```http
PUT /posts/1
```

Request Body:

```json
{
  "id": 1,
  "title": "Updated Blog",
  "author": "Varun",
  "content": "Updated Content"
}
```

---

### 5. Delete Blog

**DELETE**

```http
DELETE /posts/1
```

---

### 6. Mock Login

**POST**

```http
POST /login
```

Request Body:

```json
{
  "username": "admin",
  "password": "12345"
}
```

Response:

```json
{
  "token": "mock_jwt_token_123456789"
}
```

---

## Middleware

A custom middleware logs every incoming request with:

* HTTP Method
* Request URL
* Timestamp

Example:

```text
[GET] /posts - 10:15:20 AM
[POST] /posts - 10:16:05 AM
[PUT] /posts/1 - 10:17:10 AM
[DELETE] /posts/1 - 10:18:30 AM
```

---

## Testing

All endpoints were tested using **Postman**.

Supported operations:

* GET
* POST
* PUT
* DELETE
* Mock Authentication

---

## Future Enhancements

* Integrate MongoDB for persistent storage
* Implement real JWT authentication
* Add user registration
* Input validation
* Error handling improvements
* Deploy on Render for public access

---

## Author

**Bhope Varun**

Full Stack Developer | Node.js | Express.js | REST APIs
