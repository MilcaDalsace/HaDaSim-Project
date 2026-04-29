import { useEffect, useState } from "react";
import MapView from "../components/MapView";

function MapPage() {
  const [locations, setLocations] = useState([]);

  const loadLocations = async () => {
    try {
      const res = await getStudentsLocations();
      setLocations(res.data || []);
    } catch (err) {
      console.error("Failed to load locations");
    }
  };

  useEffect(() => {
    loadLocations();

    const interval = setInterval(() => {
      loadLocations();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>מיקום תלמידות</h2>
      <MapView locations={locations} />
    </div>
  );
}

export default MapPage;