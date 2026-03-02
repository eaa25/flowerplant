import PlantItem from "./PlantItem";

export default function PlantList({ plants, setPlants }) {

  function deletePlantHandler(id) {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this care guide? 🥀"
    );

    if (isConfirmed) {
      setPlants(plants.filter((plant) => plant.id !== id));
    }
  }

  return (
    <>
      {plants.map((plant) => (
        <PlantItem
          key={plant.id}
          plant={plant}
          deleteHandler={deletePlantHandler}
        />
      ))}
    </>
  );
}