import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PlantList from "../components/PlantList";
import SearchField from "../components/SearchField";

export default function AddPlant() {

  // Load saved plants from localStorage
  const [plants, setPlants] = useState(() => {
    const savedPlants = localStorage.getItem("plants");
    return savedPlants ? JSON.parse(savedPlants) : [];
  });

  // Form fields
  const [commonName, setCommonName] = useState("");
  const [scientificName, setScientificName] = useState("");
  const [light, setLight] = useState("");
  const [watering, setWatering] = useState("");
  const [soil, setSoil] = useState("");
  const [level, setLevel] = useState("");

  // Filters
  const [filterText, setFilterText] = useState("");
  const [levelFilter, setLevelFilter] = useState("");

  const navigate = useNavigate();

  // Save plants
  useEffect(() => {
    localStorage.setItem("plants", JSON.stringify(plants));
  }, [plants]);

  // Create new plant
  function createHandler(e) {
    e.preventDefault();

    const highestId =
      plants.length > 0
        ? Math.max(...plants.map((plant) => plant.id))
        : -1;

    const newPlant = {
      id: highestId + 1,
      commonName,
      scientificName,
      light,
      watering,
      soil,
      level,
    };

    setPlants([...plants, newPlant]);

    navigate("/");
  }

  // Filter plants
  const filteredPlants = plants.filter((plant) =>
    plant.commonName.toLowerCase().includes(filterText.toLowerCase()) &&
    (levelFilter === "" || plant.level === levelFilter)
  );

  return (
    <>
    
      <form onSubmit={createHandler}>
        <h2>Add Plant Care Guide 🌱</h2>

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

        <button type="submit">Add Plant</button>
      </form>

    
      <section className="user-plants">
        <h2>My Plant Collection 🌿</h2>

        
        <div className="filters">
          <SearchField
            handleInput={(e) => setFilterText(e.target.value)}
            filter={filterText}
          />

          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
          >
            <option value="">All levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Expert">Expert</option>
          </select>
        </div>

        {plants.length === 0 ? (
          <p>No plants added yet 🌱</p>
        ) : filteredPlants.length === 0 ? (
          <p>No plants match your filter 🔎</p>
        ) : (
          <PlantList plants={filteredPlants} setPlants={setPlants} />
        )}
      </section>
    </>
  );
}