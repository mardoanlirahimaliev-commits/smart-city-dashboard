import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Marker belgisi (icon) ko'rinishi uchun kerakli sozlama
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const CityMap = () => {
  // Farg'ona shahri sozlamalari
  const ferganaCenter = [40.3842, 71.7843];
  const ferganaBounds = [
    [40.3400, 71.7000], 
    [40.4300, 71.8500]
  ];

  return (
    <div style={{ height: "400px", width: "100%", borderRadius: "10px", overflow: "hidden" }}>
      <MapContainer 
        center={ferganaCenter} 
        zoom={13} 
        minZoom={12} 
        maxBounds={ferganaBounds} 
        maxBoundsViscosity={1.0} 
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap'
        />
        
        {/* Markaziy sensor */}
        <Marker position={[40.3894, 71.7830]}>
          <Popup>Farg'ona: Havo sifati sensori</Popup>
        </Marker>

        {/* Ikkinchi datchik */}
        <Marker position={[40.3770, 71.7800]}>
          <Popup>Farg'ona: Transport oqimi sensori</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};


export default CityMap;