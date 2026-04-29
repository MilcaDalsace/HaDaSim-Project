import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AddTeacher from "../components/AddTeacher";
import { loginTeacher} from "../api";

export default function Login() {
  const [idNumber, setIdNumber] = useState("");      
  const [error, setError] = useState(""); 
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
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>כניסת מורה</h2>

      <input
        type="text"
        value={idNumber}
        onChange={(e) => setIdNumber(e.target.value)}
        placeholder="תעודת זהות"
      />

      <button onClick={handleLogin}>התחבר</button>
      <AddTeacher />
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}