import { useStarWarsSearch } from "../hooks/useStarWarsSearch";
import Logo from "./ui/Logo";
import SearchBar from "./ui/SearchBar";
import LoadingIndicator from "./ui/LoadingIndicator";
import ResultsList from "./ui/ResultsList";
import ErrorMessage from "./ui/ErrorMessage";
import "./starWars.css";

function StarWars() {
  const { items, loading, error, category, search, handleCategoryChange } =
    useStarWarsSearch();

  return (
    <div className="container">
      <Logo />
      <SearchBar
        category={category}
        onCategoryChange={handleCategoryChange}
        onSearch={search}
      />
      {error && <ErrorMessage message={error} />}
      {loading ? <LoadingIndicator /> : <ResultsList items={items} />}
    </div>
  );
}

export default StarWars;
