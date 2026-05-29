# 🎓 Exam Portal Application

A Full Stack Online Examination Platform built using React.js, Spring Boot, and MySQL. The application allows students to take online tests and enables administrators to manage exams, questions, and user performance through a dedicated admin dashboard.

---

## 🚀 Features

### 👨‍🎓 Student Features

- User Registration & Login
- Secure Authentication
- Browse Available Exams
- Attempt MCQ-Based Tests
- Instant Score Calculation
- View Results and Performance
- Responsive User Interface
- Category-wise Exams

### 👨‍💼 Admin Features

- Admin Login
- Create New Exams
- Add MCQ Questions
- Update Questions
- Delete Questions
- Manage Categories
- View All Exams
- Monitor User Performance
- Manage Test Content

---

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Maven

### Database
- MySQL

### Development Tools
- Eclipse / IntelliJ IDEA
- VS Code
- Postman
- Git & GitHub

---

## 📂 Project Architecture

```text
Exam-Portal
│
├── frontend (React.js)
│   ├── Components
│   ├── Pages
│   ├── Services
│   ├── Routes
│   └── Assets
│
├── backend (Spring Boot)
│   ├── Controller
│   ├── Service
│   ├── Repository
│   ├── Entity
│   ├── DTO
│   └── Configuration
│
└── Database (MySQL)
```

---

## 🎯 Exam Categories

- Core Java
- Advanced Java
- Python
- MySQL
- JavaScript
- Data Structures & Algorithms

---

## ⚙️ Backend Setup

### Clone Repository

```bash
git clone https://github.com/Deepak8767/exam-portal.git
```

### Create Database

```sql
CREATE DATABASE exam_portal;
```

### Configure MySQL

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/exam_portal
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
```

### Run Backend

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8081
```

---

## ⚙️ Frontend Setup

Navigate to frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start React application:

```bash
npm start
```

Frontend URL:

```text
http://localhost:3000
```

---

# 📸 Application Screenshots

## 📸 Screenshots

### Login Page
<img width="1899" height="930" alt="Screenshot 2026-05-29 163814" src="https://github.com/user-attachments/assets/5d6a61cb-5398-4ac5-8c46-2201ff61fa7f" />

### Home Page
<img width="1908" height="917" alt="Screenshot 2026-05-29 164043" src="https://github.com/user-attachments/assets/8e75dcc4-7f32-48c7-a8ee-cd32bec54a62" />

### Dashboard
<img width="1904" height="879" alt="Screenshot 2026-05-29 164005" src="https://github.com/user-attachments/assets/f19868de-3e9e-411b-aed2-cb9fad21da3e" />

### Exam Page
<img width="1903" height="915" alt="Screenshot 2026-05-29 164110" src="https://github.com/user-attachments/assets/01831283-f4f8-4cc5-afa2-2f58aecfdec3" />

### Result Page
<img width="1895" height="915" alt="Screenshot 2026-05-29 164139" src="https://github.com/user-attachments/assets/badda8da-f3d4-4bda-bbb4-5572896231f8" />


## ➕ Add Question Page
<img width="1898" height="914" alt="Screenshot 2026-05-29 163903" src="https://github.com/user-attachments/assets/7e30b233-aac3-42a3-a684-c8d4cf28eb90" />


## 📚 Manage Exams
<img width="1915" height="920" alt="Screenshot 2026-05-29 163834" src="https://github.com/user-attachments/assets/5bafff5c-45cb-42f5-b903-0287ee3ed371" />

---

## 🔮 Future Enhancements

- JWT Authentication
- Timer-Based Exams
- Leaderboard
- Certificate Generation
- Email Notifications
- Performance Analytics
- AI-Based Question Generation
- Coding Assessment Module

---

## 👨‍💻 Developer

**Deepak Deore**

- Email: your-email@example.com
- GitHub: https://github.com/Deepak8767

---

## ⭐ Contributing

Contributions, issues, and feature requests are welcome.

---
