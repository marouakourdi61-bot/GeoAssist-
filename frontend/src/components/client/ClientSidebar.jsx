import { NavLink } from "react-router-dom";
import LogoutButton from "../common/LogoutButton";
import "./ClientSidebar.css";

function ClientSidebar() {
    return (
        <aside className="client-sidebar">

            <div className="client-sidebar-top">
                <div className="client-sidebar-brand">
                    <h2>GeoAssist</h2>
                    <p>Interventions de proximité</p>
                </div>

                <nav className="client-sidebar-nav">
                    <span className="client-sidebar-label">
                        ESPACE CLIENT
                    </span>

                    <NavLink to="/client/dashboard" className={({ isActive }) =>
                        `client-nav-link ${isActive ? "active" : ""}`
                    }>
                        Tableau de bord
                    </NavLink>

                    <NavLink to="/client/sites" className="client-nav-link">
                        Mes sites
                    </NavLink>

                    <NavLink to="/client/report" className="client-nav-link">
                        Signaler une panne
                    </NavLink>

                    <NavLink to="/client/interventions" className="client-nav-link">
                        Mes interventions
                    </NavLink>

                    <NavLink to="/client/statistics" className="client-nav-link">
                        Statistiques
                    </NavLink>
                </nav>
            </div>

            <div className="client-sidebar-footer">
                <LogoutButton />
            </div>

        </aside>
    );
}

export default ClientSidebar;
