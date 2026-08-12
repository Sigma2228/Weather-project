import React, { useContext, useState } from "react";
import './rendernews.css'
import { WeatherContext } from "../Context/WeatherContext";

const RenderNews = () => {
  const { news = [], getNews, city } = useContext(WeatherContext);
  const [page, setPage] = useState(1)

  const handleLoadMore = async () => {
  const nextPage = page + 1;

  await getNews(city, nextPage);

  setPage(nextPage);

};

  

  return (
    <section className="article">
      <div className="container">
      <h3 className="article-title">Latest news</h3>

      <ul className="article-list">
        {news.map((article, index) => (
          <li key={article.url ?? `${article.title}-${index}`}>
            {article.urlToImage && (
              <img className="article-img"
                src={article.urlToImage}
                alt={article.title ?? "News"}
              />
            )}

            <p className="article-text">{article.description || article.title}</p>
          </li>
        ))}
      </ul>
      <button onClick={handleLoadMore} className="load-more">load more</button>
      </div>
    </section>
  );
};

export default RenderNews;