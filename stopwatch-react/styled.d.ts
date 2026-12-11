import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    typography: {
      fontFamily: string;
      bodyBase: string;
      bodyBefore: string;
      bodyAfter: string;
      toastPrefix: string;
      toastSuffix: string;

      labelLetterSpacing: string;
      labelPrefix: string;
      labelSuffix: string;

      totalPrefix: string;
      totalSuffix: string;
    };

    mixins: {
      bodyBase: string;
      bodyBefore: string;
      bodyAfter: string;
      toast: string;
      iconButton: string;

      sessionChip: string;
      sessionChipValue: string;
      sessionChipProgress: string;
      sessionChipOvertimeProgress: string;
      sessionChipOverlay: string;

      adjButton: string;
      adjInput: string;

      lapLabel: string;
      lapTime: string;
      lapTimePaused: string;

      totalTime: string;

      lapsScrollbar: string;
      lapRow: string;
      lapRowBest: string;
      lapRowWorst: string;
      emptyLaps: string;

      roundButton: string;
      roundButtonPrimary: string;
      roundButtonDanger: string;

      modalBackdrop: string;
      modalContainer: string;
      modalCancelBtn: string;
      modalSaveBtn: string;

      modalInput: string;

      themeOption: string;
      themeOptionActive: string;
      themeSwatch: string;
    };

    shape: {
      iconBtnRadius: string;
      roundBtnRadius: string;
      inputRadius: string;
      chipRadius: string;
      modalRadius: string;
    };

    colors: {
      accentSoft: string;
      text: string;
      textDim: string;
    };
  }
}
