import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ThemeId } from "@/core/types/stopwatch.types";

export interface UiState {
  activeTheme: ThemeId;
  isSessionModalOpen: boolean;
  isThemeModalOpen: boolean;
  toast: {
    message: string;
    id: number;
  } | null;
}

const initialState: UiState = {
  activeTheme: "default",
  isSessionModalOpen: false,
  isThemeModalOpen: false,
  toast: null,
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<ThemeId>) {
      state.activeTheme = action.payload;
    },
    openSessionModal(state) {
      state.isSessionModalOpen = true;
    },
    closeSessionModal(state) {
      state.isSessionModalOpen = false;
    },
    openThemeModal(state) {
      state.isThemeModalOpen = true;
    },
    closeThemeModal(state) {
      state.isThemeModalOpen = false;
    },
    closeAllModals(state) {
      state.isSessionModalOpen = false;
      state.isThemeModalOpen = false;
    },
    showToast(state, action: PayloadAction<{ message: string; id: number }>) {
      state.toast = action.payload;
    },
    hideToast(state, action: PayloadAction<number>) {
      if (state.toast?.id === action.payload) {
        state.toast = null;
      }
    },
  },
});

export const {
  setTheme,
  openSessionModal,
  closeSessionModal,
  openThemeModal,
  closeThemeModal,
  closeAllModals,
  showToast,
  hideToast,
} = uiSlice.actions;

export default uiSlice.reducer;
