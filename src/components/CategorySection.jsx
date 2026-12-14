
import {
  useState,
  useContext,
  useEffect,
  useId,
} from "react";

import { motion } from "framer-motion";
import { NewsContext } from "../context/NewsContext";

import "./CategorySection.scss";

import hero from "../assets/logo.png";
import archive from "../assets/archive.png";

function getArticleImageUrl(article) {
  const metadata =
    article?.media?.[0]?.["media-metadata"];

  if (Array.isArray(metadata) && metadata.length > 0) {
    return metadata[metadata.length - 1]?.url;
  }

  if (Array.isArray(article?.multimedia)) {
    return article.multimedia[0]?.url;
  }

  return null;
}

function ArticleCard({ article, saveArticle }) {
  const [saved, setSaved] = useState(false);
  const [imageError, setImageError] = useState(false);

  const imageUrl = getArticleImageUrl(article);

  function handleSave() {
    if (saved) return;

    saveArticle(article);
    setSaved(true);
  }

  return (
    <div className="swipe-container">

      <div className="save-bg">
        <img src={archive} alt="" />
        <span>Save</span>
      </div>

      <motion.article
        className="article-card"
        drag="x"
        dragConstraints={{ left: -120, right: 0 }}
        dragSnapToOrigin
        onDragEnd={(event, info) => {
          if (info.offset.x < -100) {
            handleSave();
          }
        }}
      >

        <div className="image-placeholder">
          <img
            src={imageUrl && !imageError ? imageUrl : hero}
            alt={article.title || "Newsify"}
            loading="lazy"
            draggable={false}
            onError={() => setImageError(true)}
          />
        </div>

        <div className="article-content">

          <h3>
            {article.title || "Untitled article"}
          </h3>

          <p>
            {article.abstract || "No description available."}
          </p>

          <div className="article-actions">

            {article.url && (
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="read-more"
                onPointerDown={(event) =>
                  event.stopPropagation()
                }
              >
                Read more →
              </a>
            )}

            <button
              type="button"
              className={`save-button ${saved ? "saved" : ""}`}
              onClick={handleSave}
              onPointerDown={(event) =>
                event.stopPropagation()
              }
              disabled={saved}
            >
              <img src={archive} alt="" />
              {saved ? "Saved ✓" : "Save"}
            </button>

          </div>

        </div>

      </motion.article>

    </div>
  );
}

export default function CategorySection({
  title = "",
  articles = [],
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen);

  const sectionId = useId();

  const { saveArticle } = useContext(NewsContext);

  const safeArticles = Array.isArray(articles)
    ? articles.filter(Boolean)
    : [];

  useEffect(() => {
    if (defaultOpen) {
      setOpen(true);
    }
  }, [defaultOpen]);

  return (
    <section className="category">

      <button
        type="button"
        className="category-header"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
        aria-controls={sectionId}
      >

        <span className="category-left">

          <img
            className="logoimg"
            src={hero}
            alt=""
          />

          <span>
            {String(title).toUpperCase()}
          </span>

          <span className="article-count">
            {safeArticles.length}
          </span>

        </span>

        <span className={`arrow ${open ? "open" : ""}`}>
          ›
        </span>

      </button>

      <div id={sectionId} hidden={!open}>

        {open && (
          <div className="article-list">

            {safeArticles.length > 0 ? (
              safeArticles.map((article, index) => (
                <ArticleCard
                  key={article.url || index}
                  article={article}
                  saveArticle={saveArticle}
                />
              ))
            ) : (
              <p className="empty">
                No articles found yet.
              </p>
            )}

          </div>
        )}

      </div>

    </section>
  );
}
