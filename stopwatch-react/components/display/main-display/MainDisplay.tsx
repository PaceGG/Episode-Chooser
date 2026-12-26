"use client";

import { LapLabel } from "./lap-label/LapLabel";
import { LapTime } from "./lap-time/LapTime";
import { TimeAdjustPanel } from "./time-adjust-panel/TimeAdjustPanel";
import { TotalTime } from "./total-time/TotalTime";
import { DisplaySection } from "./styled";

export function MainDisplay() {
  return (
    <DisplaySection>
      <LapLabel />
      <LapTime />
      <TotalTime />
      <TimeAdjustPanel />
    </DisplaySection>
  );
}
