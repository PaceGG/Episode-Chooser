import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { storageSyncMiddleware } from "./middleware/storageSync.middleware";
import stopwatchReducer from "./slices/stopwatch.slice";
import uiReducer from "./slices/ui.slice";

export const store = configureStore({
  reducer: {
    stopwatch: stopwatchReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(storageSyncMiddleware.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
