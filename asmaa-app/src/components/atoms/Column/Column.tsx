import React from "react";
import "./Column.css";

interface ColumnProps {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center" | "right";
  justify?: "start" | "center" | "end" | "space-between" | "space-around";
  gap?: string | number;
  onClick?: () => void;
}

export const Column: React.FC<ColumnProps> = ({
  children,
  className = "",
  align,
  justify,
  gap,
  onClick,
}) => {
  const style: React.CSSProperties = {};
  if (align) style.textAlign = align;
  if (justify) style.justifyContent = justify;
  if (gap) style.gap = typeof gap === "number" ? `${gap}px` : gap;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      className={`column ${className}`}
      style={style}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
};
