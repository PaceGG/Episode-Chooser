import { createAsyncThunk } from "@reduxjs/toolkit";
import { APP_VERSION } from "@/core/constants/stopwatch.constants";
import { stopwatchStorage } from "@/core/storage/stopwatch.storage";
import { buildStopwatchExport } from "@/core/utils/export.utils";
import { hydrateStopwatch } from "../slices/stopwatch.slice";
import { hideToast, setTheme, showToast } from "../slices/ui.slice";
import type { RootState } from "..";

export const triggerToast = createAsyncThunk<void, string>(
  "ui/triggerToast",
  async (message, { dispatch }) => {
    const id = Date.now();
    dispatch(showToast({ message, id }));
    await new Promise((resolve) => setTimeout(resolve, 1800));
    dispatch(hideToast(id));
  },
);

export const showAppVersion = () => triggerToast(`Версия ${APP_VERSION}`);

export const hydrateFromStorage = createAsyncThunk(
  "stopwatch/hydrateFromStorage",
  async (_, { dispatch }) => {
    const savedState = stopwatchStorage.loadState();
    const savedTheme = stopwatchStorage.loadTheme();
    dispatch(hydrateStopwatch(savedState));
    dispatch(setTheme(savedTheme));
  },
);

export const copyExportJsonToClipboard = createAsyncThunk<
  void,
  void,
  { state: RootState }
>("stopwatch/copyExportJson", async (_, { getState, dispatch }) => {
  const { stopwatch } = getState();
  const payload = buildStopwatchExport(stopwatch, Date.now());
  const json = JSON.stringify(payload, null, 2);

  let copied = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(json);
      copied = true;
    }
  } catch {
    // Fallback ниже
  }

  if (!copied) {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = json;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      copied = true;
    } catch {
      copied = false;
    }
  }

  dispatch(triggerToast(copied ? "JSON скопирован" : "Не удалось скопировать"));
});
