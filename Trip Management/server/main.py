from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import  teachers, students, locations

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# חיבור הראוטים
#app.include_router(students.router, prefix="/students")
app.include_router(teachers.router, prefix="/api/teachers")
app.include_router(students.router, prefix="/api/students")
#app.include_router(locations.router, prefix="/locations")