import { configureStore } from "@reduxjs/toolkit";
import reducer from "./Slice";
import { userDataReducer } from "../slices/userSlice";
import { pagesDataReducer } from "../slices/pagesData";
import { homePageReducer } from "../slices/homepageSlice";
export const Store = configureStore({
  reducer: {
    users: reducer,
    userData: userDataReducer,
    pagesData: pagesDataReducer,
    homepageData: homePageReducer,
  },
});
