import React, { type ReactNode } from "react";
import "./Card.css";
import { Column } from "../../atoms/Column/Column";

interface CardProps {
  media?: ReactNode;
  title: string;
  details?: {
    label: string;
    value: string | number;
  }[];
  className?: string;
  dark?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  media,
  title,
  details,
  className,
  dark,
  onClick,
}) => {
  return (
    <Column
      justify="start"
      className={`card ${dark ? "dark" : ""} ${className || ""}`}
      onClick={onClick}
    >
      {media && <div className="card-media">{media}</div>}

      <div className="card-info">
        <div className="card-title">{title}</div>

        {details && details.length > 0 && (
          <div className="card-details">
            {details.map((item, index) => (
              <div key={index} className="card-detail-item">
                <span className="card-detail-label">{item.label}:</span>{" "}
                <span className="card-detail-value">{item.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Column>
  );
};
