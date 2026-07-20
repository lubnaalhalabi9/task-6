import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import type { PaginationState } from "../interfaces";

const initialState: PaginationState = {
  currentPage: 1,
};

const paginationSlice = createSlice({
  name: "pagination",
  initialState,
  reducers: {
    nextPage(state, action: PayloadAction<number>) {
      const totalPages = action.payload;

      if (state.currentPage < totalPages) {
        state.currentPage++;
      }
    },

    previousPage(state) {
      if (state.currentPage > 1) {
        state.currentPage--;
      }
    },

    goToPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },

    resetPage(state) {
      state.currentPage = 1;
    },
  },
});

export const {nextPage, previousPage, goToPage, resetPage} = paginationSlice.actions;

export default paginationSlice.reducer;

export const getCurrentPage = (state: RootState) =>
  state.pagination.currentPage;

// Pagination Numbers
export const getPageNumbers = (
  currentPage: number,
  totalPages: number
) => {
  const pages: (number | string)[] = [];
  const maxVisible = 6;

  if (totalPages <= maxVisible) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }

    return pages;
  }

  // First pages
  if (currentPage <= 3) {
    pages.push(1, 2, 3, 4, "...", totalPages);
    return pages;
  }

  // Last pages
  if (currentPage >= totalPages - 2) {
    pages.push(
      1,
      "...",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages
    );

    return pages;
  }

  // Middle
  pages.push(
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages
  );

  return pages;
};