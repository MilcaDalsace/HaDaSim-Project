from fastapi import APIRouter
from models import Student, Location
from services import students as students_service  


router = APIRouter()

# Create a new student
@router.post("/createStudent")
async def create_student(data: Student):
    return await students_service.create_student(data)

# Get Student by ID
@router.get("/getStudentById/{id:int}")
async def get_student_by_id(id: int):
    return await students_service.get_student_by_id(id)

# Get Students's locations
@router.get("/getStudentsLocations")
async def getStudentsLocations():
    return await students_service.getStudentsLocations()

# Set Student location
@router.post("/setStudentLocation")
async def setStudentLocation(location: Location):
    return await students_service.setStudentLocation(location)