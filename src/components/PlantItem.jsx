import { Link } from "react-router-dom";

export default function PlantItem({ plant, deleteHandler }) {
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

      <div className="plant-actions">
        <Link to={`/update/${plant.id}`}>Edit plant</Link>

        <button onClick={() => deleteHandler(plant.id)}>
          Delete plant
        </button>
      </div>
    </div>
  );
}