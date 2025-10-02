import { useState, type FormEventHandler } from "react";
import { FaSearch } from "react-icons/fa";
import useGlobalContext from "./globalContext";

const SearchForm = () => {
  const [search, setSearch] = useState("");

  const { setSearchTerm } = useGlobalContext();

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    if (!search) return;
    setSearchTerm(search);
  };

  return (
    <section className="flex flex-col justify-around items-center w-full h-[28vh]">
      <h1 className="text-4xl font-bold mt-10 max-md:text-3xl">
        Images Searcher
      </h1>
      <form onSubmit={handleSubmit} className="relative h-min w-min">
        <input
          type="text"
          className="w-xl focus:w-2xl h-10 rounded-full px-5 outline-none focus:outline-none duration-200 transition-all bg-gray-200 text-gray-800 text-xl max-md:text-lg placeholder:text-gray-400 dark:bg-gray-200 max-md:h-8 max-md:w-lg max-md:focus:w-xl max-sm:w-72 max-sm:focus:w-80"
          placeholder="Cat"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="absolute cursor-pointer right-4 top-2 text-2xl max-md:text-xl text-gray-700 hover:text-gray-900">
          <FaSearch />
        </button>
      </form>
    </section>
  );
};

export default SearchForm;
