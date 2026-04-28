import ItemCard from "../itemCard";

function ResultsList({ items }) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="peopleList">
      {items.map((item) => (
        <ItemCard key={item.url} item={item} />
      ))}
    </div>
  );
}

export default ResultsList;
