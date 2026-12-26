# 🦷 Dental Appointment

A modern dental appointment booking platform built with React, TypeScript, and Node.js. The application allows users to explore dental services, view doctors, and book appointments through a clean and responsive interface.

## ✨ Features

- Browse available dental services
- Explore doctors and their specialties
- Book dental appointments
- Manage appointment selections
- Responsive user interface
- Feature-based modular frontend architecture
- RESTful backend API

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Zustand
- React Router
- Framer Motion

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose

## 📁 Project Structure

```text
dental-appointment/
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── features/
│   │   │   ├── appointments/
│   │   │   ├── auth/
│   │   │   └── doctors/
│   │   ├── pages/
│   │   ├── shared/
│   │   └── types/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middlewares/
│   │   ├── modules/
│   │   ├── app.ts
│   │   └── server.ts
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🏗️ Architecture

The project follows a **Monorepo structure**, keeping the frontend and backend in a single Git repository.

The frontend uses a **Feature-Based Modular Architecture**, organizing application code by business features rather than technical file types.

The backend is organized into modular components to keep business logic maintainable and scalable.

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/MD-Designer/dentcare
cd dental-appointment
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Start the frontend

```bash
npm run dev
```

### 4. Install backend dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 5. Start the backend

```bash
npm run dev
```

## 🔐 Environment Variables

Create a `.env` file inside the backend directory and configure the required environment variables.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Never commit your actual `.env` file to GitHub.

## 🚀 Project Status

This project is currently under development. New features and improvements will be added progressively.

## 👨‍💻 Author

**Milad Ghorbani**

