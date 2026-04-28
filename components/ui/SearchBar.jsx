import { useRef } from "react";
import CategorySelect from "./CategorySelect";

function SearchBar({ category, onCategoryChange, onSearch }) {
  const inputRef = useRef();

  const handleSearch = () => {
    const query = inputRef.current?.value;
    if (query) {
      onSearch(query);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleCategoryChange = (newCategory) => {
    onCategoryChange(newCategory);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="searchContainer">
      <CategorySelect value={category} onChange={handleCategoryChange} />
      <input
        className="searchBox"
        ref={inputRef}
        type="text"
        placeholder="Search..."
        onKeyDown={handleKeyDown}
      />
      <button className="searchButton" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;
