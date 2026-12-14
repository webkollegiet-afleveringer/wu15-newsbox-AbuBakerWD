import { useContext, useState } from "react";
import { motion } from "framer-motion";
import { NewsContext } from "../context/NewsContext";
import "./Home.scss";
import "./Archive.scss";
import hero from "../assets/logo.png";

function getArchiveImageUrl(article) {
  if (article.urlToImage) return article.urlToImage;
  if (article.multimedia?.length > 0) return article.multimedia[0]?.url;

  const media = article.media?.[0];
  const metadata = media?.["media-metadata"];
  if (metadata?.length > 0) {
    return metadata[metadata.length - 1]?.url || metadata[0]?.url;
  }

  return null;
}

export default function Archive() {
  const { archive, deleteArticle } = useContext(NewsContext);
  const [search, setSearch] = useState("");

  const filtered = archive.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home">

      
      <div className="home-header">
        <img src={hero} alt="logo" />
        <h1>Newsify</h1>
      </div>

      
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search archive"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      
      <div className="article-list">
        {filtered.length > 0 ? (
          filtered.map((a) => (
            <div key={a.url} className="swipe-container">

              
              <div
                className="delete-bg"
                onClick={() => deleteArticle(a.url)}
              >
                🗑
              </div>

              
              <motion.div
                className="article-card"
                drag="x"
                dragConstraints={{ left: -120, right: 0 }}
                onDragEnd={(e, info) => {
                  if (info.offset.x < -100) {
                    deleteArticle(a.url); // auto delete
                  }
                }}
                onClick={() => window.open(a.url)}
              >
                <div className="image-placeholder">
                  {getArchiveImageUrl(a) && (
                    <img src={getArchiveImageUrl(a)} alt={a.title} />
                  )}
                </div>

                <div className="article-content">
                  <h3>{a.title}</h3>
                  <p>{a.abstract}</p>
                </div>
              </motion.div>

            </div>
          ))
        ) : (
          <p className="empty">No saved articles yet.</p>
        )}
      </div>
    </div>
  );
}