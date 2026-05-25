import Link from "next/link";
import "./styles.css";

const Header = () => {
  return (
    <div className="Header">
      <h1>Rick y Morty App</h1>

      <div className="HeaderLinks">
        <Link href="/">Pagina principal</Link>
      </div>
    </div>
  );
};

export default Header;