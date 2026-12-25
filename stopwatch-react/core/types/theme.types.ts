import { RuleSet } from "styled-components";
import { ThemeId } from "./stopwatch.types";

export interface ThemeMetadata {
  id: ThemeId;
  name: string;
  desc: string;
  themeColor: string;
  fontStylesheet?: string;
  previewBg: string;
  previewAccent: string;
}

export interface AppTheme {
  meta: ThemeMetadata;
  colors: {
    bg: string;
    surface: string;
    surface2: string;
    accent: string;
    accentSoft: string;
    text: string;
    textDim: string;
    danger: string;
    border: string;
    bestLap: string;
    worstLap: string;
    emptyText: string;
  };
  typography: {
    fontFamily: string;
    monoFontFamily: string;
    labelLetterSpacing: string;
    labelPrefix: string;
    labelSuffix: string;
    totalPrefix: string;
    totalSuffix: string;
    toastPrefix: string;
    toastSuffix: string;
  };
  shape: {
    modalRadius: string;
    inputRadius: string;
    chipRadius: string;
    iconBtnRadius: string;
    roundBtnRadius: string;
  };
  mixins: {
    editor: RuleSet<object>;
    bodyBase: RuleSet<object>;
    bodyBefore: RuleSet<object>;
    bodyAfter: RuleSet<object>;
    iconButton: RuleSet<object>;
    lapLabel: RuleSet<object>;
    lapTime: RuleSet<object>;
    lapTimePaused: RuleSet<object>;
    totalTime: RuleSet<object>;
    sessionChip: RuleSet<object>;
    sessionChipProgress: RuleSet<object>;
    sessionChipOvertimeProgress: RuleSet<object>;
    sessionChipOverlay: RuleSet<object>;
    sessionChipValue: RuleSet<object>;
    adjButton: RuleSet<object>;
    adjInput: RuleSet<object>;
    lapsScrollbar: RuleSet<object>;
    lapRow: RuleSet<object>;
    lapRowBest: RuleSet<object>;
    lapRowWorst: RuleSet<object>;
    emptyLaps: RuleSet<object>;
    roundButton: RuleSet<object>;
    roundButtonPrimary: RuleSet<object>;
    roundButtonDanger: RuleSet<object>;
    toast: RuleSet<object>;
    modalBackdrop: RuleSet<object>;
    modalContainer: RuleSet<object>;
    modalInput: RuleSet<object>;
    modalCancelBtn: RuleSet<object>;
    modalSaveBtn: RuleSet<object>;
    themeOption: RuleSet<object>;
    themeOptionActive: RuleSet<object>;
    themeSwatch: RuleSet<object>;
  };
}
