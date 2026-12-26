import { formatTime } from "@/core/utils/time.utils";
import { useStopwatchTicker } from "@/providers/StopwatchTickerContext";

export default function useTotalTime() {
  const { totalMs, hasLaps } = useStopwatchTicker();

  return hasLaps ? `Общее: ${formatTime(totalMs, true)}` : "";
}
