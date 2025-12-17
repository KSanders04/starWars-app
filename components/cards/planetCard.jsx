function PlanetCard({ item }) {
  return (
    <div className="card">
      <h2>{item.name}</h2>
      <p>
        <strong>Climate:</strong> {item.climate}
      </p>
      <p>
        <strong>Terrain:</strong> {item.terrain}
      </p>
      <p>
        <strong>Population:</strong> {item.population}
      </p>
    </div>
  );
}

export default PlanetCard;
