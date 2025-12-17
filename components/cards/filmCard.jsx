function FilmCard({ item }) {
  return (
    <div className="card">
      <h2>{item.title}</h2>
      <p>
        <strong>Episode:</strong> {item.episode_id}
      </p>
      <p>
        <strong>Director:</strong> {item.director}
      </p>
      <p>
        <strong>Producer:</strong> {item.producer}
      </p>
      <p>
        <strong>Release Date:</strong> {item.release_date}
      </p>
    </div>
  );
}

export default FilmCard;
