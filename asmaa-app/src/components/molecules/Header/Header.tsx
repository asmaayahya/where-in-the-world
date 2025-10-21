import { Button } from "../../atoms/Button/Button";
import "./Header.css";
import { IoMoon, IoMoonOutline } from "react-icons/io5";

interface HeaderProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  isDarkMode,
  onToggleDarkMode,
  className,
}) => {
  return (
    <header className={`header ${isDarkMode ? "dark" : ""} ${className || ""}`}>
      <div className="logo">Where in the world?</div>
      <nav className="nav">
        <Button
          variant="ghost"
          leftIcon={isDarkMode ? <IoMoon /> : <IoMoonOutline />}
          className="dark-button"
          onClick={onToggleDarkMode}
        >
          {isDarkMode ? "Dark Mode"  : "Light Mode"}
        </Button>
      </nav>
    </header>
  );
};

export default Header;
