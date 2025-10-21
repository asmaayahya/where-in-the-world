import React, { useState, useEffect } from "react";
import { FiX } from "react-icons/fi";
import { MdOutlineSearch } from "react-icons/md";
import { useDebounce } from "../../../hooks/useDebounce";
import "./SearchBar.css";

interface SearchBarProps {
  onSearch?: (value: string) => void;
  placeholder?: string;
  className?: string;
  debounceDelay?: number;
  dark?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  placeholder = "Search for a country...",
  className = "",
  debounceDelay = 300,
  dark = false,
}) => {
  const [query, setQuery] = useState<string>("");
  const debouncedQuery = useDebounce(query, debounceDelay);

  useEffect(() => {
    onSearch?.(debouncedQuery.trim());
  }, [debouncedQuery, onSearch]);

  const handleClear = () => {
    setQuery("");
    onSearch?.("");
  };

  return (
    <div className={`search-bar ${className} ${dark ? "dark" : ""}`}>
      <div className={`search-input-wrapper ${dark ? "dark" : ""}`}>
        <span className={`search-icon ${dark ? "dark" : ""}`}>
          <MdOutlineSearch size={20} />
        </span>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={`search-input ${dark ? "dark" : ""}`}
        />

        {query && (
          <button
            className={`clear-btn ${dark ? "dark" : ""}`}
            onClick={handleClear}
          >
            <FiX size={18} />
          </button>
        )}
      </div>
    </div>
  );
};
