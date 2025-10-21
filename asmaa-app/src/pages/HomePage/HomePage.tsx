import React from "react";
import { useNavigate } from "react-router-dom";
import { SearchBar } from "../../components/molecules/SearchBar/SearchBar";
import { FilterDropdown } from "../../components/atoms/FilterDropdown/FilterDropdown";
import { CardList } from "../../components/molecules/CardList/CardList";
import { Card } from "../../components/molecules/Card/Card";
import { type Country } from "../../hooks/useCountries";
import "./HomePage.css";


interface HomePageProps {
  countries: Country[];
  loading: boolean;
  region: string;
  setRegion: (region: string) => void;
  searchTerm: string;
  onSearch: (value: string) => void;
  dark: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  countries,
  loading,
  region,
  setRegion,
  onSearch,
  dark,
}) => {
  const navigate = useNavigate();

  return (
    <>
      <div className="controls">
        <SearchBar
          onSearch={onSearch}
          placeholder="Search for a country..."
          dark={dark}
        />
        <FilterDropdown value={region} onChange={setRegion} dark={dark} />
      </div>

      {loading ? (
        <div className={`loading ${dark ? "dark" : ""}`}>Loading countries...</div>
      ) : (
        <CardList
          data={countries}
          renderCard={(country: Country) => (
            <Card
              title={country.name.common}
              media={<img src={country.flags.svg} alt={country.name.common} className="card-flag" />}
              details={[
                { label: "Population", value: country.population.toLocaleString() },
                { label: "Region", value: country.region },
                { label: "Capital", value: country.capital?.[0] || "N/A" },
              ]}
              dark={dark}
              className="clickable-card"
              onClick={() => navigate(`/country/${country.name.common}`)}
            />
          )}
        />
      )}
    </>
  );
};
