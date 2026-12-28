import { createTheme } from '@mui/material/styles'
export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#a3f5c8', contrastText: '#0b3023' },
    secondary: { main: '#b3a2ff' },
    info: { main: '#78c3ff' },
    warning: { main: '#ffcd83' },
    success: { main: '#8de8bd' },
    error: { main: '#ff9197' },
    background: { default: '#0d1015', paper: '#161a21' },
    divider: '#2b303a',
    text: { primary: '#f1f4f8', secondary: '#a0a9b9' },
  },
  typography: {
    fontFamily: '"Manrope Variable",system-ui,sans-serif',
    h4: { fontWeight: 800, letterSpacing: '-.04em' },
    h5: { fontWeight: 800, letterSpacing: '-.025em' },
    h6: { fontWeight: 750 },
    subtitle2: { fontWeight: 700 },
    button: { fontWeight: 750, textTransform: 'none' },
    overline: { fontWeight: 800, letterSpacing: 1.6, lineHeight: 1.6 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { fontVariantNumeric: 'tabular-nums' },
        a: { color: 'inherit', textDecoration: 'none' },
        '*:focus-visible': { outline: '2px solid #a3f5c8', outlineOffset: 2 },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 10, minHeight: 38 } },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiDialog: {
      defaultProps: { fullWidth: true, maxWidth: 'sm' },
      styleOverrides: { paper: { border: '1px solid #303641' } },
    },
    MuiDialogActions: { styleOverrides: { root: { padding: '12px 24px 22px' } } },
    MuiTextField: { defaultProps: { size: 'small', fullWidth: true } },
    MuiSelect: { defaultProps: { size: 'small' } },
    MuiTooltip: { defaultProps: { arrow: true } },
  },
})
