import { configureStore } from "@reduxjs/toolkit";
import uiReducer from '../uiSlice'
import blogReducer from '../blogSlice'
import paginationReducer from '../paginationSlice'

export const store = configureStore ({
    reducer : {
        ui : uiReducer,
        blogs: blogReducer,
        pagination: paginationReducer,
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
