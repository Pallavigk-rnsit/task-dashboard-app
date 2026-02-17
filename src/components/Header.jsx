function Header({ darkMode, onToggle }) {
  return (
    <header className="header">
      <h1>📋 Task Dashboard</h1>
      <button className="theme-btn" onClick={onToggle}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </header>
  );
}

export default Header;