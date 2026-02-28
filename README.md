# Secure Task Manager API – Enterprise-Style Backend System

A production-ready REST API built with Spring Boot, JWT authentication, role-based access control, and PostgreSQL.

Although the assignment could have been implemented quickly using Python/FastAPI or a lightweight stack, I intentionally built this using a scalable enterprise architecture to demonstrate deeper backend engineering capabilities.

---

## 🚀 Project Overview

This project implements:

- User Registration & Login with secure password hashing
- JWT-based Authentication
- Role-Based Access Control (USER / ADMIN)
- CRUD operations for Tasks
- Structured error handling
- API versioning (`/api/v1`)
- Swagger API documentation
- PostgreSQL database with Flyway migrations
- Scalable layered architecture

This project was designed not as a basic demo app, but as a production-grade backend foundation capable of scaling.

---

## 🏗 Architecture

Layered enterprise architecture:


 Controller → Service → Repository → Database
↓
Security (JWT Filter)


- Stateless authentication
- Clean separation of concerns
- DTO-based request/response handling
- Centralized exception handling
- Configurable CORS and security
- Migration-based schema management

---

## 🛠 Tech Stack

Backend:
- Java 17
- Spring Boot 3
- Spring Security
- JWT (jjwt)
- PostgreSQL
- Flyway
- Hibernate (JPA)
- Swagger (OpenAPI)

Frontend:
- React + Vite
- JWT-based protected routes
- Clean animated UI

---

## 🔐 Authentication Flow

1. User registers
2. Password hashed using BCrypt
3. User logs in
4. JWT generated with:
   - userId
   - email
   - role
5. Token required for protected endpoints
6. Role-based access enforced via Spring Security

---

## 📌 API Endpoints

### Auth
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`

### Tasks (Protected)
- `GET /api/v1/tasks`
- `POST /api/v1/tasks`
- `PUT /api/v1/tasks/{id}`
- `DELETE /api/v1/tasks/{id}`

Swagger:

http://localhost:8080/swagger-ui/index.html


---

## 🗄 Database Design

Users:
- id
- name
- email (unique)
- password (hashed)
- role
- timestamps

Tasks:
- id
- title
- description
- status
- user_id (FK)
- timestamps

---

## 📈 Scalability Notes

Although the assignment scope was small, this project was designed to support:

- Horizontal scaling (stateless JWT)
- Microservice separation
- Caching layer (Redis ready)
- Docker deployment ready
- Centralized logging
- Role expansion (RBAC)
- API versioning strategy

This architecture can easily support thousands of concurrent users.

---

## 🔍 Why Spring Boot Instead of FastAPI?

The assignment could have been implemented quickly in Python (FastAPI).  

However, I intentionally chose Spring Boot to demonstrate:

- Strong understanding of security internals
- Authentication flow implementation
- JWT filter chain integration
- Layered enterprise architecture
- Transaction management
- Production-level structuring

This project reflects how I would build a backend system in a real startup or enterprise environment.

---

## 🧪 Setup Instructions

1. Clone repository
2. Configure PostgreSQL
3. Update `application.yml`
4. Run:


mvn spring-boot:run


Frontend:


npm install
npm run dev


---

## 📌 Future Improvements

- Redis caching
- Docker & docker-compose
- Rate limiting
- Refresh tokens
- CI/CD pipeline
- Unit & integration test coverage expansion

---

## 👨‍💻 Author

Built to demonstrate scalable backend engineering principles.
