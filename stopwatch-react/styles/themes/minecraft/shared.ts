import { css } from "styled-components";
export const DEEPSLATE_PATTERN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 16 16' shape-rendering='crispEdges'%3E%3Crect width='16' height='16' fill='%23121316'/%3E%3Cpath d='M0 0h4v2H0zM6 1h5v2H6zM12 0h4v3h-4zM2 4h6v2H2zM10 5h5v2h-5zM0 8h5v2H0zM7 9h6v2H7zM1 12h6v2H1zM9 13h7v2H9z' fill='%23181a1f'/%3E%3Cpath d='M4 2h2v2H4zM11 3h2v2h-2zM1 6h2v2H1zM8 7h2v2H8zM5 10h2v2H5zM13 11h2v2h-2z' fill='%230e0f12'/%3E%3Crect x='3' y='5' width='1' height='1' fill='%234ee4e8' fill-opacity='0.22'/%3E%3Crect x='12' y='12' width='1' height='1' fill='%2352a535' fill-opacity='0.24'/%3E%3Crect x='9' y='2' width='1' height='1' fill='%23fcee4b' fill-opacity='0.18'/%3E%3C/svg%3E")`;
export const bevelOut = css`
  inset 3px 3px 0 rgba(255, 255, 255, 0.24),
  inset -3px -3px 0 rgba(0, 0, 0, 0.55),
  0 0 0 2px #090a0c
`;
export const bevelIn = css`
  inset 3px 3px 0 rgba(0, 0, 0, 0.65),
  inset -2px -2px 0 rgba(255, 255, 255, 0.14),
  0 0 0 2px #090a0c
`;
