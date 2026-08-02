# 🎓 Board Exam Subject Selection System

A full-stack web application designed to simplify and digitize the process of student registration, school management, admission processing, and board exam subject selection.

The system provides a structured platform where students and schools can manage academic information efficiently, while administrators can monitor and manage the overall process through an admin dashboard.

---

## 🚀 Features

- 🔐 User Authentication using JWT
- 👨‍🎓 Student Registration
- 🏫 School Registration & Management
- 📚 Subject Management
- 📝 Board Exam Subject Selection
- 📊 Admission Result Processing
- 💳 Payment Management
- 📱 QR Code Generation
- 👨‍💼 Admin Dashboard
- 🔄 REST API Integration
- 🌐 Responsive React Frontend
- 🔒 Role-Based Access Control

---

## 🛠️ Tech Stack

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT
- Django CORS Headers

### Frontend
- React.js
- Vite
- React Router
- Axios
- HTML5
- CSS3
- JavaScript

### Additional Technologies
- QR Code
- Pillow
- REST APIs
- Git
- GitHub

---

## 📂 Project Structure

```text
BOARD-EXAM-SUBJECT-SELECT/
│
├── backend/
│   ├── accounts/
│   ├── admissions/
│   ├── schools/
│   ├── payments/
│   ├── admission_portal/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/pijush-pakrashi/BOARD-EXAM-SUBJECT-SELECT.git
cd BOARD-EXAM-SUBJECT-SELECT
```

### 2. Backend Setup

```bash
cd backend

python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run database migrations:

```bash
python manage.py migrate
```

Start Django Server:

```bash
python manage.py runserver
```

Backend will normally run at:

```text
http://127.0.0.1:8000/
```

---

## 💻 Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite will display the frontend URL in the terminal, normally:

```text
http://localhost:5173/
```

---

## 🔐 Authentication

The application uses **JWT (JSON Web Token) Authentication** to provide secure login and protected API access.

JWT helps manage authenticated users without maintaining traditional server-side sessions.

---

## 📌 Main Modules

### 👨‍🎓 Student Module
Students can register and manage their academic information.

### 🏫 School Module
Schools and academic information can be managed through the system.

### 📚 Subject Selection
Students can select appropriate subjects for their board examination.

### 📝 Admission Module
Handles student academic information and admission-related processing.

### 💳 Payment Module
Supports payment-related functionality and QR code generation.

### 👨‍💼 Admin Module
Administrators can monitor and manage the application's major operations.

---

## 🎯 Project Objective

The main objective of this project is to digitize academic registration and board examination subject selection processes.

It aims to reduce manual paperwork, minimize data-entry errors, improve transparency, and provide students, schools, and administrators with an easy-to-use centralized platform.

---

## 🔮 Future Scope

Future versions of the system can include:

- Online payment gateway integration
- Email and SMS notifications
- Automated admit card generation
- Board examination registration
- Student document verification
- Advanced analytics dashboard
- Result publishing
- Cloud deployment
- Mobile application
- AI-based subject recommendations

---

## 👨‍💻 Developer

**Pijush Pakrashi**

Computer Science & Engineering  
Python | Django | REST API | React | SQL

---

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.

---

## 📄 Disclaimer

This project is developed for educational and academic purposes.
