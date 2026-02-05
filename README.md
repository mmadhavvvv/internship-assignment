# Full-Stack Internship Assignment: TaskSphere

A scalable, secure, and modern MERN stack application designed for professional task management. This project features a robust REST API with Role-Based Access Control (RBAC) and a premium React-based frontend.

## 🚀 Key Features

### ✅ Backend (Primary Focus)
- **Security**: Password hashing with `bcryptjs` and stateless authentication using **JWT**.
- **Role-Based Access Control (RBAC)**: Distinct permissions for `user` and `admin` roles.
- **CRUD Operations**: Complete management of a "Tasks" entity.
- **Data Validation**: Request validation using `express-validator`.
- **API Versioning**: Scalable architecture using `/api/v1/` routing.
- **Documentation**: Living API documentation via **Swagger UI / OpenAPI 3.0**.
- **Error Handling**: Centralized middleware for consistent API responses.

### ✅ Frontend (Supportive)
- **Framework**: Built with **React.js** (Vite) for blazing fast performance.
- **Premium UI**: Styled with **Tailwind CSS**, featuring dark mode, glassmorphism, and smooth animations.
- **Responsive Design**: Works seamlessly across mobile, tablet, and desktop.
- **Protected Routes**: Dashboard access is restricted to authenticated users.
- **Interactive CRUD**: Real-time task creation, status updates, and deletion.

## 🛠️ Tech Stack
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Frontend**: React.js, Tailwind CSS, Lucide Icons, Framer Motion
- **Database**: MongoDB (Local or Atlas)
- **Auth**: JWT, Bcrypt.js
- **Validation**: Express-Validator
- **API Docs**: Swagger UI

## 📦 Scalability Note

### 1. Caching with Redis
To improve performance and reduce database bottlenecks, a **Redis** caching layer can be implemented for frequently accessed task lists or user profiles. This reduces latency significantly for High-Volume read operations.

### 2. Microservices Architecture
The current monolithic structure is modularly designed, allowing it to be split into microservices (e.g., `Auth-Service`, `Task-Service`, `Notification-Service`) as the application scale demands. Communication can be handled via REST or Message Brokers like **RabbitMQ** or **Apache Kafka**.

### 3. Load Balancing
Deploying multiple instances of the API behind a Load Balancer (like **Nginx** or **AWS ALB**) ensures high availability and horizontal scaling to handle thousands of concurrent requests.

### 4. Database Optimization
- **Indexing**: Proper indexing on `userId` and `createdAt` fields in MongoDB.
- **Sharding**: Horizontal scaling of the database to distribute data across multiple shards.

## 🛠️ Setup & Installation

### Prerequisites
- Node.js (v18+)
- MongoDB (Running locally on `mongodb://localhost:27017/internship_assignment`)

### Backend Setup
1. `cd backend`
2. `npm install`
3. Configure `.env` (already provided with defaults)
4. `npm run dev`
   - Server runs at: `http://localhost:5000`
   - API Docs: `http://localhost:5000/api/docs`

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`
   - App runs at: `http://localhost:5173`

## 📄 API Documentation
The API is fully documented using Swagger. Once the backend is running, navigate to:
`http://localhost:5000/api/docs`

## 👤 Author
**Vasu Tandon**
*Backend Developer Intern Candidate*
