from fastapi import APIRouter
from models import Student
from services import students as students_service  


router = APIRouter()

@router.post("/createStudent")
async def create_student(data: Student):
    return await students_service.create_student(data)

@router.get("/getStudentsLocations")
async def getStudentsLocations():
    return await students_service.getStudentsLocations()

@router.get("/getStudentById/{id:int}")
async def get_student_by_id(id: int):
    return await students_service.get_student_by_id(id)









# GET — שליפת כל התלמידים
@router.get("/")
async def get_students():
    response = supabase.table("Students").select("*").execute()
    return response.data

# GET — תלמיד לפי ID
@router.get("/{student_id}")
async def get_Student(student_id: int):
    response = supabase.table("Students").select("*").eq("id", student_id).execute()
    if not response.data:
        raise HTTPException(status_code=404, detail="Student not found")
    return response.data[0]



# PUT — עדכון תלמיד
@router.put("/{student_id}")
async def update_Student(student_id: int, student: Student):
    response = (
        supabase.table("Students")
        .update(student.model_dump())
        .eq("id", student_id)
        .execute()
    )
    return response.data[0]

# DELETE — מחיקת תלמיד
@router.delete("/{student_id}")
async def delete_student(student_id: int):
    supabase.table("Students").delete().eq("id", student_id).execute()
    return {"message": "Student deleted"}