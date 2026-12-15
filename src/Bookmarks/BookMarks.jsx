import { useSelector, useDispatch } from "react-redux";
import "./bookmarks.css";
import { deleteBookMark } from "../slices/userSlice";

export function Bookmarks() {
  const bookMarks = useSelector((state) => state.userData.Data.bookMarks);
  const dispatch = useDispatch();

  if (bookMarks.length === 0) {
    return (
      <div className="bookmarks-conatiner-default">
        <h2 className="default-content">No Bookmarked Articles</h2>

        <p className="user-suggestion">
          Start building your personal reading collection. Bookmark articles
          from Home or Search, and they'll appear here instantly.
        </p>
      </div>
    );
  }

  function handleDelete(category, article) {
    dispatch(deleteBookMark({ category: category, article: article }));
  }

  return (
    <div className="BookMarks-container">
      <div className="bookmark-header">
        <h1 className="bookmark-title">
          <i className="fa-solid fa-bookmark"></i> Bookmarks
        </h1>

        <p className="bookmark-subtitle">
          Your personal collection of saved articles, organized by category for
          quick access.
        </p>
      </div>

      {bookMarks.map((ele) => {
        return (
          <div className="Bookmarked-article" key={ele.category}>
            <h2 className="category-title">{ele.category}</h2>

            <div className="Category-articles">
              {ele.articles.map((article) => {
                return (
                  <div className="Article" key={article.id}>
                    <img
                      className="article-image"
                      src={
                        article.fields?.thumbnail ||
                        "https://via.placeholder.com/350x180?text=No+Image"
                      }
                      alt={article.webTitle}
                    />

                    <div className="article-data-div">
                      <h3 className="article-title">{article.webTitle}</h3>

                      <p className="article-description">
                        {article.fields?.trailText
                          ? article.fields.trailText.slice(0, 100) + "..."
                          : "Description unavailable."}
                      </p>

                      <div className="article-bottom-div">
                        <button
                          className="remove-bookmark"
                          onClick={() => {
                            handleDelete(ele.category, article);
                          }}
                        >
                          🗑 Remove
                        </button>

                        <a
                          className="article-src"
                          href={article.webUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Read Article →
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
