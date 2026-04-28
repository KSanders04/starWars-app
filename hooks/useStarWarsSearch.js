import { useState } from "react";
import { searchStarWars } from "../utils/swapiService";

/**
 * Custom hook for managing Star Wars search functionality
 */
export function useStarWarsSearch() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState("");

  const search = async (query) => {
    // if (!query?.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const results = await searchStarWars(category, query);
      setItems(results);
    } catch (err) {
      console.error(err);
      setError(err.message);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    setItems([]);
    setError(null);
  };

  const clearResults = () => {
    setItems([]);
    setError(null);
  };

  return {
    items,
    loading,
    error,
    category,
    search,
    handleCategoryChange,
    clearResults,
  };
}
