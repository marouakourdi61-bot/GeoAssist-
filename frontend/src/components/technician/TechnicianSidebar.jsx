import { NavLink } from "react-router-dom";
import LogoutButton from "../common/LogoutButton";
import "./TechnicianSidebar.css";

function TechnicianSidebar() {
    return (
        <aside className="technician-sidebar">

            <div className="technician-sidebar-top">
                <div className="technician-sidebar-brand">
                    <h2>GeoAssist</h2>
                    <p>Interventions de proximité</p>
                </div>

                <nav className="technician-sidebar-nav">
                    <span className="technician-sidebar-label">
                        ESPACE TECHNICIEN
                    </span>

                    <NavLink
                        to="/technician/dashboard"
                        className={({ isActive }) =>
                            `technician-nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        Tableau de bord
                    </NavLink>

                    <NavLink
                        to="/technician/interventions-proches"
                        className={({ isActive }) =>
                            `technician-nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        Interventions proches
                    </NavLink>

                    <NavLink
                        to="/technician/missions"
                        className={({ isActive }) =>
                            `technician-nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        Mes missions
                    </NavLink>

                    <NavLink
                        to="/technician/profile"
                        className={({ isActive }) =>
                            `technician-nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        Mon profil
                    </NavLink>
                </nav>
            </div>

            <div className="technician-sidebar-footer">
                <LogoutButton />
            </div>

        </aside>
    );
}

export default TechnicianSidebar;
