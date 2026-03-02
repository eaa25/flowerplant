export default function PlantCard({ plant }) {
  return (
    <div className="plant-card">
      <h3>{plant.commonName}</h3>

      <p>
        <strong>Scientific name:</strong> {plant.scientificName}
      </p>

      <p>
        <strong>Light:</strong> {plant.light}
      </p>

      <p>
        <strong>Watering:</strong> {plant.watering}
      </p>

      <p>
        <strong>Soil:</strong> {plant.soil}
      </p>

      <p>
        <strong>Level:</strong> {plant.level}
      </p>
    </div>
  );
}