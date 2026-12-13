import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import ProtectedRoute from "./components/common/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

import ClientDashboard from "./pages/client/ClientDashboard";
import MesSites from "./pages/client/MesSites";

import TechnicianDashboard from "./pages/technician/TechnicianDashboard";
import SignalerPanne from "./pages/client/SignalerPanne";
import MesInterventions from "./pages/client/MesInterventions";
import DetailIntervention from "./pages/client/DetailIntervention";
import MesMissions from "./pages/technician/MesMissions";

function App() {
  const { user, isAuthenticated } = useAuth();

  const getDashboardPath = () => {
    if (user?.role === "client") {
      return "/client/dashboard";
    }

    if (user?.role === "technician") {
      return "/technician/dashboard";
    }

    return "/login";
  };

  return (

    <Routes>

      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to={getDashboardPath()} replace />
            : <Login />
        }
      />



      <Route element={<ProtectedRoute allowedRole="client" />}>
        <Route
          path="/client/dashboard"
          element={<ClientDashboard />}
        />

        <Route
          path="/client/sites"
          element={<MesSites />}
        />

        <Route
          path="/client/report"
          element={<SignalerPanne />}
        />

        <Route
          path="/client/interventions"
          element={<MesInterventions />}
        />

        <Route
          path="/client/interventions/:id"
          element={<DetailIntervention />}
        />

      </Route>




      <Route element={<ProtectedRoute allowedRole="technician" />}>
        <Route
          path="/technician/dashboard"
          element={<TechnicianDashboard />}
        />

        <Route
          path="/technician/missions"
          element={<MesMissions />}
        />
      </Route>



      <Route
        path="/"
        element={<Navigate to={getDashboardPath()} replace />}
      />



      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>

  );
}

export default App;







