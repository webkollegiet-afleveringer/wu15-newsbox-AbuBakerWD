import { createContext, useState, useEffect } from "react";

export const NewsContext = createContext();

export const NewsProvider = ({ children }) => {
  const [archive, setArchive] = useState(
    JSON.parse(localStorage.getItem("archive")) || []
  );

  const [categories, setCategories] = useState({
    health: true,
    sports: true,
    travel: true,
  });

  useEffect(() => {
    localStorage.setItem("archive", JSON.stringify(archive));
  }, [archive]);

  const saveArticle = (article) => {
    setArchive((prev) => [...prev, article]);
  };

  const deleteArticle = (url) => {
    setArchive((prev) => prev.filter((a) => a.url !== url));
  };

  return (
    <NewsContext.Provider
      value={{ archive, saveArticle, deleteArticle, categories, setCategories }}
    >
      {children}
    </NewsContext.Provider>
  );
};