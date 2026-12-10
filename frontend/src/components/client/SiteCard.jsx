import {
    MapContainer,
    TileLayer,
    Marker,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const siteIcon = L.icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

function SiteCard({ site, onEdit }) {
    const hasPosition =
        Number.isFinite(Number(site.latitude)) &&
        Number.isFinite(Number(site.longitude)) &&
        site.latitude !== "" &&
        site.longitude !== "" &&
        site.latitude != null &&
        site.longitude != null;

    const position = hasPosition
        ? [Number(site.latitude), Number(site.longitude)]
        : null;

    return (
        <article className="site-card">
            <div className="site-card-map">
                {position ? (
                    <MapContainer
                        center={position}
                        zoom={15}
                        scrollWheelZoom={false}
                        dragging={false}
                        doubleClickZoom={false}
                        zoomControl={false}
                        attributionControl={false}
                        style={{ height: "100%", width: "100%" }}
                    >
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />

                        <Marker
                            position={position}
                            icon={siteIcon}
                        />
                    </MapContainer>
                ) : (
                    <p className="site-no-position">
                        Position non disponible
                    </p>
                )}

                <span className="site-map-badge">
                    Position du site
                </span>
            </div>

            <div className="site-card-content">
                <div className="site-card-top">
                    <span className="site-sector">
                        {site.sector}
                    </span>

                    <span className="site-interventions">
                        {site.interventions || 0} interventions
                    </span>
                </div>

                <h3>{site.name}</h3>

                <p className="site-address">
                    {site.address}
                </p>

                <p className="site-coordinates">
                    {site.latitude}, {site.longitude}
                </p>

                <div className="site-card-actions">
                    <button onClick={() => onEdit(site)}>
                        Modifier
                    </button>

                    <button type="button">
                        Consulter
                    </button>
                </div>
            </div>
        </article>
    );
}

export default SiteCard;
