import React, { useState, useEffect } from "react";
import AddStudent from "../components/AddStudent";
import MapView from "../components/MapView";
import LocationSimulator from "../DemoLocatingDevice";

/* StudentListPage component displays the teacher's name, class information,
 a list of students, and a map showing their locations.
 It also includes a button to toggle the form for adding new students. */
export default function StudentListPage() {
  const [students, setStudents] = useState([]);
  const [teacher, setTeacher] = useState(null);
  const [showAddStudent, setShowAddStudent] = useState(false);

  useEffect(() => {
    const teacherData = JSON.parse(sessionStorage.getItem("teacher"));
    const studentsData = JSON.parse(sessionStorage.getItem("students"));
    setTeacher(teacherData);
    setStudents(studentsData || []);
  }, []);

  return (
    <div className="page-container">

      {teacher && (
        <h2 className="page-title">
          שלום, {teacher.name} — כיתה {teacher.grade_name}
        </h2>
      )}

      <div className="main-layout">
        <div className="map-card">
          <MapView locations={students} />
        </div>
        <div className="card">
          <h3>רשימת תלמידות</h3>
          <ul className="student-list">
            {students.map((student) => (
              <li key={student.id}>
                {student.name} — ת.ז: {student.id}
              </li>
            ))}
          </ul>
          <button
            className="toggle-btn"
            onClick={() => setShowAddStudent(prev => !prev)}
          >
            {showAddStudent ? "סגור" : "הוסף תלמידה"}
          </button>

          {showAddStudent && <AddStudent />}
        </div>
      </div>

      <LocationSimulator />
    </div>
  );
}