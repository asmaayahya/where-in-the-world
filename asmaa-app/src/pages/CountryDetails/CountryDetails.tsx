import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "../../components/atoms/Button/Button";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useDarkMode } from "../../Context/DarkModeContext";
import { useCountries, fetchCountryNameByCode } from "../../hooks/useCountries";
import "./CountryDetails.css";
import { Column } from "../../components/atoms/Column/Column";

export const CountryDetails = () => {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const { isDarkMode } = useDarkMode();
  const { countries, loading } = useCountries("");
  const [borderNames, setBorderNames] = useState<Record<string, string>>({});
  const [loadingBorders, setLoadingBorders] = useState(false);

  const country = countries.find(
    (c) => c.name.common.toLowerCase() === name?.toLowerCase()
  );

  // Fetch border country names
  useEffect(() => {
    const borders = country?.borders;
    if (!borders || borders.length === 0) return;

    const fetchBorderNames = async () => {
      setLoadingBorders(true);
      const names: Record<string, string> = {};
      
      // Fetch all border names in parallel
      const borderPromises = borders.map(async (borderCode) => {
        const borderName = await fetchCountryNameByCode(borderCode);
        return { code: borderCode, name: borderName };
      });

      const results = await Promise.all(borderPromises);
      
      results.forEach(({ code, name }) => {
        if (name) {
          names[code] = name;
        }
      });
      
      setBorderNames(names);
      setLoadingBorders(false);
    };

    fetchBorderNames();
  }, [country]);

  if (loading) return <div className="loading-text">Loading...</div>;
  if (!country) return <div className="error-text">Country not found</div>;

  const {
    name: { common, nativeName },
    population,
    region,
    subregion,
    capital,
    tld,
    currencies,
    languages,
    borders = [],
    flags,
  } = country;

  const native = Object.values(nativeName || {})[0]?.common || common;
  const currencyList = Object.values(currencies || {})
    .map((c) => c.name)
    .join(", ") || "N/A";
  const languageList = Object.values(languages || {}).join(", ") || "N/A";

  return (
    <>
      <div className="country-back">
        <Button
          size="md"
          onClick={() => navigate("/")}
          leftIcon={<FaArrowLeftLong />}
          dark={isDarkMode}
        >
          Back
        </Button>
      </div>
    <div className="country-details">

      <div className="country-details-wrapper">
        <Column className="country-flag-column">
          <img
            src={flags.svg}
            alt={`${common} flag`}
            className="country-flag"
          />
        </Column>

        <Column className="country-info-column">
          <h1 className="country-name">{common}</h1>

          <div className="details-grid">
            <Column gap="0.5rem">
              <p><span className="label">Native Name:</span> <span className="value">{native}</span></p>
              <p><span className="label">Population:</span> <span className="value">{population.toLocaleString()}</span></p>
              <p><span className="label">Region:</span> <span className="value">{region || "N/A"}</span></p>
              <p><span className="label">Sub Region:</span> <span className="value">{subregion || "N/A"}</span></p>
              <p><span className="label">Capital:</span> <span className="value">{capital?.[0] || "N/A"}</span></p>
            </Column>

            <Column gap="0.5rem">
              <p><span className="label">Top Level Domain:</span> <span className="value">{tld?.[0] || "N/A"}</span></p>
              <p><span className="label">Currencies:</span> <span className="value">{currencyList}</span></p>
              <p><span className="label">Languages:</span> <span className="value">{languageList}</span></p>
            </Column>
          </div>

          {borders.length > 0 && (
            <div className="border-countries">
              <p className="label">Border Countries:</p>
              {loadingBorders ? (
                <div>Loading borders...</div>
              ) : (
                <div className="border-buttons">
                  {borders.map((borderCode) => {
                    const borderCountryName = borderNames[borderCode] || borderCode;

                    return (
                      <Button
                        key={borderCode}
                        size="sm"
                        dark={isDarkMode}
                        className="border-btn"
                        onClick={() => navigate(`/country/${borderCountryName}`)}
                      >
                        {borderCountryName}
                      </Button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

        </Column>
      </div>
    </div>
    </>
  );
};