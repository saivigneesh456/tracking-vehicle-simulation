// src/Map.js

import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Navbar from './Navbar'; // Import the Navbar component

// Car icon configuration
const carIcon = new L.Icon({
  iconUrl: 'https://images.vexels.com/media/users/3/154573/isolated/preview/bd08e000a449288c914d851cb9dae110-hatchback-car-top-view-silhouette-by-vexels.png', // Replace with your car icon URL
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});


// Simulated route for the vehicle
const routeCoordinates = [
  [14.4426, 79.9865],
  [14.4438, 79.9889],
  [14.4452, 79.9913],
  [14.4469, 79.9938],
  [14.4485, 79.9962],
  [14.4502, 79.9986],
  [14.4518, 80.0011],
  [14.4534, 80.0035],
  [14.4550, 80.0060],
  [14.4566, 80.0084],
   [13.6288, 79.4192],
  [13.6304, 79.4218],
  [13.6320, 79.4245],
  [13.6336, 79.4272],
  [13.6352, 79.4298],
  [13.6368, 79.4325],
  [13.6384, 79.4351],
  [13.6400, 79.4378],
  [13.6416, 79.4404],
  [13.6432, 79.4431],
   [14.6819, 77.6006],
  [14.6833, 77.6032],
  [14.6848, 77.6058],
  [14.6862, 77.6084],
  [14.6877, 77.6110],
  [14.6891, 77.6136],
  [14.6906, 77.6162],
  [14.6920, 77.6188],
  [14.6935, 77.6214],
  [14.6949, 77.6240],
];

const Map = () => {
  const [currentPosition, setCurrentPosition] = useState(routeCoordinates[0]);
  const [routeIndex, setRouteIndex] = useState(0);
  const [isMoving, setIsMoving] = useState(false);

  const startSimulation = () => {
    setRouteIndex(0);
    setCurrentPosition(routeCoordinates[0]);
    setIsMoving(true);
  };

  React.useEffect(() => {
    if (isMoving) {
      const intervalId = setInterval(() => {
        if (routeIndex < routeCoordinates.length - 1) {
          setRouteIndex((prevIndex) => prevIndex + 1);
          setCurrentPosition(routeCoordinates[routeIndex + 1]);
        } else {
          clearInterval(intervalId); // Stop the interval when the destination is reached
          setIsMoving(false); // Reset the movement state
        }
      }, 1000); // Move the car every second

      return () => clearInterval(intervalId);
    }
  }, [isMoving, routeIndex]);

  return (
    <div>
      <Navbar /> {/* Include the Navbar at the top */}
      <MapContainer
        center={routeCoordinates[0]}
        zoom={14}
        style={{ height: '500px', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          // attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
        />
        {/* Draw the complete route */}
        <Polyline positions={routeCoordinates} color="red" />
        {/* Car icon that moves along the route */}
        <Marker position={currentPosition} icon={carIcon} />
      </MapContainer>

      {/* Button to start the simulation */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
        <button onClick={startSimulation} style={{ padding: '10px 20px', fontSize: '16px' , backgroundColor: 'blue', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer'}}>
          Start Simulation
        </button>
      </div>
    </div>
  );
};

export default Map;
