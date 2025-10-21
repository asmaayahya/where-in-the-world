import { useState, useEffect } from "react";

export interface Country {
  name: { 
    common: string; 
    nativeName?: Record<string, { common: string }> 
  };
  population: number;
  region: string;
  subregion?: string;
  capital?: string[];
  flags: { svg: string; png: string };
  tld?: string[];
  currencies?: Record<string, { name: string }>;
  languages?: Record<string, string>;
  borders?: string[];
  cca3?: string;
}

export const useCountries = (searchTerm: string) => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchCountries = async () => {
      setLoading(true);
      try {
        let data: Country[] = [];

        if (!searchTerm) {
          const regions = ['africa', 'americas', 'asia', 'europe', 'oceania'];
          const promises = regions.map(region =>
            fetch(`https://restcountries.com/v3.1/region/${region}`, { signal }).then(r => r.json())
          );
          const results = await Promise.all(promises);
          data = results.flat();
        } else {

          const res = await fetch(`https://restcountries.com/v3.1/name/${searchTerm}`, { signal });
          if (!res.ok) {
            setCountries([]); // no results found
            setLoading(false);
            return;
          }
          data = await res.json();
        }

        setCountries(data);
      } catch (err: any) {
        if (err.name !== "AbortError") {
          console.error("Failed to fetch countries:", err);
          setCountries([]);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();

    return () => controller.abort();
  }, [searchTerm]);

  return { countries, loading };
};

export const fetchCountryNameByCode = async (code: string): Promise<string | null> => {
  try {
    const res = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data[0]?.name?.common ?? null;
  } catch (err) {
    console.error("Failed to fetch country name:", err);
    return null;
  }
};
