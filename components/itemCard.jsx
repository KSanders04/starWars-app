import PersonCard from "./cards/personCard";
import FilmCard from "./cards/filmCard";
import PlanetCard from "./cards/planetCard";
import StarshipCard from "./cards/starshipCard";
import VehicleCard from "./cards/vehicleCard";

function ItemCard({ item }) {
  const isPerson = item.birth_year !== undefined;
  const isFilm = item.director !== undefined;
  const isPlanet = item.climate !== undefined;
  const isStarship = item.starship_class !== undefined;
  const isVehicle = item.vehicle_class !== undefined;

  if (isPerson) return <PersonCard item={item} />;
  if (isFilm) return <FilmCard item={item} />;
  if (isPlanet) return <PlanetCard item={item} />;
  if (isStarship) return <StarshipCard item={item} />;
  if (isVehicle) return <VehicleCard item={item} />;

  return null;
}

export default ItemCard;
