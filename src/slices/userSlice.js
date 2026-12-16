import { createSlice } from "@reduxjs/toolkit";
import { apiCategories } from "../Data/categories";
import { apiDataLink } from "../Server/Apihandling";

const initialState = JSON.parse(localStorage.getItem("userData")) || {
  usersData: [],
  currentUser: "",
  isLogged: false,
  loginPageError: null,
  Data: {
    country: "",
    language: "",
    preferences: [],
    bookMarks: [],
    interests: [],
  },
};
const userReducers = {
  addUser: (state, action) => {
    console.log(action.payload);
    const isExisted = state.usersData.find(
      (item) => item.userName.toString() === action.payload.userName.toString(),
    );
    if (isExisted) {
      state.loginPageError = "Email is already registered try Login";
      return;
    } else {
      state.loginPageError = null;
      state.usersData.push({
        userName: action.payload.userName,
        password: action.payload.password,
        Data: {
          country: "",
          language: "",
          preferences: [],
          bookMarks: [],
          interests: [],
        },
      });
      state.isLogged = true;
    }
  },
  loginUser: (state, action) => {
    const isExisted = state.usersData.find(
      (item) => item.userName === action.payload.userName,
    );
    if (!isExisted) {
      state.loginPageError = "Email Not found Try Signup";
      return;
    } else {
      if (isExisted.password !== action.payload.password) {
        state.loginPageError = "Password was Incorrect Try Again";
        return;
      } else {
        state.loginPageError = null;
        state.currentUser = isExisted.userName;
        state.userName = isExisted.userName;
        state.password = isExisted.password;
        state.Data = isExisted.Data;
        state.isLogged = true;
      }
    }
  },
  logoutUser: (state) => {
    state.currentUser = "";
    state.userName = "";
    state.password = "";
    state.isLogged = false;
    state.Data = {
      country: "",
      language: "",
      preferences: [],
      bookMarks: [],
      interests: [],
    };
  },
};
const reducers = {
  updateUserData: (state, action) => {
    const user = state.usersData.find(
      (item) => item.userName === state.currentUser,
    );
    if (!user) return;
    user.Data.country = action.payload.country;
    user.Data.language = action.payload.language;
    action.payload.preferences?.forEach((preference) => {
      const existingPreference = user.Data.preferences.find(
        (item) => item.category.type === preference,
      );
      if (existingPreference) return;
      const existingInterest = user.Data.interests.find(
        (item) => item.category.type === preference,
      );
      if (existingInterest) {
        user.Data.preferences.push(existingInterest);
      } else {
        const category = apiCategories.find(
          (item) => item.category.type === preference,
        );
        if (!category) return;
        user.Data.preferences.push(category);
        user.Data.interests.push(category);
      }
    });
    state.Data = user.Data;
  },
};
const bookMarkReducers = {
  addToBookMark: (state, action) => {
    console.log(action.payload);
    const user1 = state.usersData.find(
      (user) => user.userName === state.currentUser,
    );

    if (!user1) return;

    const isExistedCategory = user1.Data.bookMarks.find(
      (ele) => ele.category === action.payload.category,
    );

    if (isExistedCategory) {
      const isExistedArticle = isExistedCategory.articles.find(
        (ele) => ele.id === action.payload.article.id,
      );

      if (isExistedArticle) return;

      isExistedCategory.articles.push(action.payload.article);
    } else {
      user1.Data.bookMarks.push({
        category: action.payload.category,
        articles: [action.payload.article],
      });
    }

    state.Data = user1.Data;
  },

  deleteBookMark: (state, action) => {
    const user1 = state.usersData.find(
      (user) => user.userName === state.currentUser,
    );

    if (!user1) return;

    const category = user1.Data.bookMarks.find(
      (ele) => ele.category === action.payload.category,
    );

    if (!category) return;

    category.articles = category.articles.filter(
      (article) => article.id !== action.payload.article.id,
    );

    if (category.articles.length === 0) {
      user1.Data.bookMarks = user1.Data.bookMarks.filter(
        (ele) => ele.category !== action.payload.category,
      );
    }

    state.Data = user1.Data;
  },
};
const scoringReducer = {
  actionScore: (state, action) => {
    const category = state.Data.preferences.find((item) =>
      item.subCategories.find(
        (subItem) => subItem.title === action.payload.subCategory,
      ),
    );
    const currentSubCategory = category?.subCategories.find(
      (item) => item.title === action.payload.subCategory,
    );
    if (currentSubCategory) {
      if (action.payload.type === "seeMore") {
        currentSubCategory.count += 3;
        category.category.count += 1;
      } else {
        currentSubCategory.count += 5;
        category.category.count += 2;
      }
    }
  },
};
const userSlice = createSlice({
  name: "userData",
  initialState,
  reducers: {
    ...reducers,
    ...bookMarkReducers,
    ...userReducers,
    ...scoringReducer,
  },
  extraReducers: (builder) => {
    builder.addCase(apiDataLink.fulfilled, (state, action) => {
      const category = state.Data.preferences.find((item) =>
        item.subCategories.find(
          (subItem) => subItem.title === action.payload.subCategory,
        ),
      );
      const currentSubCategory = category?.subCategories.find(
        (item) => item.title === action.payload.subCategory,
      );
      const interestCategory = state.Data.interests.find((item) =>
        item.subCategories.find(
          (subItem) => subItem.title === action.payload.subCategory,
        ),
      );
      const currentInterest = interestCategory?.subCategories.find(
        (item) => item.title === action.payload.subCategory,
      );
      if (currentSubCategory) {
        currentSubCategory.articles.page = action.payload.page;
      }
      if (currentInterest) {
        currentInterest.articles.page = action.payload.page;
      }
    });
  },
});

export const userDataReducer = userSlice.reducer;

export const {
  updateUserData,
  addToBookMark,
  deleteBookMark,
  addUser,
  loginUser,
  logoutUser,
  actionScore,
} = userSlice.actions;
