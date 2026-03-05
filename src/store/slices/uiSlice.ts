import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  searchQuery: string;
  selectedCategoryId: number | null;
  selectedAuthorId: number | null;
  minRating: number | null;
  sortBy: string;
  currentPage: number;
  isMobileSidebarOpen: boolean;
}

const initialState: UiState = {
  searchQuery: "",
  selectedCategoryId: null,
  selectedAuthorId: null,
  minRating: null,
  sortBy: "latest",
  currentPage: 1,
  isMobileSidebarOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setCategory(state, action: PayloadAction<number | null>) {
      state.selectedCategoryId = action.payload;
      state.currentPage = 1;
    },
    setAuthor(state, action: PayloadAction<number | null>) {
      state.selectedAuthorId = action.payload;
      state.currentPage = 1;
    },
    setRating(state, action: PayloadAction<number | null>) {
      state.minRating = action.payload;
      state.currentPage = 1;
    },
    setSortBy(state, action: PayloadAction<string>) {
      state.sortBy = action.payload;
      state.currentPage = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    resetFilters(state) {
      state.searchQuery = "";
      state.selectedCategoryId = null;
      state.selectedAuthorId = null;
      state.minRating = null;
      state.sortBy = "latest";
      state.currentPage = 1;
    },
    toggleMobileSidebar(state) {
      state.isMobileSidebarOpen = !state.isMobileSidebarOpen;
    },
  },
});

export const {
  setSearch,
  setCategory,
  setAuthor,
  setRating,
  setSortBy,
  setPage,
  resetFilters,
  toggleMobileSidebar,
} = uiSlice.actions;

export default uiSlice.reducer;
