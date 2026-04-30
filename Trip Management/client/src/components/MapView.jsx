import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Tooltip, CircleMarker } from "react-leaflet";
import { getStudentsLocations } from "../api";

// component that shows the map with students locations,
// it fetches the data every 10 seconds and updates the map accordingly
export default function MapView() {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    loadLocations();
    const interval = setInterval(loadLocations, 10000);
    return () => clearInterval(interval);
  }, []);

  // convertDMSToDecimal function converts coordinates from DMS format to decimal format
  const convertDMSToDecimal = (dms) => {
    const degrees = Number(dms.Degrees);
    const minutes = Number(dms.Minutes);
    const seconds = Number(dms.Seconds);
  
    return degrees + (minutes / 60) + (seconds / 3600);
  };

  // loadLocations function fetches the students' locations from the server,
  // converts the coordinates to decimal format,
  // and updates the state with the formatted locations.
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
    <MapContainer center={[29.769369, 34.954462]} zoom={15} style={{ height: "500px" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {locations.map((loc, index) => ( 
          <CircleMarker center={[loc.lat, loc.lng]}  key={index} radius={1} color="black" fillColor="black" fillOpacity={0.5}>
            <Tooltip permanent direction="top" offset={[0, -10]}>
              ת.ז: {loc.id}
            </Tooltip>
          </CircleMarker>
          ))}
    </MapContainer>
  );
}