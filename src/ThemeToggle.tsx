import { FaRegSun, FaRegMoon } from "react-icons/fa";
import useGlobalContext from "./globalContext";

const ThemeToggle = () => {
  const { toggleDarkTheme, isDarkTheme } = useGlobalContext();

  return (
    <section className="relative">
      <button
        className="dark:text-white text-3xl absolute top-5 sm:right-10 right-5 cursor-pointer"
        onClick={toggleDarkTheme}
      >
        {isDarkTheme ? <FaRegMoon /> : <FaRegSun />}
      </button>
    </section>
  );
};

export default ThemeToggle;
