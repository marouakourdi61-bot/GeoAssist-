import { useAuth } from "../../context/AuthContext";
import "./TechnicianHeader.css";

function TechnicianHeader() {
    const { user } = useAuth();

    const userName = user?.name || "Technicien";

    const initials = userName
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <header className="technician-header">
            <div className="technician-profile">

                

                <div className="technician-profile-info">
                    <span>{userName}</span>
                    <small>Technicien</small>
                </div>

            </div>
        </header>
    );
}

export default TechnicianHeader;
