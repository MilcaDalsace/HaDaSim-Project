from fastapi import APIRouter        # כלי לבניית ראוטר
from models import TeacherLogin, Teacher     # מבנה הנתונים של הכניסה
from services import teachers as teacher_service  # מייבא את כל הלוגיקה

router = APIRouter()  # יוצר ראוטר חדש

# מגדיר נתיב POST על הכתובת /login
# כשמגיעה בקשה כאן — היא עוברת ישר ל-service
@router.post("/login")
async def login(data: TeacherLogin):
    return await teacher_service.login_teacher(data)

@router.post("/createTeacher")
async def create_teacher(data: Teacher):
    return await teacher_service.create_teacher(data)
