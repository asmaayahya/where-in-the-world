import React, { type ReactNode } from "react";
import "./button.css";

type ButtonProps = {
  variant?: "solid" | "ghost";
  size?: "sm" | "md" | "lg";
  children?: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  onClick?: () => void;
  dark?: boolean;
};

export const Button: React.FC<ButtonProps> = ({
  variant = "solid",
  size = "md",
  children,
  leftIcon,
  rightIcon,
  className = "",
  onClick,
  dark = false,
}) => {
  const buttonClassName = `btn btn-${variant} btn-${size} ${dark ? "btn-dark" : ""} ${className}`;

  return (
    <button className={buttonClassName} onClick={onClick}>
      {leftIcon && <span className="btn-icon-left">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="btn-icon-right">{rightIcon}</span>}
    </button>
  );
};
