from fastapi import APIRouter
from models import TeacherLogin, Teacher
from services import teachers as teacher_service

router = APIRouter()


@router.post("/login")
async def login(data: TeacherLogin):
    return await teacher_service.login_teacher(data)

@router.post("/createTeacher")
async def create_teacher(data: Teacher):
    return await teacher_service.create_teacher(data)
