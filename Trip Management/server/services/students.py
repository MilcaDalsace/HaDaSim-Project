from database import supabase
from models import Student, Location
#from .teachers import get_teacher

# Create a new student
async def create_student(data: Student):
    try:
        """ if get_teacher(data.id) is not None:
            return (f"Error creating student: ID already exists") """
        
        response = supabase.table("Students").insert(data.model_dump()).execute()
        student_res= response.data[0]
        return student_res
    except Exception as e:
        return (f"Error creating student: {e}")


async def get_student_by_id(id: int):
    try:
        response = supabase.table("Students") \
            .select("id, name, grade_name") \
                .eq("id", id) \
                    .execute()
        
        students_result = response.data
        return students_result
    except Exception as e:
        return (f"Error fetching student: {e}")
    
# Get Student by class
async def get_student_by_grade(grade_name: str):
    try:
        response = supabase.table("Students") \
            .select("id, name, grade_name") \
                .eq("grade_name", grade_name) \
                    .execute()
        
        students_result = [
            {
                "id": s["id"],
                "name": s["name"],
                "grade_name": s["grade_name"]
            }
            for s in response.data
        ]
        return students_result
    except Exception as e:
        return (f"Error fetching student: {e}")

async def getStudentsLocations():
    try:
        response = supabase.table("Students") \
            .select("id, location") \
                    .execute()
        
        students_locations = [
            {
                #"id": s["id"],
                "location": s["location"]
            }
            for s in response.data
            if s.get("location") is not None
        ]
        return students_locations
    except Exception as e:
        return (f"Error fetching students locations: {e}")


async def setStudentsLocations(location: Location):
    try:
        response = supabase.table("Students") \
        .update({"location": location.location_json}) \
            .eq("id", location.location_json["id"]) \
                    .execute()
        
        student_res= response.data[0]
        return student_res
    except Exception as e:
        return (f"Error setting students locations: {e}")
