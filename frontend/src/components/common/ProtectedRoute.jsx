import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function ProtectedRoute({ allowedRole }) {
    const { user, isAuthenticated } = useAuth();

    
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // verifier le role
    if (allowedRole && user.role !== allowedRole) {
        if (user.role === "client") {
            return <Navigate to="/client/dashboard" replace />;
        }

        if (user.role === "technician") {
            return <Navigate to="/technician/dashboard" replace />;
        }

        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;