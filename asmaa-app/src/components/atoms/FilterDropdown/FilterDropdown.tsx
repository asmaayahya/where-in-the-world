import React, { useState } from "react";
import "./FilterDropdown.css";

interface FilterDropdownProps {
  value: string;
  onChange: (region: string) => void;
  className?: string;
  dark?: boolean;
}

export const FilterDropdown: React.FC<FilterDropdownProps> = ({
  value,
  onChange,
  className = "",
  dark = false,
}) => {
  const [open, setOpen] = useState(false);
  const regions = ["Africa", "America", "Asia", "Europe", "Oceania"];

  return (
    <div className={`filter-dropdown ${className} ${dark ? "dark" : ""}`}>
      <div
        className={`filter-selected ${dark ? "dark" : ""}`}
        onClick={() => setOpen(!open)}
      >
        {value || "Filter by Region"}
        <span className={`arrow ${open ? "open" : ""} ${dark ? "dark" : ""}`}></span>
      </div>

      {open && (
        <ul className={`filter-options ${dark ? "dark" : ""}`}>
          {regions.map((region) => (
            <li
              key={region}
              onClick={() => {
                onChange(region);
                setOpen(false);
              }}
            >
              {region}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
