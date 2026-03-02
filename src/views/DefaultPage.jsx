import { useState, useEffect } from "react";
import PlantList from "../components/PlantList";
import SearchField from "../components/SearchField";
import plantsImage from "../assets/plants.jpg";
import careguide from "../data/careguide";
import PlantCard from "../components/PlantCard";

export default function DefaultPage() {

  // Load user plants from localStorage
  const [plants, setPlants] = useState(() => {
    const savedPlants = localStorage.getItem("plants");
    return savedPlants ? JSON.parse(savedPlants) : [];
  });

  // Search text
  const [filterText, setFilterText] = useState(() => {
    const savedFilter = localStorage.getItem("filterText");
    return savedFilter ? savedFilter : "";
  });

  // Filter
  const [levelFilter, setLevelFilter] = useState("");

  // Save search text
  useEffect(() => {
    localStorage.setItem("filterText", filterText);
  }, [filterText]);

  // Save plants
  useEffect(() => {
    localStorage.setItem("plants", JSON.stringify(plants));
  }, [plants]);

  // Sort user plants alphabetically
  const sortedPlants = [...plants].sort((a, b) =>
    (a.commonName || "").localeCompare(
      b.commonName || "",
      "en",
      { sensitivity: "base" }
    )
  );

  // Filter USER plants
  const filteredPlants = sortedPlants.filter((plant) =>
    (plant.commonName || "")
      .toLowerCase()
      .includes(filterText.toLowerCase()) &&
    (levelFilter === "" || plant.level === levelFilter)
  );

  // Filter BUILT-IN care guides
  const filteredCareguide = careguide.filter((plant) =>
    (plant.commonName || "")
      .toLowerCase()
      .includes(filterText.toLowerCase()) &&
    (levelFilter === "" || plant.level === levelFilter)
  );

  const handleInputChange = (event) => {
    setFilterText(event.target.value);
  };

  return (
    <>
      
      <section className="home-intro">
        <h1>Hello Plant Lover!</h1>

        <p>
          Welcome to FlowerPlant — a friendly space for plant lovers of all
          levels. Discover plant care tips, learn how to help your plants
          thrive, and manage your personal plant collection in one easy place.
        </p>

        <img
          src={plantsImage}
          alt="Green house plants"
          className="intro-image"
        />
      </section>


<section className="general-care">
  <h2>General Plant Care Guide 🌱</h2>

  <p>
    Plants may look different, but most houseplants thrive when a few
    basic needs are met. Understanding these fundamentals will help you
    keep your plants healthy and growing.
  </p>

  <p>
    <strong>Light:</strong> Most indoor plants prefer bright, indirect
    light. Place plants near a window where they receive natural light
    without strong direct sun, which can burn leaves. If a plant grows
    slowly or becomes pale, it may need more light.
  </p>

  <p>
    <strong>Watering:</strong> Overwatering is the most common mistake.
    Always check the soil before watering — if the top layer feels dry,
    it is usually time to water. Make sure pots have drainage holes so
    excess water can escape.
  </p>

  <p>
    <strong>Soil & Drainage:</strong> Healthy roots need air as well as
    moisture. Use well-draining soil suited to your plant type, and
    avoid letting plants sit in standing water.
  </p>

  <p>
    <strong>Humidity & Temperature:</strong> Most houseplants enjoy
    stable indoor temperatures and moderate humidity. Keep plants away
    from cold drafts, heaters, or sudden temperature changes.
  </p>

  <p>
    <strong>Observation:</strong> The best way to care for plants is to
    observe them. Yellow leaves, drooping stems, or slow growth are
    signs that something may need adjusting.
  </p>

  <p>
    With a little patience and attention, plant care becomes simple —
    and rewarding 💚
  </p>
</section>
      
      <section className="filters">
        <SearchField
          handleInput={handleInputChange}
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
      </section>

      
      <section className="careguide-section">
        <h2>Plant Care Guide</h2>

        {filteredCareguide.length > 0 ? (
          filteredCareguide.map((plant) => (
            <PlantCard key={plant.id} plant={plant} />
          ))
        ) : (
          <p>No care guides match your filter 🌼 </p>
        )}
      </section>

     
     <section className="user-plants">
  <h2>My Plants</h2>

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