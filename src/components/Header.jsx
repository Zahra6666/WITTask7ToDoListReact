function Header({ darkMode }) {
  return (
    <header className="text-center">
      <p
        className={`mb-2 text-sm font-semibold uppercase tracking-[0.3em] ${
          darkMode ? "text-[#CA99AB]" : "text-[#893A49]"
        }`}
      >
        Stay organized
      </p>

      <h1
        className={`text-4xl font-black tracking-tight sm:text-5xl ${
          darkMode ? "text-[#E4CDDD]" : "text-[#4C1208]"
        }`}
      >
        To-Do List
      </h1>

      <p
        className={`mx-auto mt-3 max-w-2xl text-base leading-7 ${
          darkMode ? "text-[#CA99AB]/80" : "text-[#7B1D26]/80"
        }`}
      >
        Keep track of your priorities, deadlines, and daily tasks in one
        beautiful little space.
      </p>
    </header>
  );
}

export default Header;
