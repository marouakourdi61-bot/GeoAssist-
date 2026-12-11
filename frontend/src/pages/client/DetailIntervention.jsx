import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import ClientSidebar from "../../components/client/ClientSidebar";
import ClientHeader from "../../components/client/ClientHeader";
import { getInterventionById } from "../../services/interventionService";

import "./DetailIntervention.css";

function DetailIntervention() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [intervention, setIntervention] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchIntervention = async () => {
            try {
                const data = await getInterventionById(id);
                setIntervention(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchIntervention();
    }, [id]);

    const getStatusLabel = (status) => {
        const statuses = {
            pending: "En attente",
            assigned: "Assignée",
            in_progress: "En cours",
            completed: "Terminée",
        };

        return statuses[status] || status;
    };

    return (
        <div className="detail-intervention-page">
            <ClientSidebar />

            <main className="detail-intervention-main">
                <ClientHeader />

                <section className="detail-intervention-content">
                    <button
                        className="back-interventions-button"
                        onClick={() => navigate("/client/interventions")}
                    >
                        Retour aux interventions
                    </button>
                    <h1>Détail de l'intervention</h1>

                    {loading && <p>Chargement...</p>}

                    {error && <p className="detail-error">{error}</p>}

                    {intervention && (
                        <div className="detail-intervention-card">
                            <h2>{intervention.title}</h2>

                            <p>
                                <strong>Description :</strong>{" "}
                                {intervention.description}
                            </p>

                            <p>
                                <strong>Type de panne :</strong>{" "}
                                {intervention.type}
                            </p>

                            <p>
                                <strong>Site :</strong>{" "}
                                {intervention.site?.name}
                            </p>

                            <p>
                                <strong>Adresse :</strong>{" "}
                                {intervention.site?.address}
                            </p>

                            <p>
                                <strong>Secteur :</strong>{" "}
                                {intervention.sector?.name} -{" "}
                                {intervention.sector?.city}
                            </p>

                            <p>
                                <strong>Statut :</strong>{" "}
                                <span className={`status-badge status-${intervention.status}`}>
                                    {getStatusLabel(intervention.status)}
                                </span>
                            </p>

                            <p>
                                <strong>Date de création :</strong>{" "}
                                {new Date(intervention.createdAt).toLocaleDateString("fr-FR")}
                            </p>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default DetailIntervention;
