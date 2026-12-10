

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Fetch articles from API
export const getArticles = createAsyncThunk(
    "articles/getArticles",
    async () => {
        const response = await axios.get(
            "https://api.sampleapis.com/futurama/episodes"
        );

        return response.data;
    }
);

const articleSlice = createSlice({
    name: "articles",

    initialState: {
        articles: [],
        loading: false,
        error: ""
    },

    reducers: {

        // Add new article
        addArticle: (state, action) => {
            state.articles.push({
                ...action.payload,
                id: Date.now()
            });
        }
        

    },

    extraReducers: (builder) => {

        builder
            .addCase(getArticles.pending, (state) => {
                state.loading = true;
                state.error = "";
            })

            .addCase(getArticles.fulfilled, (state, action) => {
                state.loading = false;
                state.articles = action.payload;
            })

            .addCase(getArticles.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });

    }
});

export const { addArticle } = articleSlice.actions;

export default articleSlice.reducer;
