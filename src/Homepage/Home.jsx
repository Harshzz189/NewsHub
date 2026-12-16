import { Formik, Form, Field, ErrorMessage } from "formik";
import { useEffect, useReducer, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as yup from "yup";
import { apiThunk, homePageLink, searchPageLink } from "../Server/Apihandling";
import {
  rankingCategories,
  removeSearch,
  removeSuggestion,
  resetResponse,
  setSearch,
  updateCategory,
} from "../Redux/Slice";
import { Outlet, useNavigate } from "react-router";
import "./homepage.css";
import { ApiData } from "./ApiData";
export function Homepage() {
  const initialValues = {
    input: "",
  };
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const validationSchema = yup.object({
    input: yup.string().required("Entry a Valid Entry"),
  });
  function onSubmit(values) {
    dispatch(searchPageLink({ query: values.input }));
    navigate("/home/search");
  }
  const category = useSelector((state) => state.userData.Data.preferences);
  const [currentSubCategory, setCurrentSubCategory] = useState(null);
  const homepage = useSelector((state) => state.homepageData);
  console.log(homepage.data);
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

  return (
    <div className="Main-Container-homepage">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        <Form className="homepage-form">
          <div className="searchbar-container">
            <div className="search-box-container">
              <Field
                className="search-bar"
                name="input"
                placeholder="Search News..."
              />

              <button className="submit-button-hp" type="submit" style={{}}>
                Search
              </button>
            </div>

            <ErrorMessage
              className="error-field"
              name="input"
              component="div"
            />
          </div>
        </Form>
      </Formik>
      <div className="display-container">
        <nav className="home-nav-bar">
          <h3 className="nav-headings">Categories</h3>
          {category.map((item, index) => {
            return (
              <button
                className="nav-button"
                key={index}
                type="button"
                onClick={() => {
                  handleClick(item, 0);
                  setCurrentSubCategory(item.subCategories);
                  navigate("/home");
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#111827";
                  e.target.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "#edf3ff";
                  e.target.style.color = "black";
                }}
              >
                {item.category.type}
              </button>
            );
          })}
        </nav>

        <div className="display-block">
          <div className="inner-cat-display-div">
            {homepage?.data?.map((item, index) => {
              return <ApiData key={index} item={item} index={index} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/*  
  const [counter, setCounter] = useState(0);
  const currentuser = useSelector((state) =>
    state.users.user.find((user) => user.id === state.users.currentUser.id),
  );
  const currentUserCache = useSelector((state) => state.users.currentUser);
  const isSearch = useSelector(
    (state) => state.users.currentUser.homePageConfigs.searchActive,
  );
  const isSuggestion = useSelector(
    (state) => state.users.currentUser.homePageConfigs.suggestionActive,
  );
  const dipatcher = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const language = useSelector((state) => state.users.currentUser.language);
  const category = currentuser.preferences.find(
    (object) =>
      object.category.type ===
      currentUserCache.homePageConfigs.categorySelected,
  );
  let apiResponse = currentUserCache.homePageConfigs.response;
  useEffect(() => {
    if (!currentUserCache.homePageConfigs.categorySelected) return;

    const category = currentuser.preferences.find(
      (obj) =>
        obj.category.type === currentUserCache.homePageConfigs.categorySelected,
    );

    if (!category) return;

    category.subCategories.forEach((sub, index) => {
      setTimeout(() => {
        dipatcher(
          apiThunk({
            language: currentuser.language,
            country: currentuser.country,
            title: sub.title,
            query: sub.query,
            page: 1,
            isSearch: false,
            isSuggestion: false,
          }),
        );
      }, index * 300);
    });
  }, [currentUserCache.homePageConfigs.categorySelected]);

  function handleNavClick(pref) {
    if (currentUserCache.homePageConfigs.categorySelected === pref) {
      return;
    }
    setCounter(0);
    dipatcher(resetResponse());
    dipatcher(updateCategory({ category: pref }));
    setCounter((prev) => prev + 1);
    dipatcher(rankingCategories({ category: pref, subCategory: "" }));
  }
  function onSubmit(values, { resetForm }) {
    navigate("search");
    dipatcher(setSearch());
    dipatcher(removeSuggestion());
    dipatcher(resetResponse());
    dipatcher(
      apiThunk({
        language: currentuser.language,
        country: currentuser.country,
        title: values.input,
        query: values.input,
        page: 1,
        isSearch: true,
        isSuggestion: false,
      }),
    );
    resetForm();
  }*/
