import { useEffect, useState } from "react";
import ClientSidebar from "../../components/client/ClientSidebar";
import ClientHeader from "../../components/client/ClientHeader";
import { getMyInterventions } from "../../services/interventionService";
import "./MesInterventions.css";
import { useNavigate } from "react-router-dom";

function MesInterventions() {
    const [interventions, setInterventions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [sectorFilter, setSectorFilter] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const fetchInterventions = async () => {
            try {
                setLoading(true);
                const data = await getMyInterventions();
                setInterventions(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchInterventions();
    }, []);


    const sectors = [
        ...new Map(
            interventions
                .filter((item) => item.sector)
                .map((item) => [
                    item.sector._id,
                    item.sector
                ])
        ).values()
    ];

    const filteredInterventions = interventions.filter((item) => {
        const matchesSearch =
            item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.site?.name?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            !statusFilter || item.status === statusFilter;

        const matchesSector =
            !sectorFilter || item.sector?._id === sectorFilter;

        return matchesSearch && matchesStatus && matchesSector;
    });

    return (
        <div className="mes-interventions-page">
            <ClientSidebar />

            <main className="mes-interventions-main">
                <ClientHeader />

                <section className="mes-interventions-content">

                    <div className="mes-interventions-title">
                        <div>
                            <h1>Mes interventions</h1>
                            <p>Consultez et suivez vos signalements.</p>
                        </div>
                    </div>

                    <div className="interventions-toolbar">

                        <input
                            type="text"
                            placeholder="Rechercher une intervention..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="">Tous les statuts</option>
                            <option value="pending">En attente</option>
                            <option value="assigned">Assignée</option>
                            <option value="in_progress">En cours</option>
                            <option value="completed">Terminée</option>
                        </select>

                        <select
                            value={sectorFilter}
                            onChange={(e) => setSectorFilter(e.target.value)}
                        >
                            <option value="">Tous les secteurs</option>

                            {sectors.map((sector) => (
                                <option key={sector._id} value={sector._id}>
                                    {sector.name} - {sector.city}
                                </option>
                            ))}
                        </select>

                    </div>

                    <div className="interventions-table-container">

                        <div className="interventions-table-header">
                            <h2>Toutes les interventions</h2>
                            <span>{filteredInterventions.length} résultats</span>
                        </div>

                        {loading ? (
                            <p className="interventions-message">
                                Chargement des interventions...
                            </p>
                        ) : error ? (
                            <p className="interventions-error">{error}</p>
                        ) : filteredInterventions.length === 0 ? (
                            <p className="interventions-message">
                                Aucun signalement trouvé.
                            </p>
                        ) : (
                            <div className="interventions-table-scroll">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Intervention</th>
                                            <th>Site</th>
                                            <th>Secteur</th>
                                            <th>Date</th>
                                            <th>Statut</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {filteredInterventions.map((item) => (
                                            <tr key={item._id}>
                                                <td>{item.title}</td>
                                                <td>{item.site?.name || "-"}</td>
                                                <td>
                                                    {item.sector?.name || "-"}
                                                </td>
                                                <td>
                                                    {new Date(item.createdAt).toLocaleDateString("fr-FR")}
                                                </td>
                                                <td>
                                                    <span className={`status-badge status-${item.status}`}>
                                                        {{
                                                            pending: "En attente",
                                                            assigned: "Assignée",
                                                            in_progress: "En cours",
                                                            completed: "Terminée"
                                                        }[item.status] || item.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button
                                                        className="view-intervention-button"
                                                        onClick={() => navigate(`/client/interventions/${item._id}`)}
                                                    >
                                                        Voir
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                    </div>

                </section>
            </main>
        </div>
    );

}

export default MesInterventions;
