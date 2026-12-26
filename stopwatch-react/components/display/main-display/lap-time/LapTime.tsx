import { useStopwatchTicker } from "@/providers/StopwatchTickerContext";
import { useKeyboardOpen } from "@/providers/VirtualKeyboardContext";
import { LapCounter } from "../../LapCounter";
import { LapTimeText } from "./styled";

export function LapTime() {
  const { isPaused } = useStopwatchTicker();
  const kbOpen = useKeyboardOpen();

  return (
    <LapTimeText data-current="" $paused={isPaused} $kbOpen={kbOpen}>
      <LapCounter />
    </LapTimeText>
  );
}
