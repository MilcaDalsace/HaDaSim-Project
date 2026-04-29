import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addStudent } from "../api";

export default function AddStudent() {
  const [idNumber, setIdNumber] = useState("");  
  const [name, setName] = useState("");
  const [gradeName, setGradeName] = useState("");    
  const [error, setError] = useState(""); 
  const navigate = useNavigate();     
  const [message="", setMessage] = useState('');
  const [isVisible, setIsVisible] = useState(false);    
  
  const showMessage = () => {
    setMessage('התלמידה נוספה בהצלחה!');
    setIsVisible(true);
    setIdNumber("");
    setName("");
    setGradeName("");

    // הסתרת ההודעה לאחר 3 שניות (3000 מילישניות)
    setTimeout(() => {
      setIsVisible(false);
    }, 3000);
  };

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

    /* try {
      const res = await addStudent(idNumber, name, gradeName);
      console.log("Response:", res);
      console.log("Response:", res["gradeName"]);
      const studentsData = JSON.parse(sessionStorage.getItem("students"));
      console.log("Response:", studentsData);
      if(res.gradeName == sessionStorage.getItem("teacher").grade_name)
        studentsData.push(res);
        sessionStorage.setItem("students", JSON.stringify(studentsData));
      console.log("Response:", res);
      showMessage();
    } catch (err) {
      setError("שגיאה בשרת");
    } */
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
        console.error(err); // חשוב לראות את השגיאה האמיתית
        setError("שגיאה בשרת");
      }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>הוספת תלמידה חדשה</h2>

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

      <button onClick={handleAddStudent}>הוספה</button>
      {isVisible && (
        <div>
          {message}
        </div>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  )};