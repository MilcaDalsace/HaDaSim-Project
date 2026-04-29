import React from "react";
import { useState, useEffect } from "react";
import AddStudent from "../components/AddStudent";
import MapView from "../components/MapView";

export default function StudentListPage() {
  const [students, setStudents] = useState([]);   // רשימת התלמידות
  const [teacher, setTeacher] = useState(null);   // פרטי המורה

  useEffect(() => {
    // רץ פעם אחת כשהדף נטען
    // שולף את הנתונים שנשמרו ב-sessionStorage בדף הכניסה
    const teacherData = JSON.parse(sessionStorage.getItem("teacher"));
    console.log("Teacher Data:", teacherData); // בדיקה שהנתונים מגיעים
    const studentsData = JSON.parse(sessionStorage.getItem("students"));
    console.log("Students Data:", studentsData); // בדיקה שהנתונים מגיעים

    setTeacher(teacherData);    // מעדכן את state של המורה
    setStudents(studentsData);  // מעדכן את state של התלמידות
  }, []); // [] אומר: רץ רק פעם אחת

  return (
    <div style={{ padding: "40px"}}>
      {/* מציג שם המורה רק אחרי שהנתונים נטענו */}
      {teacher && <h2>שלום, {teacher.name} — כיתה {teacher.grade_name}</h2>}

      <h3>רשימת תלמידות:</h3>
      <ul>
        {/* עוברת על כל תלמידה ומציגה שורה */}
        {students.map((student) => (
          <li key={student.id}> 
            {student.name} — ת.ז: {student.id}
          </li>
        ))}
      </ul>
      <AddStudent />
      <MapView locations={students} />
    </div>
  );
}
