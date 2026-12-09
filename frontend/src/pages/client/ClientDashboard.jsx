import ClientSidebar from "../../components/client/ClientSidebar";
import { useAuth } from "../../context/AuthContext";
import "./ClientDashboard.css";
import ClientHeader from "../../components/client/ClientHeader";

function ClientDashboard() {
    const { user } = useAuth();

    const interventions = [
        {
            id: 1,
            title: "Climatisation hors service",
            site: "Bureau Centre",
            date: "14 juin 2024",
            status: "En cours",
            statusClass: "in-progress",
        },
        {
            id: 2,
            title: "Climatisation hors service",
            site: "Bureau Centre",
            date: "14 juin 2024",
            status: "Affectée",
            statusClass: "assigned",
        },
        {
            id: 3,
            title: "Climatisation hors service",
            site: "Bureau Centre",
            date: "14 juin 2024",
            status: "Terminée",
            statusClass: "completed",
        },
        {
            id: 4,
            title: "Climatisation hors service",
            site: "Bureau Centre",
            date: "14 juin 2024",
            status: "Terminée",
            statusClass: "completed",
        },
    ];

    const userName = user?.name || "Client";
    const initials = userName
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="client-dashboard">
            <ClientSidebar />

            <div className="client-workspace">
                {/* Header */}
                <ClientHeader/>

                {/* Main content */}
                <main className="client-main">
                    <div className="client-welcome">
                        <h1>Bonjour {userName}</h1>

                        <button className="report-button" type="button">
                            Signaler une panne
                            <span className="material-symbols-outlined">
                                +
                            </span>
                        </button>
                    </div>

                    {/* Statistics */}
                    <section className="client-stats">
                        <article className="stat-card">
                            <span>Total des interventions</span>
                            <strong>24</strong>
                        </article>

                        <article className="stat-card">
                            <span>Interventions en cours</span>
                            <strong>4</strong>
                        </article>

                        <article className="stat-card">
                            <span>Interventions terminées</span>
                            <strong>20</strong>
                        </article>
                    </section>

                    {/* Recent interventions */}
                    <section className="recent-interventions">
                        <div className="recent-header">
                            <h2>Interventions récentes</h2>
                            <a href="/client/interventions">Tout voir</a>
                        </div>

                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>INTERVENTION</th>
                                        <th>SITE</th>
                                        <th>DATE</th>
                                        <th>STATUT</th>
                                        <th></th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {interventions.map((intervention) => (
                                        <tr key={intervention.id}>
                                            <td className="intervention-title">
                                                {intervention.title}
                                            </td>

                                            <td>{intervention.site}</td>
                                            <td>{intervention.date}</td>

                                            <td>
                                                <span
                                                    className={`status-badge ${intervention.statusClass}`}
                                                >
                                                    <span className="status-dot"></span>
                                                    {intervention.status}
                                                </span>
                                            </td>

                                            <td className="table-action">
                                                <a href={`/client/interventions/${intervention.id}`}>
                                                    Voir
                                                </a>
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

export default ClientDashboard;
