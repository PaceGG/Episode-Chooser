import useLapLabel from "./hooks/useLapLabel";
import { LapLabelText } from "./styled";

export function LapLabel() {
  const label = useLapLabel();

  return <LapLabelText $visible={Boolean(label)}>{label}</LapLabelText>;
}
