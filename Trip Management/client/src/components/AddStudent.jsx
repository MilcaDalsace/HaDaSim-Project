import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addStudent } from "../api";

// A component for adding a new student
export default function AddStudent() {
  const [idNumber, setIdNumber] = useState("");  
  const [name, setName] = useState("");
  const [gradeName, setGradeName] = useState("");    
  const [error, setError] = useState(""); 
  const navigate = useNavigate();     
  const [message="", setMessage] = useState('');
  const [isVisible, setIsVisible] = useState(false);    
  
  // function to show success message after adding a student, and hide it after 3 seconds
  const showMessage = () => {
    setMessage('התלמידה נוספה בהצלחה!');
    setIsVisible(true);
    setIdNumber("");
    setName("");
    setGradeName("");

    setTimeout(() => {
      setIsVisible(false);
    }, 3000);
  };

  // function to handle adding a student
  const handleAddStudent = async () => {
    setError("");

    if (!idNumber || !name || !gradeName) {
      setError("יש להזין פרטי תלמידה מלאים");
      return;
    }

    if (idNumber.length !== 9) {
      setError("תעודת זהות לא תקינה");
      return;
    }
    
      try {
        const res = await addStudent(idNumber, name, gradeName);
        console.log("Response:", res);
      
        let studentsData = JSON.parse(sessionStorage.getItem("students")) || [];
        const teacher = JSON.parse(sessionStorage.getItem("teacher"));
        if (res.grade_name === teacher.grade_name) {
          studentsData.push(res);
          sessionStorage.setItem("students", JSON.stringify(studentsData));
        }
        showMessage();
      
      } catch (err) {
        console.error(err);
        setError("שגיאה בשרת");
      }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>רישום תלמידה חדשה</h2>

      <input
        type="number"
        value={idNumber}
        onChange={(e) => setIdNumber(e.target.value)}
        placeholder="תעודת זהות"
      />
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="שם מלא"
      />
      <input
        type="text"
        value={gradeName}
        onChange={(e) => setGradeName(e.target.value)}
        placeholder="כיתה"
      />

      <button className="toggle-btn" onClick={handleAddStudent}>הרשמה</button>
      {isVisible && (
        <div>
          {message}
        </div>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  )};