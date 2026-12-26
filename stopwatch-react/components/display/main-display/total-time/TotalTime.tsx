import useTotalTime from "./hooks/useTotalTime";
import { TotalTimeText } from "./styled";

export function TotalTime() {
  const total = useTotalTime();

  return <TotalTimeText $visible={Boolean(total)}>{total}</TotalTimeText>;
}
