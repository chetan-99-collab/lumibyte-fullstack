const ThemeToggle = ({ theme, setTheme }) => {
  return (
    <button
      className="p-2 text-xl"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
};

export default ThemeToggle;
