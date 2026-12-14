
import { useContext, useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";

import { fetchTopStories } from "../services/nytApi";
import { NewsContext } from "../context/NewsContext";

import CategorySection from "../components/CategorySection";

import hero from "../assets/logo.png";

import "./Home.scss";

export default function Home() {
  const { categories } = useContext(NewsContext);

  const [searchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category");

  const [data, setData] = useState({});
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadStories() {
      setLoading(true);
      setError(null);

      const results = {};

      try {
        const categoryEntries = Object.entries(categories).filter(
          ([, enabled]) => enabled
        );

        for (const [cat] of categoryEntries) {
          const res = await fetchTopStories(cat);
          results[cat] = res;
        }

        if (isMounted) {
          setData(results);
        }
      } catch (err) {
        console.error(err);

        if (isMounted) {
          setError("Could not load news.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadStories();

    return () => {
      isMounted = false;
    };
  }, [categories]);

  const searchTerm = search.trim().toLowerCase();

  const visibleCategories = Object.keys(categories).filter(
    (cat) =>
      categories[cat] &&
      (!selectedCategory || cat === selectedCategory)
  );

  return (
    <div className="home">

      <div className="home-header">
        <img src={hero} alt="Newsify logo" />
        <h1>Newsify</h1>
      </div>

      <div className="search-bar">
        <input
          type="search"
          placeholder="Search news"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search news"
        />
      </div>

      {selectedCategory && (
        <div className="selected-category">

          <h2>
            {selectedCategory.toUpperCase()} NEWS
          </h2>

          <Link to="/" className="all-news-link">
            ← View all news
          </Link>

        </div>
      )}

      {loading && <p>Loading news...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && visibleCategories.length === 0 && (
        <p>No enabled categories found.</p>
      )}

      {!loading &&
        !error &&
        visibleCategories.map((cat) => {
          const articles = (data[cat] || []).filter(
            (article) =>
              (article.title || "")
                .toLowerCase()
                .includes(searchTerm) ||
              (article.abstract || "")
                .toLowerCase()
                .includes(searchTerm)
          );

          return (
            <CategorySection
              key={cat}
              title={cat}
              articles={articles}
              defaultOpen={
                selectedCategory === cat ||
                searchTerm.length > 0
              }
            />
          );
        })}

    </div>
  );
}
