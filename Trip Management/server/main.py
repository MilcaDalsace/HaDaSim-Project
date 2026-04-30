from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import  teachers, students

app = FastAPI()

# CORS middleware configuration to allow requests from any origin
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# connecting routes to the app
app.include_router(teachers.router, prefix="/api/teachers")
app.include_router(students.router, prefix="/api/students")