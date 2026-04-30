import { useEffect } from "react";

const BASE_LAT = 29.769369;
const BASE_LNG = 34.954462;

// getRandomLocation function generates a random location around a base latitude and longitude.
function getRandomLocation() {
  const latOffset = (Math.random() - 0.5) * 0.01;
  const lngOffset = (Math.random() - 0.5) * 0.01;

  return {
    lat: BASE_LAT + latOffset,
    lng: BASE_LNG + lngOffset
  };
}

// decimalToDMS function converts a decimal degree value to Degrees, Minutes, and Seconds (DMS) format.
function decimalToDMS(decimal) {
  const degrees = Math.floor(decimal);
  const minutesFloat = (decimal - degrees) * 60;
  const minutes = Math.floor(minutesFloat);
  const seconds = Math.floor((minutesFloat - minutes) * 60);

  return {
    Degrees: String(degrees),
    Minutes: String(minutes),
    Seconds: String(seconds)
  };
}

// generateStudentLocation function creates a location object for a student with a given ID.
function generateStudentLocation(id) {
  const { lat, lng } = getRandomLocation();

  return {
    ID: id,
    Coordinates: {
      Longitude: decimalToDMS(lng),
      Latitude: decimalToDMS(lat)
    },
    Time: new Date().toISOString()
  };
}

// sendLocation function sends the generated location data to the server using a POST request.
async function sendLocation(data) {
  try {
    await fetch("http://localhost:8000/api/students/setStudentLocation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ location_json: data })
    });
  } catch (err) {
    console.error(err);
  }
}

// LocationSimulator component simulates the location of students by generating random locations and sending them to the server at regular intervals.
export default function LocationSimulator() {
  useEffect(() => {
    const studentsData = JSON.parse(sessionStorage.getItem("students")) || [];
    const studentIds = studentsData.map(s => s.id);

    const interval = setInterval(() => {
      studentIds.forEach((id) => {
        const data = generateStudentLocation(id);
        sendLocation(data);
      });
    }, 5000);

    
    return () => clearInterval(interval);
  }, []);

  return null;
}