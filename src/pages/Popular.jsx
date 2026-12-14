import { useEffect, useState } from "react";
import { fetchMostPopular } from "../services/nytApi";
import "./Popular.scss";

import hero from "../assets/logo.png";

function getArticleImage(article) {
  if (article.media?.length > 0) {
    const media = article.media[0];
    const metadata = media["media-metadata"];

    if (metadata?.length > 0) {
      return metadata[metadata.length - 1]?.url;
    }
  }

  return null;
}

export default function Popular() {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  useEffect(() => {
    let isMounted = true;

    async function loadPopular() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetchMostPopular(7);

        if (isMounted) {
          setArticles(res);
          setFilteredArticles(res);
        }
      } catch (err) {
        if (isMounted) {
          setError("Could not load popular articles.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadPopular();

    return () => {
      isMounted = false;
    };
  }, []);

  
  useEffect(() => {
    if (!search) {
      setFilteredArticles(articles);
      return;
    }

    const filtered = articles.filter((article) =>
      article.title.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredArticles(filtered);
  }, [search, articles]);

  return (
    <div className="popular">

      
      <div className="popular-header">
        <img src={hero} alt="logo" />
        <h1>Newsify</h1>
      </div>

      

      {loading && <p className="loading">Loading popular articles…</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="popular-list">
          {filteredArticles.map((article, idx) => {
            const imageUrl = getArticleImage(article);

            return (
              <div
                key={idx}
                className="popular-card"
                onClick={() => window.open(article.url)}
              >
                <div className="popular-image">
                  {imageUrl && (
                    <img src={imageUrl} alt={article.title} />
                  )}
                </div>

                <div className="popular-content">
                  <h3>{article.title}</h3>
                  <p>{article.abstract}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}