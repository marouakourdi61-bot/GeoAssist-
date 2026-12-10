import {
    MapContainer,
    TileLayer,
    Marker,
    useMapEvents,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";


import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const defaultIcon = L.icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

function LocationSelector({ position, onPositionChange }) {
    useMapEvents({
        click(event) {
            const { lat, lng } = event.latlng;
            onPositionChange([lat, lng]);
        },
    });

    return position ? (
        <Marker position={position} icon={defaultIcon} />
    ) : null;
}

function MapPicker({ position, onPositionChange }) {
    const defaultPosition = [33.5731, -7.5898];

    return (
        <div className="map-picker">
            <MapContainer
                center={position || defaultPosition}
                zoom={13}
                style={{ height: "350px", width: "100%" }}
            >
                <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <LocationSelector
                    position={position}
                    onPositionChange={onPositionChange}
                />
            </MapContainer>

            <p>
                Cliquez sur la carte pour sélectionner une position.
            </p>
        </div>
    );
}

export default MapPicker;
