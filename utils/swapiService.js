import { baseURL, defaultValues, errorMessages } from "./constants";

const searchFields = {
  people: "name",
  films: "title",
  planets: "name",
  vehicles: "name",
  starships: "name",
};

export async function expandUrls(urls) {
  if (!urls || urls.length === 0) return [];
  return await Promise.all(
    urls.map((url) => fetch(url).then((res) => res.json())),
  );
}

export async function expandEntityData(entity) {
  const [films, species, starships, vehicles, homeworld] = await Promise.all([
    expandUrls(entity.films || []),
    expandUrls(entity.species || []),
    expandUrls(entity.starships || []),
    expandUrls(entity.vehicles || []),
    entity.homeworld ? fetch(entity.homeworld).then((res) => res.json()) : null,
  ]);

  return {
    ...entity,
    films: films.length ? films.map((f) => f.title) : defaultValues.FILMS,
    species: species.length
      ? species.map((s) => s.name)
      : defaultValues.SPECIES,
    starships: starships.length
      ? starships.map((s) => s.name)
      : defaultValues.STARSHIPS,
    vehicles: vehicles.length
      ? vehicles.map((v) => v.name)
      : defaultValues.VEHICLES,
    homeworld: homeworld ? homeworld.name : defaultValues.HOMEWORLD,
  };
}

async function fetchCollection(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data.results)) {
    return data.results;
  }

  return [];
}

export async function searchStarWars(category, query) {
  if (!category) {
    throw new Error(errorMessages.NO_CATEGORY);
  }

  const url = `${baseURL}/${category}`;
  const items = await fetchCollection(url);
  const normalizedQuery = query.trim().toLowerCase();
  const searchField = searchFields[category] || "name";

  const results = normalizedQuery
    ? items.filter((item) => {
        const value = item[searchField];

        return String(value || "")
          .toLowerCase()
          .includes(normalizedQuery);
      })
    : items;

  if (!results.length) {
    throw new Error(errorMessages.NO_RESULTS);
  }

  const expandedResults = await Promise.all(results.map(expandEntityData));

  return expandedResults;
}
