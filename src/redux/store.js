import { configureStore } from "@reduxjs/toolkit";
import articleReducer from "./articleSlice";

const store = configureStore({
    reducer: {
        articleReducer: articleReducer
    }
});

export default store;