import { createSlice } from "@reduxjs/toolkit";


interface ThemeState {
    dark: boolean;
}


const savedTheme = localStorage.getItem("theme");


const initialState: ThemeState = {
    dark: savedTheme === "true"
};


const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {

        toggleTheme: (state) => {
            state.dark = !state.dark;
            localStorage.setItem(
                "theme",
                String(state.dark)
            );
        }
    }
});


export const {toggleTheme} = themeSlice.actions;


export default themeSlice.reducer;