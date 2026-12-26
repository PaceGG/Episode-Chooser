"use client";

import useTopBarButtons from "./hooks/useTopBarButtons";
import { HeaderBar } from "./styled";

export function TopBar() {
  const items = useTopBarButtons();

  return <HeaderBar>{items}</HeaderBar>;
}
