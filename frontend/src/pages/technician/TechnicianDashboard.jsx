import "./TechnicianDashboard.css";
import LogoutButton from "../../components/common/LogoutButton";


function TechnicianDashboard() {
    return (
        <>
        <div className="technician-dashboard">
            <h1>Dashboard Technicien</h1>
            <p>Bienvenue dans votre espace technicien.</p>
            
        </div>
        <div className="client-sidebar-footer">
                <LogoutButton />
            </div>
            </>
    );
}

export default TechnicianDashboard;