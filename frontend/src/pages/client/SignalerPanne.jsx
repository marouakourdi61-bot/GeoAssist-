import { useEffect, useState } from "react";

import ClientSidebar from "../../components/client/ClientSidebar";
import ClientHeader from "../../components/client/ClientHeader";
import { getMySites } from "../../services/siteService";
import { createIntervention } from "../../services/interventionService";

import "./SignalerPanne.css";

function SignalerPanne() {
    const [sites, setSites] = useState([]);
    const [loadingSites, setLoadingSites] = useState(true);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState("");

    const [formData, setFormData] = useState({
        title: "",
        siteId: "",
        type: "",
        description: "",
    });

    useEffect(() => {
        const loadSites = async () => {
            try {
                const data = await getMySites();
                setSites(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoadingSites(false);
            }
        };

        loadSites();
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");
        setSaving(true);

        try {
            await createIntervention(formData);

            setSuccess("Votre signalement a été envoyé avec succès.");

            setFormData({
                title: "",
                siteId: "",
                type: "",
                description: "",
            });
        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="signaler-page">
            <ClientSidebar />

            <main className="signaler-main">
                <ClientHeader />

                <section className="signaler-content">
                    <div className="signaler-title">
                        <h1>Signaler une panne</h1>
                        <p>
                            Décrivez votre problème pour demander une intervention technique.
                        </p>
                    </div>

                    <div className="signaler-card">
                        <form
                            className="signaler-form"
                            onSubmit={handleSubmit}
                        >
                            <label htmlFor="title">
                                Titre du problème
                            </label>

                            <input
                                id="title"
                                type="text"
                                name="title"
                                placeholder="Ex : Panne de climatisation"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />

                            <label htmlFor="siteId">
                                Site concerné
                            </label>

                            <select
                                id="siteId"
                                name="siteId"
                                value={formData.siteId}
                                onChange={handleChange}
                                required
                                disabled={loadingSites || sites.length === 0}
                            >
                                <option value="">
                                    {loadingSites
                                        ? "Chargement des sites..."
                                        : "Sélectionner un site"}
                                </option>

                                {sites.map((site) => (
                                    <option
                                        key={site._id}
                                        value={site._id}
                                    >
                                        {site.name}
                                    </option>
                                ))}
                            </select>

                            {!loadingSites && sites.length === 0 && (
                                <p className="signaler-error">
                                    Vous devez ajouter un site avant de signaler une panne.
                                </p>
                            )}

                            <label htmlFor="type">
                                Type d’intervention
                            </label>

                            <select
                                id="type"
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    Sélectionner un type d’intervention
                                </option>

                                <option value="climatisation">
                                    Climatisation & Chauffage
                                </option>

                                <option value="electricite">
                                    Électricité
                                </option>

                                <option value="plomberie">
                                    Plomberie
                                </option>

                                <option value="serrurerie">
                                    Serrurerie
                                </option>
                            </select>

                            <label htmlFor="description">
                                Description du problème
                            </label>

                            <textarea
                                id="description"
                                name="description"
                                placeholder="Décrivez le problème rencontré..."
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />


                            {success && (
                                <p className="signaler-success">
                                    {success}
                                </p>
                            )}


                            {error && (
                                <p className="signaler-error">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="signaler-submit"
                                disabled={loadingSites || sites.length === 0 || saving}
                            >
                                {saving ? "Envoi en cours..." : "Envoyer le signalement"}
                            </button>
                        </form>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default SignalerPanne;
