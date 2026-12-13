
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import TechnicianSidebar from "../../components/technician/TechnicianSidebar";
import TechnicianHeader from "../../components/technician/TechnicianHeader";
import { useAuth } from "../../context/AuthContext";

import {
    getTechnicianMissions,
} from "../../services/interventionService";

import {
    updateTechnicianLocation,
    updateTechnicianAvailability,
} from "../../services/technicianService";

import "./TechnicianDashboard.css";

function TechnicianDashboard() {
    const { user } = useAuth();

    const userName = user?.name || "Technicien";

    const [isAvailable, setIsAvailable] = useState(
        user?.isAvailable ?? false
    );

    const [missions, setMissions] = useState([]);
    const [missionsLoading, setMissionsLoading] = useState(true);
    const [missionsError, setMissionsError] = useState("");

    const [locationLoading, setLocationLoading] = useState(false);
    const [locationError, setLocationError] = useState("");
    const [locationSuccess, setLocationSuccess] = useState("");

    const [availabilityLoading, setAvailabilityLoading] = useState(false);
    const [availabilityError, setAvailabilityError] = useState("");

    // Récupérer les missions du technicien
    const fetchMissions = async () => {
        try {
            setMissionsError("");

            const data = await getTechnicianMissions();

            setMissions(data);
        } catch (error) {
            setMissionsError(error.message);
        } finally {
            setMissionsLoading(false);
        }
    };

    useEffect(() => {
        fetchMissions();
    }, []);

    // Statistiques dynamiques
    const stats = [
        {
            label: "Missions affectées",
            value: missions.filter(
                (mission) => mission.status === "assigned"
            ).length,
            description: "Missions qui vous sont attribuées",
        },
        {
            label: "Missions en cours",
            value: missions.filter(
                (mission) => mission.status === "in_progress"
            ).length,
            description: "Missions à réaliser",
        },
        {
            label: "Missions terminées",
            value: missions.filter(
                (mission) => mission.status === "completed"
            ).length,
            description: "Missions accomplies",
        },
    ];

    // Partager la position géographique
    const handleShareLocation = () => {
        setLocationError("");
        setLocationSuccess("");

        if (!navigator.geolocation) {
            setLocationError(
                "La géolocalisation n'est pas supportée par votre navigateur."
            );
            return;
        }

        setLocationLoading(true);

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const latitude = position.coords.latitude;
                    const longitude = position.coords.longitude;

                    await updateTechnicianLocation(latitude, longitude);

                    setLocationSuccess(
                        "Votre position a été partagée avec succès."
                    );
                } catch (error) {
                    setLocationError(
                        error.message ||
                        "Erreur lors du partage de votre position."
                    );
                } finally {
                    setLocationLoading(false);
                }
            },
            (error) => {
                setLocationLoading(false);

                if (error.code === error.PERMISSION_DENIED) {
                    setLocationError(
                        "Vous avez refusé l'accès à votre position."
                    );
                } else {
                    setLocationError(
                        "Impossible de récupérer votre position."
                    );
                }
            }
        );
    };

    // Modifier la disponibilité
    const handleToggleAvailability = async () => {
        const newAvailability = !isAvailable;

        setAvailabilityError("");
        setAvailabilityLoading(true);

        try {
            await updateTechnicianAvailability(newAvailability);

            setIsAvailable(newAvailability);
        } catch (error) {
            setAvailabilityError(
                error.message ||
                "Erreur lors de la mise à jour de votre disponibilité."
            );
        } finally {
            setAvailabilityLoading(false);
        }
    };

    return (
        <div className="technician-dashboard">
            <TechnicianSidebar />

            <div className="technician-workspace">
                <TechnicianHeader />

                <main className="technician-main">

                    {/* Welcome section */}
                    <section className="technician-welcome">
                        <div className="technician-welcome-text">

                            <button
                                type="button"
                                className="share-location-button"
                                onClick={handleShareLocation}
                                disabled={locationLoading}
                            >
                                {locationLoading
                                    ? "Localisation..."
                                    : "Partager ma position"}
                            </button>

                            {locationError && (
                                <p className="location-message error">
                                    {locationError}
                                </p>
                            )}

                            {locationSuccess && (
                                <p className="location-message success">
                                    {locationSuccess}
                                </p>
                            )}

                            <h1>Bonjour {userName},</h1>

                            <p>
                                Bienvenue dans votre espace technicien.
                                Gérez vos missions et votre disponibilité.
                            </p>
                        </div>

                        {/* Availability */}
                        <div className="availability-container">
                            <button
                                type="button"
                                className={`availability-toggle ${
                                    isAvailable ? "available" : "unavailable"
                                }`}
                                onClick={handleToggleAvailability}
                                disabled={availabilityLoading}
                                aria-pressed={isAvailable}
                            >
                                <span className="availability-label">
                                    {availabilityLoading
                                        ? "Mise à jour..."
                                        : isAvailable
                                            ? "Disponible"
                                            : "Indisponible"}
                                </span>

                                <span className="availability-switch">
                                    <span className="availability-switch-circle"></span>
                                </span>
                            </button>

                            {availabilityError && (
                                <p className="location-message error">
                                    {availabilityError}
                                </p>
                            )}
                        </div>
                    </section>

                    {/* Statistics */}
                    <section className="technician-stats">
                        {stats.map((stat, index) => (
                            <article
                                className="technician-stat-card"
                                key={index}
                            >
                                <div className="stat-card-top">
                                    <span className="stat-label">
                                        {stat.label}
                                    </span>
                                </div>

                                <h2>{stat.value}</h2>

                                <p>{stat.description}</p>
                            </article>
                        ))}
                    </section>

                    {/* Recent missions */}
                    <section className="technician-recent-missions">
                        <div className="recent-missions-header">
                            <div>
                                <h2>Missions récentes</h2>
                                <p>
                                    Suivez l'évolution de vos interventions.
                                </p>
                            </div>

                            <Link
                                to="/technician/missions"
                                className="missions"
                            >
                                Toutes mes missions
                            </Link>
                        </div>

                        <div className="missions-table-wrapper">
                            <table className="missions-table">
                                <thead>
                                    <tr>
                                        <th>INTERVENTION</th>
                                        <th>SITE</th>
                                        <th>DATE</th>
                                        <th>STATUT</th>
                                        <th>ACTION</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {missionsLoading && (
                                        <tr>
                                            <td colSpan="5">
                                                Chargement des missions...
                                            </td>
                                        </tr>
                                    )}

                                    {missionsError && (
                                        <tr>
                                            <td colSpan="5">
                                                <p className="location-message error">
                                                    {missionsError}
                                                </p>
                                            </td>
                                        </tr>
                                    )}

                                    {!missionsLoading &&
                                        !missionsError &&
                                        missions.length === 0 && (
                                            <tr>
                                                <td colSpan="5">
                                                    <div className="empty-missions">
                                                        <h3>
                                                            Aucune mission pour le moment
                                                        </h3>

                                                        <p>
                                                            Vos missions apparaîtront
                                                            ici lorsqu'elles vous
                                                            seront attribuées.
                                                        </p>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}

                                    {!missionsLoading &&
                                        !missionsError &&
                                        missions.map((mission) => (
                                            <tr key={mission._id}>
                                                <td>{mission.title}</td>

                                                <td>
                                                    {mission.site?.name ||
                                                        "Non spécifié"}
                                                </td>

                                                <td>
                                                    {new Date(
                                                        mission.createdAt
                                                    ).toLocaleDateString("fr-FR")}
                                                </td>

                                                <td>
                                                    <span
                                                        className={`mission-status ${mission.status}`}
                                                    >
                                                        {mission.status === "assigned"
                                                            ? "Affectée"
                                                            : mission.status === "in_progress"
                                                                ? "En cours"
                                                                : "Terminée"}
                                                    </span>
                                                </td>

                                                <td>
                                                    <Link
                                                        to="/technician/missions"
                                                        className="mission-action"
                                                    >
                                                        Voir
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                </main>
            </div>
        </div>
    );
}

export default TechnicianDashboard;
