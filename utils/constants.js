export const baseURL = "https://swapi.info/api";

export const searchCategories = {
  PEOPLE: "people",
  FILMS: "films",
  PLANETS: "planets",
  VEHICLES: "vehicles",
  STARSHIPS: "starships",
};

export const defaultValues = {
  FILMS: ["Unknown"],
  SPECIES: ["Human"],
  STARSHIPS: ["Unknown"],
  VEHICLES: ["Unknown"],
  HOMEWORLD: "Unknown",
};

export const errorMessages = {
  NO_CATEGORY: "Please select a category.",
  NO_RESULTS: "No results. Blame the stormtroopers.",
};
