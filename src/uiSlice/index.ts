import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isMenuOpen : false,
    theme : 'light'
}

const uiSlice = createSlice ({
    name : "ui",
    initialState,
    reducers : {
        // switch menu status
        toggleMenu: (state) => {
        state.isMenuOpen = !state.isMenuOpen;
        },
        // close menu
        closeMenu: (state) => {
        state.isMenuOpen = false;
        },
        // switch theme
        toggleTheme: (state) => {
        state.theme = state.theme === 'light' ? 'dark' : 'light';
        },
    },
})

export default uiSlice.reducer;
export const { toggleMenu, closeMenu, toggleTheme } = uiSlice.actions;