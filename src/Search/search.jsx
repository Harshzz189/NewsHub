import { useDispatch, useSelector } from "react-redux";
import "./searchpage.css";

export function SearchPage() {
  const pageData = useSelector((state) => state.pagesData.searchPage);
  const dispatch = useDispatch();
  console.log(pageData.data);
  if (pageData.loading) {
    return (
      <div
        style={{
          height: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        Loading...
      </div>
    );
  }

  if (pageData.error) {
    return (
      <div
        style={{
          height: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <h2>Couldn't fetch search results.</h2>

        <p>{error}</p>

        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  if (pageData.data?.length === 0) {
    return (
      <div
        style={{
          height: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <h2>No Articles Found</h2>

        <p>Try searching with a different keyword.</p>
      </div>
    );
  } else
    return (
      <div>
        <div className="search-page-header">
          <h2 className="search-result-title">Results for search</h2>

          <p className="search-result-count">
            {pageData.data?.length} Articles Found
          </p>
        </div>

        <div className="search-display-block">
          {pageData.data?.map((article) => {
            return (
              <div className="search-article-container" key={article.id}>
                <img
                  className="search-card-image"
                  src={
                    article.fields?.thumbnail ||
                    "https://via.placeholder.com/350x240?text=No+Image"
                  }
                  alt={article.webTitle}
                />

                <div className="search-card-content">
                  <h2 className="search-card-title">{article.webTitle}</h2>

                  <p className="search-card-description">
                    {article.fields?.trailText || "Description unavailable."}
                  </p>

                  <div className="search-card-footer">
                    <span
                      className="search-card-source"
                      style={{
                        color: "#666",
                        fontWeight: "bold",
                      }}
                    >
                      The Guardian
                    </span>

                    <a
                      className="search-card-link"
                      href={article.webUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Read More →
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
}
