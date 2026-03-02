import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditPlant() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Load plants from localStorage
  const [plants, setPlants] = useState(() => {
    const savedPlants = localStorage.getItem("plants");
    return savedPlants ? JSON.parse(savedPlants) : [];
  });

  // Find the plant to edit
  const plant = plants.find((p) => p.id === Number(id));

  // Form state
  const [commonName, setCommonName] = useState("");
  const [scientificName, setScientificName] = useState("");
  const [light, setLight] = useState("");
  const [watering, setWatering] = useState("");
  const [soil, setSoil] = useState("");
  const [level, setLevel] = useState("");

  // Save plants whenever updated
  useEffect(() => {
    localStorage.setItem("plants", JSON.stringify(plants));
  }, [plants]);

  // Fill form when plant is found
  useEffect(() => {
    if (plant) {
      setCommonName(plant.commonName || "");
      setScientificName(plant.scientificName || "");
      setLight(plant.light || "");
      setWatering(plant.watering || "");
      setSoil(plant.soil || "");
      setLevel(plant.level || "");
    }
  }, [plant]);

  // Update plant
  function updateHandler(e) {
    e.preventDefault();

    const updatedPlant = {
      id: Number(id),
      commonName,
      scientificName,
      light,
      watering,
      soil,
      level,
    };

    setPlants(
      plants.map((p) =>
        p.id === Number(id) ? updatedPlant : p
      )
    );

    navigate("/");
  }

  return (
    <form onSubmit={updateHandler}>
      <h2>Edit Plant 🌱</h2>

      <div>
        <label>ID:</label>
        <input type="number" value={id} readOnly />
      </div>

      <div>
        <label>Common name:</label>
        <input
          type="text"
          required
          value={commonName}
          onChange={(e) => setCommonName(e.target.value)}
        />
      </div>

      <div>
        <label>Scientific name:</label>
        <input
          type="text"
          required
          value={scientificName}
          onChange={(e) => setScientificName(e.target.value)}
        />
      </div>

      <div>
        <label>Light:</label>
        <input
          type="text"
          required
          value={light}
          onChange={(e) => setLight(e.target.value)}
        />
      </div>

      <div>
        <label>Watering:</label>
        <input
          type="text"
          required
          value={watering}
          onChange={(e) => setWatering(e.target.value)}
        />
      </div>

      <div>
        <label>Soil:</label>
        <input
          type="text"
          required
          value={soil}
          onChange={(e) => setSoil(e.target.value)}
        />
      </div>

      <div>
        <label>Level:</label>
        <select
          required
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="">Select level</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Expert">Expert</option>
        </select>
      </div>

      <button type="submit">Update Plant</button>
    </form>
  );
}