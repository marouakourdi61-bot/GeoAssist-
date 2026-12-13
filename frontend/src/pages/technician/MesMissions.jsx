import { useEffect, useState } from "react";
import TechnicianSidebar from "../../components/technician/TechnicianSidebar";
import TechnicianHeader from "../../components/technician/TechnicianHeader";
import { getTechnicianMissions } from "../../services/interventionService";
import "./MesMissions.css";

function MesMissions() {
    const [missions, setMissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMissions = async () => {
            try {
                const data = await getTechnicianMissions();
                setMissions(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMissions();
    }, []);

    return (
        <div className="technician-dashboard">
            <TechnicianSidebar />

            <div className="technician-workspace">
                <TechnicianHeader />

                <main className="missions-main">
                    <div className="missions-header">
                        <h1>Mes missions</h1>
                    </div>

                    {loading && (
                        <p>Chargement des missions...</p>
                    )}

                    {error && (
                        <p className="missions-error">{error}</p>
                    )}

                    {!loading && !error && missions.length === 0 && (
                        <div className="missions-empty">
                            <h2>Aucune mission pour le moment</h2>
                            <p>
                                Les missions qui vous seront affectées
                                apparaîtront ici.
                            </p>
                        </div>
                    )}

                    {!loading && !error && missions.length > 0 && (
                        <section className="missions-list">
                            {missions.map((mission) => (
                                <article
                                    className="mission-card"
                                    key={mission._id}
                                >
                                    <div className="mission-info">
                                        <span className={`mission-status ${mission.status}`}>
                                            {mission.status === "assigned"
                                                ? "Affectée"
                                                : "En cours"}
                                        </span>

                                        <h2>{mission.title}</h2>

                                        <p>
                                            {mission.site?.name}
                                            {" · "}
                                            {mission.site?.address}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </section>
                    )}
                </main>
            </div>
        </div>
    );
}

export default MesMissions;
