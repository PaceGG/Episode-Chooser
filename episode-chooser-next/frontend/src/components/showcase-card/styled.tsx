import { styled } from '@mui/material'
import type { ArtworkProps } from './types'
export const Artwork = styled('div', {
  shouldForwardProp: (p) => p !== 'color' && p !== 'disabled',
})<ArtworkProps>(({ theme, color, disabled }) => ({
  aspectRatio: '2 / 3',
  width: '100%',
  position: 'relative',
  isolation: 'isolate',
  overflow: 'hidden',
  borderRadius: theme.shape.borderRadius,
  background: theme.palette.background.paper,
  filter: disabled ? 'grayscale(1)' : 'none',
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    borderBlock: '4px solid ' + color,
    pointerEvents: 'none',
  },
  '& img': {
    display: 'block',
    width: '100%',
    height: '100%',
    position: 'absolute',
    inset: 0,
    objectFit: 'cover',
  },
}))
export const Swatch = styled('button')(({ theme }) => ({
  width: theme.spacing(2.75),
  height: theme.spacing(2.75),
  border: 0,
  borderRadius: '50%',
  cursor: 'pointer',
  background: 'currentColor',
  '&[aria-pressed=true]': { outline: '2px solid ' + theme.palette.primary.main, outlineOffset: 2 },
}))
