const BASE_URL = "http://localhost:8000/api";


// loginTeacher function sends a POST request to the server to log in a teacher using their ID.
export const loginTeacher = async (id) => {
  const response = await fetch(`${BASE_URL}/teachers/login`, {
    method: "POST", 
    headers: {
      "Content-Type": "application/json", 
    },
    body: JSON.stringify({ id: id }),
  });
  
  if (!response.ok) {
    throw new Error("מורה לא נמצאה");
  }

  return response.json();
};

// addStudent function sends a POST request to the server to add a new student with the provided ID, name, and grade.
export const addStudent = async (id, name, grade_name) => {
  const response = await fetch(`${BASE_URL}/students/createStudent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: id, name: name, grade_name: grade_name}),
  });
  if (!response.ok) {
    throw new Error("תלמידה לא הוכנסה");
  }

  return response.json();
};

// addTeacher function sends a POST request to the server to add a new teacher with the provided ID, name, and grade.
export const addTeacher = async (id, name, grade_name) => {
  const response = await fetch(`${BASE_URL}/teachers/createTeacher`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",  // אומר לשרת שהנתונים הם JSON
    },
    body: JSON.stringify({ id: id, name: name, grade_name: grade_name}),  // ממיר לפורמט JSON
  });
  if (!response.ok) {
    throw new Error("מורה לא הוכנסה");
  }

  return response.json();
};

// getStudentsLocations function sends a GET request to the server to retrieve the locations of students.
export const getStudentsLocations = async () => {
  const response = await fetch(`${BASE_URL}/students/getStudentsLocations`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    throw new Error("לא ניתן לקבל מיקומים");
  }

  return response.json();
};