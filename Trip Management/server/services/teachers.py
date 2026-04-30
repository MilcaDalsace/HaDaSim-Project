from fastapi import APIRouter
from database import supabase
from models import Teacher, TeacherLogin
from .students import get_student_by_grade #, get_student_by_id


async def login_teacher(data: TeacherLogin):
    # שולח שאילתה ל-supabase: תחפש בטבלת teachers שורה שה-id_number שלה שווה למה שהגיע
    teacher_res = await get_teacher(data.id)
    print("teacher_res:", teacher_res)
    # שולח שאילתה נוספת: תחפש את כל התלמידות שה-grade_name שלהן שווה לכיתה של המורה
    students_res = await get_student_by_grade(teacher_res["grade_name"])

    # מחזיר את פרטי המורה ורשימת התלמידות יחד
    return {
        "teacher": teacher_res,
        "students": students_res
    }


# get teacher by ID
async def get_teacher(teacher_id: int):
    try:
        response = supabase.table("Teachers") \
            .select("id, name, grade_name") \
                .eq("id", teacher_id) \
                .maybe_single()\
                .execute()
        teacher= response.data
        teacher_result = {
            "id": teacher["id"],
            "name": teacher["name"],
            "grade_name": teacher["grade_name"]
        }
        return teacher_result
    except Exception as e:
        return (f"Error fetching student: {e}")

# Create a new teacher
async def create_teacher(data: Teacher):
    try:
        """ if get_student_by_id(data.id) is not None:
            return (f"Error creating teacher: ID already exists") """
        
        teacher = supabase.table("Teachers").insert(data.model_dump()).execute()
        teacher_res= teacher.data[0]
        students_res = await get_student_by_grade(teacher_res["grade_name"])

        # מחזיר את פרטי המורה ורשימת התלמידות יחד
        return {
            "teacher": teacher_res,
            "students": students_res
        }
    except Exception as e:
        return (f"Error creating student: {e}")