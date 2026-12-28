import { Stack, Typography, SvgIcon } from '@mui/material'
export function Brand() {
  return (
    <Stack direction="row" alignItems="center" gap={1.2}>
      <SvgIcon fontSize="large" color="primary" viewBox="0 0 36 36">
        <path fill="currentColor" d="M4 3h25l-5 7H4zM4 14h13v7H4zM4 25h20l5 7H4zM21 12l12 6-12 6z" />
      </SvgIcon>
      <Typography variant="h6" noWrap letterSpacing="-.6px">
        Episode Chooser
      </Typography>
    </Stack>
  )
}
