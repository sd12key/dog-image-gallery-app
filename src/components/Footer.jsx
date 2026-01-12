import react_svg from "../../icons/react.svg";
import vite_svg from "../../icons/vite.svg";

const Footer = ({ children }) => {
  return (
    <footer>
      <img src={react_svg} alt="React logo" />
      <h3>{children}</h3>
      <img src={vite_svg} alt="Vite logo" />
    </footer>
  );
};

export default Footer;
