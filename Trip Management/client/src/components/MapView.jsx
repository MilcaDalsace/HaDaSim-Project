import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { getStudentsLocations } from "../api";



export default function MapView() {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    loadLocations();

    // רענון כל 5 שניות
    const interval = setInterval(loadLocations, 10000000);

    return () => clearInterval(interval);
  }, []);

  const convertDMSToDecimal = (dms) => {
    const degrees = Number(dms.Degrees);
    const minutes = Number(dms.Minutes);
    const seconds = Number(dms.Seconds);
  
    return degrees + (minutes / 60) + (seconds / 3600);
  };

  const loadLocations = async () => {
    try {
      const data = await getStudentsLocations();
      const formattedLocations = data.map(item => {
        const coords = item.location?.Coordinates;
        if (!coords) return null;
        const lat = convertDMSToDecimal(coords.Latitude);
        const lng = convertDMSToDecimal(coords.Longitude);
        return { lat, lng ,id: item.location?.ID};
      }).filter(Boolean);
  
      console.log("Converted locations:", formattedLocations);
  
      setLocations(formattedLocations);
  
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <MapContainer center={[0, 0]} zoom={2} style={{ height: "500px" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {locations.map((loc, index) => ( 
          <Marker key={index} position={[loc.lat, loc.lng]}> 
            <Popup>
              ת.ז: {loc.id}
            </Popup>
          </Marker>))}
    </MapContainer>
  );
}