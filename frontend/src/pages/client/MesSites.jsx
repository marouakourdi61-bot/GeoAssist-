
import { useEffect, useState } from "react";

import ClientSidebar from "../../components/client/ClientSidebar";
import ClientHeader from "../../components/client/ClientHeader";
import SiteCard from "../../components/client/SiteCard";
import SiteForm from "../../components/client/SiteForm";
import { getMySites, createSite, updateSite, } from "../../services/siteService";

import "./MesSites.css";

function MesSites() {
    const [sites, setSites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [selectedSite, setSelectedSite] = useState(null);
    const [formError, setFormError] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const loadSites = async () => {
            try {
                const data = await getMySites();
                setSites(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        loadSites();
    }, []);

    const handleAddSite = () => {
        setSelectedSite(null);
        setShowForm(true);
    };

    const handleEditSite = (site) => {
        setSelectedSite(site);
        setShowForm(true);
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setSelectedSite(null);
        setFormError("");
    };


    const handleSubmit = async (formData) => {
        try {
            setFormError("");
            setSaving(true);

            const siteData = {
                ...formData,
                latitude: Number(formData.latitude),
                longitude: Number(formData.longitude),
            };

            if (selectedSite) {
                await updateSite(selectedSite._id, siteData);
            } else {
                await createSite(siteData);
            }

            const updatedSites = await getMySites();
            setSites(updatedSites);
            handleCloseForm();

        } catch (error) {
            setFormError(error.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="mes-sites-page">
            <ClientSidebar />

            <main className="mes-sites-main">
                <ClientHeader />

                <section className="mes-sites-content">
                    <div className="mes-sites-title">
                        <div>
                            <h1>Mes sites</h1>
                            <p>Gérez les sites associés à votre compte.</p>
                        </div>

                        <button
                            className="add-site-button"
                            onClick={handleAddSite}
                        >
                            + Ajouter un site
                        </button>
                    </div>
                    {error && (
                        <p className="site-form-error">{error}</p>
                    )}

                    <div className="mes-sites-toolbar">
                        <input
                            type="text"
                            placeholder="Rechercher un site..."
                        />

                        <button className="filter-site-button">
                            Filtrer
                        </button>
                    </div>

                    {loading ? (
                        <p>Chargement des sites...</p>
                    ) : sites.length > 0 ? (
                        <div className="sites-grid">
                            {sites.map((site) => (
                                <SiteCard
                                    key={site._id}
                                    site={{
                                        ...site,
                                        id: site._id,
                                        sector: site.sector?.name || "",
                                        sectorId: site.sector?._id,
                                        latitude: site.location?.coordinates?.[1],
                                        longitude: site.location?.coordinates?.[0],
                                    }}
                                    onEdit={() => handleEditSite(site)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="mes-sites-empty">
                            <h2>Aucun site pour le moment</h2>
                            <p>
                                Commencez par ajouter votre premier site.
                            </p>
                        </div>
                    )}
                </section>
            </main>

            {showForm && (
                <SiteForm
                    site={selectedSite}
                    error={formError}
                    onClose={handleCloseForm}
                    onSubmit={handleSubmit}
                />
            )}
        </div>
    );


}


export default MesSites;
