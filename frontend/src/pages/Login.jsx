import { useState } from "react";
import { loginUser } from "../services/authService";
import "./Login.css";
import { useAuth } from "../context/AuthContext";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("client");

    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const result = await loginUser({
                email,
                password,
            });

            if (result.data.user.role !== role) {
                setError(
                    "Le type de compte sélectionné ne correspond pas à votre compte."
                );
                return;
            }

            login(
                result.data.user,
                result.data.token,
                rememberMe
            );

        } catch (error) {
            setError(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <header className="login-header">
                <div className="brand">
                    <span className="brand-name">GeoAssist</span>
                    <span className="brand-description">
                        Interventions de proximité
                    </span>
                </div>
            </header>

            <main className="login-main">

                <section className="login-card">

                    <div className="login-heading">
                        <span className="welcome-text">
                            BIENVENUE SUR GEOASSIST
                        </span>

                        <h1>Connectez-vous</h1>

                        <p>
                            Accédez à votre espace de gestion.
                        </p>
                    </div>

                    <div className="role-tabs">
                        <button
                            type="button"
                            className={role === "client" ? "active" : ""}
                            onClick={() => setRole("client")}
                        >
                            Client
                        </button>

                        <button
                            type="button"
                            className={role === "technician" ? "active" : ""}
                            onClick={() => setRole("technician")}
                        >
                            Technicien
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label htmlFor="email">
                                Adresse email
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Entrez votre email"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">
                                Mot de passe
                            </label>

                            <div className="password-wrapper">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Entrez votre mot de passe"
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="toggle-password"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={
                                        showPassword
                                            ? "Masquer le mot de passe"
                                            : "Afficher le mot de passe"
                                    }
                                >
                                    {showPassword ? "visibility_off" : "visibility"}
                                </button>
                            </div>
                        </div>

                        <div className="login-options">

                            <label className="remember-option">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) =>
                                        setRememberMe(e.target.checked)
                                    }
                                />

                                <span>Se souvenir de moi</span>
                            </label>

                            <a href="#mot-de-passe-oublie">
                                Mot de passe oublié ?
                            </a>

                        </div>

                        {error && (
                            <p className="login-error" role="alert">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? "Connexion..." : "Se connecter"}
                        </button>

                    </form>

                </section>

            </main>

        </div>
    );
}

export default Login;
