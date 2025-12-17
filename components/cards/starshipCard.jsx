function StarshipCard({ item }) {
  return (
    <div className="card">
      <h2>{item.name}</h2>
      <p>
        <strong>Model:</strong> {item.model}
      </p>
      <p>
        <strong>Manufacturer:</strong> {item.manufacturer}
      </p>
      <p>
        <strong>Class:</strong> {item.starship_class}
      </p>
      <p>
        <strong>Cost:</strong> {item.cost_in_credits}
      </p>
    </div>
  );
}

export default StarshipCard;
