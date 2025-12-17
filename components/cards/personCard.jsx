function PersonCard({ item }) {
  return (
    <div className="card">
      <h2>{item.name}</h2>
      <p>
        <strong>Homeworld:</strong> {item.homeworld}
      </p>
      <p>
        <strong>Height:</strong> {(item.height / 30.48).toFixed(2)} ft
      </p>
      <p>
        <strong>Eye Color:</strong> {item.eye_color}
      </p>
      <p>
        <strong>Films:</strong> {item.films?.join(", ")}
      </p>
      <p>
        <strong>Species:</strong> {item.species?.join(", ")}
      </p>
      <p>
        <strong>Starships:</strong> {item.starships?.join(", ")}
      </p>
      <p>
        <strong>Vehicles:</strong> {item.vehicles?.join(", ")}
      </p>
    </div>
  );
}

export default PersonCard;
