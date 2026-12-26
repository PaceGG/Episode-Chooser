import { useStopwatchTicker } from "@/providers/StopwatchTickerContext";
import { useAppSelector } from "@/store";

export default function useLapLabel() {
  const lapsCount = useAppSelector((state) => state.stopwatch.laps.length);
  const { hasStarted } = useStopwatchTicker();

  if (lapsCount > 0) return `КАТ ${lapsCount + 1}`;
  return hasStarted ? "ТЕКУЩИЙ КАТ" : "";
}
