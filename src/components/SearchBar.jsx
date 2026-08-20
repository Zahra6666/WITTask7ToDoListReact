import { useState } from "react";

function SearchBar({ searchTerm, onSearch, darkMode }) {
  const [inputValue, setInputValue] = useState(searchTerm);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(inputValue);
  }

  function handleChange(event) {
    const value = event.target.value;

    setInputValue(value);
    onSearch(value);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex flex-col gap-3 sm:flex-row"
    >
      <div className="relative flex-1">
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder="Search your tasks..."
          className={`w-full rounded-2xl border-2 px-5 py-3.5 pr-12 outline-none transition focus:ring-4 ${
            darkMode
              ? "border-[#893A49] bg-[#1A0B0D] text-[#E4CDDD] placeholder:text-[#CA99AB]/60 focus:border-[#CA99AB] focus:ring-[#893A49]/30"
              : "border-[#CA99AB] bg-[#E4CDDD]/40 text-[#4C1208] placeholder:text-[#893A49]/60 focus:border-[#7B1D26] focus:ring-[#CA99AB]/30"
          }`}
        />

        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xl">
          🔎
        </span>
      </div>

      <button
        type="submit"
        className="rounded-2xl bg-[#7B1D26] px-7 py-3.5 font-bold text-white transition hover:bg-[#4C1208] active:scale-95"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
