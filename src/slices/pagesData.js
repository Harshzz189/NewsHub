import { createSlice } from "@reduxjs/toolkit";
import { searchPageLink } from "../Server/Apihandling";
const initialState = JSON.parse(localStorage.getItem("pagesData")) || {
  preferencePage: [],
  searchPage: [],
};

const pagesDataSlice = createSlice({
  name: "pagesData",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(searchPageLink.fulfilled, (state, action) => {
      console.log(action.payload);
      state.searchPage = {
        data: action.payload.data,
        error: null,
        loading: null,
      };
    });
  },
});

export const pagesDataReducer = pagesDataSlice.reducer;
export const {} = pagesDataSlice.actions;
