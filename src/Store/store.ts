import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "../feathers/tasks/TaskSlice";
import themeReducer from "../feathers/Theme/ThemeSlice";


export const store = configureStore({

    reducer: {

        tasks: taskReducer,

        theme: themeReducer
    }
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;