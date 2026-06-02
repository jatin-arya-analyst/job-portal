from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uuid
from datetime import datetime

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── In-memory storage ───
jobs_db = [
    {"id": "1", "title": "Frontend Developer", "company": "TechCorp India", "location": "Bangalore", "type": "Full-time", "salary": "8-12 LPA", "skills": ["React", "JavaScript", "CSS"], "description": "We are looking for a skilled Frontend Developer to build amazing user interfaces using React.js.", "posted": "2 days ago"},
    {"id": "2", "title": "Python Backend Developer", "company": "DataSoft", "location": "Hyderabad", "type": "Full-time", "salary": "10-15 LPA", "skills": ["Python", "FastAPI", "PostgreSQL"], "description": "Join our backend team to build scalable APIs using Python and FastAPI.", "posted": "1 day ago"},
    {"id": "3", "title": "Full Stack Developer", "company": "StartupXYZ", "location": "Remote", "type": "Remote", "salary": "12-18 LPA", "skills": ["React", "Node.js", "MongoDB"], "description": "Looking for a full stack developer to work on exciting projects from day one.", "posted": "3 days ago"},
    {"id": "4", "title": "UI/UX Designer", "company": "DesignHub", "location": "Mumbai", "type": "Full-time", "salary": "6-10 LPA", "skills": ["Figma", "Adobe XD", "Prototyping"], "description": "Create beautiful and intuitive designs for web and mobile applications.", "posted": "5 days ago"},
    {"id": "5", "title": "Data Scientist", "company": "AI Solutions", "location": "Pune", "type": "Full-time", "salary": "15-25 LPA", "skills": ["Python", "Machine Learning", "TensorFlow"], "description": "Work on cutting-edge AI projects and build machine learning models.", "posted": "1 day ago"},
    {"id": "6", "title": "DevOps Engineer", "company": "CloudTech", "location": "Delhi", "type": "Full-time", "salary": "12-20 LPA", "skills": ["AWS", "Docker", "Kubernetes"], "description": "Manage cloud infrastructure and build CI/CD pipelines for our products.", "posted": "4 days ago"},
]

users_db = []
applications_db = []

# ─── Models ───
class User(BaseModel):
    name: str
    email: str
    password: str
    role: str = "jobseeker"
    skills: Optional[List[str]] = []

class LoginModel(BaseModel):
    email: str
    password: str

class Application(BaseModel):
    job_id: str
    user_email: str
    user_name: str
    cover_letter: Optional[str] = ""

class Job(BaseModel):
    title: str
    company: str
    location: str
    type: str
    salary: str
    skills: List[str]
    description: str

# ─── Routes ───
@app.get("/")
def root():
    return {"message": "Job Portal API running!"}

@app.get("/jobs")
def get_jobs(search: Optional[str] = None, location: Optional[str] = None, type: Optional[str] = None):
    jobs = jobs_db
    if search:
        jobs = [j for j in jobs if search.lower() in j["title"].lower() or search.lower() in j["company"].lower() or any(search.lower() in s.lower() for s in j["skills"])]
    if location and location != "All":
        jobs = [j for j in jobs if location.lower() in j["location"].lower()]
    if type and type != "All":
        jobs = [j for j in jobs if j["type"] == type]
    return jobs

@app.get("/jobs/{job_id}")
def get_job(job_id: str):
    job = next((j for j in jobs_db if j["id"] == job_id), None)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

@app.post("/jobs")
def create_job(job: Job):
    new_job = job.dict()
    new_job["id"] = str(uuid.uuid4())
    new_job["posted"] = "Just now"
    jobs_db.append(new_job)
    return new_job

@app.delete("/jobs/{job_id}")
def delete_job(job_id: str):
    global jobs_db
    jobs_db = [j for j in jobs_db if j["id"] != job_id]
    return {"message": "Job deleted"}

@app.post("/register")
def register(user: User):
    if any(u["email"] == user.email for u in users_db):
        raise HTTPException(status_code=400, detail="Email already registered")
    new_user = user.dict()
    new_user["id"] = str(uuid.uuid4())
    users_db.append(new_user)
    return {"message": "Registered successfully", "user": {"name": user.name, "email": user.email, "role": user.role}}

@app.post("/login")
def login(data: LoginModel):
    user = next((u for u in users_db if u["email"] == data.email and u["password"] == data.password), None)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return {"message": "Login successful", "user": {"name": user["name"], "email": user["email"], "role": user["role"], "skills": user["skills"]}}

@app.post("/apply")
def apply_job(application: Application):
    if any(a["job_id"] == application.job_id and a["user_email"] == application.user_email for a in applications_db):
        raise HTTPException(status_code=400, detail="Already applied")
    new_app = application.dict()
    new_app["id"] = str(uuid.uuid4())
    new_app["status"] = "Pending"
    new_app["applied_at"] = datetime.now().strftime("%Y-%m-%d")
    applications_db.append(new_app)
    return {"message": "Applied successfully"}

@app.get("/applications/{user_email}")
def get_applications(user_email: str):
    user_apps = [a for a in applications_db if a["user_email"] == user_email]
    result = []
    for app in user_apps:
        job = next((j for j in jobs_db if j["id"] == app["job_id"]), None)
        if job:
            result.append({**app, "job_title": job["title"], "company": job["company"]})
    return result

@app.get("/admin/applications")
def get_all_applications():
    result = []
    for app in applications_db:
        job = next((j for j in jobs_db if j["id"] == app["job_id"]), None)
        if job:
            result.append({**app, "job_title": job["title"], "company": job["company"]})
    return result

@app.put("/applications/{app_id}/status")
def update_status(app_id: str, status: dict):
    app = next((a for a in applications_db if a["id"] == app_id), None)
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    app["status"] = status["status"]
    return {"message": "Status updated"}