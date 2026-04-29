""" from fastapi import APIRouter
from database import supabase
from services import locations as location_service

router = APIRouter()

@router.post("/locations")
async def create_student(data: Location):
    return await location_service.create_student(data) """