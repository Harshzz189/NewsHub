import { useDispatch, useSelector } from "react-redux";
import { homePageLink } from "./Server/Apihandling";
import { useEffect, useState } from "react";

export function Testing() {
  const category = useSelector((state) => state.userData.Data.preferences);
  const [currentSubCategory, setCurrentSubCategory] = useState(null);
  const homepage = useSelector((state) => state.homepageData);
  const dispatch = useDispatch();
  useEffect(() => {
    if (Number(homepage.index) < currentSubCategory?.length) {
      dispatch(
        homePageLink({
          category: homepage.currentCategory,
          subCategory: currentSubCategory[homepage.index].title,
          index: Number(homepage.index),
          query: currentSubCategory[homepage.index]?.query,
        }),
      );
    }
  }, [homepage.index]);

  function handleClick(item, index) {
    dispatch(
      homePageLink({
        category: item?.category?.type,
        subCategory: item.subCategories[index].title,
        index,
        query: item?.subCategories[index]?.query,
      }),
    );
  }
  function handleBookMark(article, category) {
    dispatch(addToBookMarks({ article: article, category: category }));
    //dispatch(rankingCategories({ category: "", subCategory: category }));
  }

  return (
    <div className="homepage-container">
      <header className="homepage-header">
        <div className="homepage-header-content">
          <h1>Discover the World</h1>
          <p>Your daily source for the latest news and stories.</p>
        </div>
      </header>
      <section className="homepage-category-section">
        <div className="category-navigation">
          {category?.map((item, index) => {
            return (
              <button
                key={index}
                className="category-button"
                onClick={() => {
                  handleClick(item, 0);
                  setCurrentSubCategory(item.subCategories);
                }}
              >
                {item.category.type}
              </button>
            );
          })}
        </div>
      </section>
      <main className="inner-cat-display-div">
        {homepage?.data?.map((item, index) => {
          return (
            <section className="category-div" key={index}>
              <div className="upper-div-hp">
                <h2 className="cat-title">{item.title}</h2>

                <button className="view-more-button">View More</button>
              </div>

              <div className="hp-articles-div">
                {item?.data?.map((card, cardIndex) => {
                  return (
                    <article className="article-hp" key={card.id || cardIndex}>
                      {card.fields?.thumbnail && (
                        <img
                          className="article-image-hp"
                          src={card.fields.thumbnail}
                          alt={card.webTitle}
                        />
                      )}

                      <div className="article-data-hp">
                        <p className="article-category">{item.title}</p>

                        <h3 className="article-title-hp">{card.webTitle}</h3>

                        <p className="article-description-hp">
                          {card.fields?.trailText}
                        </p>

                        <div className="article-divider"></div>

                        <div className="article-footer">
                          <div className="article-origin-hp">
                            <p className="article-source">The Guardian</p>

                            <p className="article-date">
                              {card.webPublicationDate}
                            </p>
                          </div>

                          <button
                            className="bookmark-button"
                            onClick={handleBookMark}
                          >
                            ♡
                          </button>
                        </div>

                        <a
                          className="article-link-hp"
                          href={card.webUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Read Article →
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
      {!homepage?.data?.length && (
        <div className="no-article-div">
          <h2 className="informative-header-no-articles">
            No Articles Available
          </h2>

          <p className="no-article-info">
            Select a category to explore the latest news.
          </p>
        </div>
      )}
      <footer className="homepage-footer">
        <h3>NewsHub</h3>
        <p>Your world. Your news.</p>
      </footer>
    </div>
  );
}
