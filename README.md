# 💼 JobPortal - AI Job Portal

A full-stack job portal built with React frontend and Python FastAPI backend.

## 🚀 Live Features

- 🔐 User Authentication (Register/Login)
- 💼 Job listings with search & filters
- 📝 Job application with cover letter
- 📊 User dashboard with application tracking
- ⚙️ Admin panel (post jobs, manage applications)
- 🏷️ Application status tracking (Pending/Reviewed/Accepted/Rejected)

## 🛠️ Tech Stack

**Frontend:** React.js, React Router, Axios

**Backend:** Python, FastAPI, Pydantic

**Storage:** In-memory (easily extendable to PostgreSQL)

## ⚙️ Installation & Setup

### Backend
```bash
cd backend
pip install fastapi uvicorn python-multipart pydantic
python -m uvicorn main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## 📁 Project Structure

job-portal/
├── backend/
│   └── main.py      # FastAPI server with all routes
└── frontend/
└── src/
├── components/  # Navbar
└── pages/       # All pages

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /jobs | Get all jobs |
| POST | /register | Register user |
| POST | /login | Login user |
| POST | /apply | Apply for job |
| GET | /applications/{email} | Get user applications |