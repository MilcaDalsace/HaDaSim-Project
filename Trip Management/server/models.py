from pydantic import BaseModel
from typing import Any

class TeacherLogin(BaseModel):
    id: int

class Teacher(BaseModel):
    id: int
    name: str
    grade_name: str

class Student(BaseModel):
    id: int
    name: str
    grade_name: str

class Location(BaseModel):
    location_json: Any