import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/molecules/Header/Header";
import { useRegion } from "./hooks/useRegion";
import { useCountries } from "./hooks/useCountries";
import { CountryDetails } from "./pages/CountryDetails/CountryDetails";
import { HomePage } from "./pages/HomePage/HomePage";
import { useDarkMode } from "./Context/DarkModeContext";

function App() {
  const { region, setRegion } = useRegion();
  const [searchTerm, setSearchTerm] = useState("");
  const { countries, loading } = useCountries(searchTerm);
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <div className={`app ${isDarkMode ? "dark" : ""}`}>
      <Header isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                countries={countries.filter((country) =>
                  region ? country.region === region : true
                )}
                loading={loading}
                region={region}
                setRegion={setRegion}
                searchTerm={searchTerm}
                onSearch={setSearchTerm}
                dark={isDarkMode}
              />
            }
          />

          <Route path="/country/:name" element={<CountryDetails />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
