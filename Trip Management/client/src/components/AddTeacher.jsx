import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addTeacher} from "../api";

// AddTeacher component allows adding a new teacher by providing their ID, name, and grade.
export default function AddTeacher() {
  const [idNumber, setIdNumber] = useState("");
  const [name, setName] = useState("");
  const [gradeName, setGradeName] = useState("");    
  const [error, setError] = useState(""); 
  const navigate = useNavigate();     
  const [message="", setMessage] = useState('');
  const [isVisible, setIsVisible] = useState(false);    
  
  // showMessage function displays a success message for 3 seconds after a teacher is added successfully.
  const showMessage = () => {
    setMessage('נרשמת בהצלחה!');
    setIsVisible(true);
    setIdNumber("");
    setName("");
    setGradeName("");

    setTimeout(() => {
      setIsVisible(false);
    }, 3000);
  };

/* handleAddTeacher function sends a request to add a new teacher. If successful,
 it stores the teacher and students data in session storage and navigates to the teachers page. */
  const handleAddTeacher = async () => {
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
      const res = await addTeacher(idNumber, name, gradeName);
      console.log("Response:", res);
      sessionStorage.setItem("teacher", JSON.stringify(res.teacher));
      console.log("Response:", JSON.stringify(res.teacher));
      sessionStorage.setItem("students", JSON.stringify(res.students));
      sessionStorage.setItem("teacherId", res);
      navigate("/teachers");
      showMessage();
    } catch (err) {
      setError("שגיאה בשרת");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>רישום מורה חדשה</h2>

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

      <button className="toggle-btn" onClick={handleAddTeacher} >הוספה</button>
      {isVisible && (
        <div>
          {message}
        </div>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  )};