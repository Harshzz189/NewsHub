import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
export const apiThunk = createAsyncThunk(
  "apifetch",
  async (
    { language, country, title, query, page, isSearch, isSuggestion },
    thunkApi,
  ) => {
    /*    try {
      // const response=await axios.get(`https://gnews.io/api/v4/search?q=${subCategories}&lang=hn&country=in&page=${Number(page)}&apikey=`);
     const response = await axios.get(
        `https://gnews.io/api/v4/search?q=${query}&lang=${language}&country=in&page=${Number(page)}&apikey=dbbe558eedca6d39b1fcdb2d1517420b`,
      );
      //const response=await axios.get(`https://gnews.io/api/v4/search?q=${query}&lang=${language}&country=in&page=${Number(page)}&apikey=23d3c8d59f9cb5152fc39d813126deef`);
      console.log(response.data, title);
      return {
        category: title,
        data: response.data,
        isSearch: isSearch,
        isSuggestion: isSuggestion,
      };
    } catch (error) {
      return thunkApi.rejectWithValue(error.message);
    } */
  },
);
export const homePageLink = createAsyncThunk(
  "homePageFetch",
  async ({ subCategory, category, index, query }, thunkApi) => {
    try {
      const response = await axios.get(
        `https://content.guardianapis.com/search?q=${query}&page=1&show-fields=thumbnail,trailText,lastModified&api-key=8c3243d5-1317-4978-b8d2-5e47650fb3c4`,
      );
      return {
        data: response.data.response.results,
        category,
        title: subCategory,
        index: index + 1,
      };
    } catch (error) {
      return thunkApi.rejectWithValue({
        error: error.message,
        category,
        title: subCategory,
        index: index + 1,
      });
    }
  },
);
export const searchPageLink = createAsyncThunk(
  "searchpageFetch",
  async ({ query }, thunkApi) => {
    console.log(query);
    try {
      const response = await axios.get(
        `https://content.guardianapis.com/search?q=${query}&page=1&show-fields=thumbnail,trailText,lastModified&api-key=8c3243d5-1317-4978-b8d2-5e47650fb3c4`,
      );
      return {
        data: response.data.response.results,
      };
    } catch (error) {
      return thunkApi.rejectWithValue({
        error: error.message,
      });
    }
  },
);
export const apiDataLink = createAsyncThunk(
  "homePageFetch/ranking",
  async ({ subCategory, query, page }, thunkApi) => {
    try {
      const response = await axios.get(
        `https://content.guardianapis.com/search?q=${query}&page=${Number(page) + 1}&show-fields=thumbnail,trailText,lastModified&api-key=8c3243d5-1317-4978-b8d2-5e47650fb3c4`,
      );
      return {
        data: response.data.response.results,
        subCategory,
        page: Number(page) + 1,
      };
    } catch (error) {
      return thunkApi.rejectWithValue({
        error: error.message,
        subCategory,
        page,
      });
    }
  },
);
