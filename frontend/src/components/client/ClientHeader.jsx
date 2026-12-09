import { useAuth } from "../../context/AuthContext";

function ClientHeader() {
    const { user } = useAuth();

    const userName = user?.name || "Client";

    const initials = userName
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <header className="client-header">
            <div className="client-profile">
                <div className="client-avatar">
                    {initials}
                </div>

                <div className="client-profile-info">
                    <span>{userName}</span>
                    <small>Client</small>
                </div>

                
            </div>
        </header>
    );
}

export default ClientHeader;
