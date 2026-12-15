import { createSlice } from "@reduxjs/toolkit";
import { homePageLink } from "../Server/Apihandling";
const initialState = JSON.parse(localStorage.getItem("homepageData")) || {
  data: [],
  index: "",
  currentCategory: "",
  error: "",
  loading: "",
};

const homePageSlice = createSlice({
  name: "homepageData",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    (builder.addCase(homePageLink.fulfilled, (state, action) => {
      if (action.payload.index === 1) {
        ((state.data = []), (state.currentCategory = ""));
      }
      state.data.push({
        data: action.payload.data,
        title: action.payload.title,
        error: null,
      });
      state.currentCategory = action.payload.category;
      state.index = action.payload.index;
    }),
      builder.addCase(homePageLink.rejected, (state, action) => {
        if (action.payload.index === 1) {
          ((state.data = []), (state.currentCategory = ""));
        }
        state.data.push({
          data: null,
          title: action.payload.title,
          error: action.payload.error,
        });
        state.currentCategory = action.payload.category;
        state.index = action.payload.index;
      }));
  },
});

export const homePageReducer = homePageSlice.reducer;
export const {} = homePageSlice.actions;
