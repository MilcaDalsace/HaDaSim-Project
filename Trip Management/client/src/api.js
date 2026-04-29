const BASE_URL = "http://localhost:8000/api";



// פונקציה שמקבלת תעודת זהות ושולחת ל-FastAPI
export const loginTeacher = async (id) => {
  // שולח בקשת GET עם תעודת הזהות בתוך ה-body
  const response = await fetch(`${BASE_URL}/teachers/login`, {
    method: "POST",  // משתמש ב-POST כי אנחנו שולחים נתונים לשרת
    headers: {
      "Content-Type": "application/json",  // אומר לשרת שהנתונים הם JSON
    },
    body: JSON.stringify({ id: id }),  // ממיר לפורמט JSON
  });
  // אם השרת החזיר שגיאה (404, 500 וכו')
  if (!response.ok) {
    throw new Error("מורה לא נמצאה");  // זורק שגיאה שתיתפס ב-Login.jsx
  }

  return response.json();  // ממיר את התשובה מ-JSON לאובייקט JS
};

export const addStudent = async (id, name, grade_name) => {
  const response = await fetch(`${BASE_URL}/students/createStudent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",  // אומר לשרת שהנתונים הם JSON
    },
    body: JSON.stringify({ id: id, name: name, grade_name: grade_name}),  // ממיר לפורמט JSON
  });
  if (!response.ok) {
    throw new Error("תלמידה לא הוכנסה");  // זורק שגיאה שתיתפס ב-Login.jsx
  }

  return response.json();  // ממיר את התשובה מ-JSON לאובייקט JS
};

export const addTeacher = async (id, name, grade_name) => {
  const response = await fetch(`${BASE_URL}/teachers/createTeacher`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",  // אומר לשרת שהנתונים הם JSON
    },
    body: JSON.stringify({ id: id, name: name, grade_name: grade_name}),  // ממיר לפורמט JSON
  });
  if (!response.ok) {
    throw new Error("מורה לא הוכנסה");  // זורק שגיאה שתיתפס ב-Login.jsx
  }

  return response.json();  // ממיר את התשובה מ-JSON לאובייקט JS
};

export const getStudentsLocations = async () => {
  const response = await fetch(`${BASE_URL}/students/getStudentsLocations`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",  // אומר לשרת שהנתונים הם JSON
    },
  });
  if (!response.ok) {
    throw new Error("לא ניתן לקבל מיקומים");  // זורק שגיאה שתיתפס ב-Login.jsx
  }

  return response.json();  // ממיר את התשובה מ-JSON לאובייקט JS
};