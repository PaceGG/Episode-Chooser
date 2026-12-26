import type { ComponentPropsWithoutRef, ComponentType } from "react";

export interface TopBarButton {
  id: string;
  label: string;
  Icon: ComponentType;
  Button: ComponentType<ComponentPropsWithoutRef<"button">>;
}
