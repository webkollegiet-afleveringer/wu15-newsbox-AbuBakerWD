
import { useContext } from "react";
import { Link } from "react-router-dom";

import { NewsContext } from "../context/NewsContext";
import { ThemeContext } from "../context/ThemeContext";

import "./Settings.css";

import hero from "../assets/logo.png";

export default function Settings() {
  const { categories, setCategories } = useContext(NewsContext);
  const { dark, setDark } = useContext(ThemeContext);

  const toggleCategory = (cat) => {
    setCategories({
      ...categories,
      [cat]: !categories[cat],
    });
  };

  const enableCategory = (cat) => {
    if (!categories[cat]) {
      setCategories({
        ...categories,
        [cat]: true,
      });
    }
  };

  return (
    <div className="settings">

      <div className="settings-header">
        <Link to="/">
          <img src={hero} alt="Newsify Home" />
        </Link>

        <Link to="/">
          <h1>Newsify</h1>
        </Link>
      </div>

      <h2 className="settings-title">Settings</h2>

      <p className="settings-subtitle">Categories</p>

      <div className="settings-list">

        {Object.keys(categories).map((cat) => (
          <div key={cat} className="settings-row">

            <Link
              to={`/?category=${encodeURIComponent(cat)}`}
              className="settings-left category-link"
              onClick={() => enableCategory(cat)}
            >
              <img src={hero} alt="" />

              <span>{cat.toUpperCase()}</span>

              <span className="category-arrow">›</span>
            </Link>

            <label className="switch">
              <input
                type="checkbox"
                checked={categories[cat]}
                onChange={() => toggleCategory(cat)}
                aria-label={`Enable ${cat} news`}
              />

              <span className="slider"></span>
            </label>

          </div>
        ))}

      </div>

      <button
        type="button"
        className="dark-btn"
        onClick={() => setDark(!dark)}
      >
        {dark ? "Switch to light mode" : "Switch to dark mode"}
      </button>

      <Link to="/" className="back-home">
        ← Back to Home
      </Link>

      <p className="version">
        Version 4.8.15.16.23.42
      </p>

    </div>
  );
}
