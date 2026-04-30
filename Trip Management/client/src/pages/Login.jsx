import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AddTeacher from "../components/AddTeacher";
import { loginTeacher} from "../api";

/* Login component allows teachers to log in using their ID number.
It also provides an option to add a new teacher. */
export default function Login() {
  const [idNumber, setIdNumber] = useState("");
  const [error, setError] = useState("");
    const [showAddTeacher, setShowAddTeacher] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");

    if (!idNumber) {
      setError("יש להזין תעודת זהות");
      return;
    }

    if (idNumber.length !== 9) {
      setError("תעודת זהות לא תקינה");
      return;
    }

    try {
      const res = await loginTeacher(idNumber);
      console.log("Response:", res);
      sessionStorage.setItem("teacher", JSON.stringify(res.teacher));
      sessionStorage.setItem("students", JSON.stringify(res.students));
      navigate("/teachers");
    } catch (err) {
      setError("שגיאה בשרת");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "5%", width: "40%", marginLeft: "30%" }}>
      <h2>כניסת מורה</h2>

      <input
        type="text"
        value={idNumber}
        onChange={(e) => setIdNumber(e.target.value)}
        placeholder="תעודת זהות"
      />

      <button className="toggle-btn" onClick={handleLogin}>התחבר</button>

      <button className="toggle-btn" 
        onClick={() => setShowAddTeacher(prev => !prev)}>
        {showAddTeacher ? "סגור" : "הוסף מורה"}
      </button> {showAddTeacher && <AddTeacher />}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}