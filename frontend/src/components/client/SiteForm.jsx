import { useEffect, useState } from "react";
import { getActiveSectors } from "../../services/sectorService";
import MapPicker from "../map/MapPicker";

function SiteForm({ site, error: submitError, onClose, onSubmit }) {
    const [sectors, setSectors] = useState([]);
    const [loadingSectors, setLoadingSectors] = useState(true);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: site?.name || "",
        address: site?.address || "",
        description: site?.description || "",
        sector: site?.sector?._id || site?.sectorId || "",
        latitude: site?.latitude ?? site?.location?.coordinates?.[1] ?? "",
        longitude: site?.longitude ?? site?.location?.coordinates?.[0] ?? "",
    });

    const cities = [
        ...new Set(sectors.map((sector) => sector.city))
    ].sort();
    useEffect(() => {
        const loadSectors = async () => {
            try {
                const data = await getActiveSectors();
                setSectors(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoadingSectors(false);
            }
        };

        loadSectors();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    };

    const handlePositionChange = ([latitude, longitude]) => {
        setFormData((previousData) => ({
            ...previousData,
            latitude: latitude.toFixed(6),
            longitude: longitude.toFixed(6),
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="site-form-overlay">
            <div className="site-form-modal">
                <div className="site-form-header">
                    <div>
                        <h2>
                            {site ? "Modifier le site" : "Ajouter un site"}
                        </h2>
                        <p>Renseignez les informations de votre site.</p>
                    </div>

                    <button type="button" onClick={onClose}>
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    {submitError && (
                        <p className="site-form-error" role="alert">
                            {submitError}
                        </p>
                    )}


                    <label>Nom du site</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ex : Bureau Centre"
                        required
                    />

                    <label>Adresse</label>
                    <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Adresse du site"
                        required
                    />

                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Description du site"
                    />

                    <label>Ville</label>
                    <select
                        name="sector"
                        value={formData.sector}
                        onChange={handleChange}
                        required
                        disabled={loadingSectors}
                    >
                        <option value="">
                            {loadingSectors
                                ? "Chargement des villes..."
                                : "Sélectionner une ville"}
                        </option>

                        {cities.map((city) => {
                            const citySector = sectors.find(
                                (sector) => sector.city === city
                            );

                            return (
                                <option key={city} value={citySector._id}>
                                    {city}
                                </option>
                            );
                        })}
                    </select>

                    {error && (
                        <p className="site-form-error">{error}</p>
                    )}

                    <label>Position exacte du site</label>

                    <MapPicker
                        position={
                            formData.latitude !== "" &&
                                formData.longitude !== ""
                                ? [
                                    Number(formData.latitude),
                                    Number(formData.longitude),
                                ]
                                : null
                        }
                        onPositionChange={handlePositionChange}
                    />

                    <div className="site-form-coordinates">
                        <div>
                            <label>Latitude</label>
                            <input
                                type="number"
                                name="latitude"
                                value={formData.latitude}
                                onChange={handleChange}
                                step="any"
                                min="-90"
                                max="90"
                                required
                            />
                        </div>

                        <div>
                            <label>Longitude</label>
                            <input
                                type="number"
                                name="longitude"
                                value={formData.longitude}
                                onChange={handleChange}
                                step="any"
                                min="-180"
                                max="180"
                                required
                            />
                        </div>
                    </div>

                    <div className="site-form-actions">
                        <button type="button" onClick={onClose}>
                            Annuler
                        </button>

                        <button type="submit">
                            {site
                                ? "Enregistrer les modifications"
                                : "Ajouter le site"}
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
}

export default SiteForm;
