import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function LogoutButton() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <button type="button" onClick={handleLogout}>
            Déconnexion
        </button>
    );
}

export default LogoutButton;