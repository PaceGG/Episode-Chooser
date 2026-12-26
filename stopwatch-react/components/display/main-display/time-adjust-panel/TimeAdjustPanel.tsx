"use client";

import { useKeyboardOpen } from "@/providers/VirtualKeyboardContext";
import {
  AdjustWrap,
  PanelContainer,
  AdjustRow,
  AdjustButton,
  InputWrap,
  MinutesInput,
} from "./styled";
import { useTimeAdjuster } from "@/hooks/useTimeAdjuster";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  MinusIcon,
  PlusIcon,
} from "@/components/ui/Icons";
import { SessionChip } from "../../SessionChip";

export function TimeAdjustPanel() {
  const kbOpen = useKeyboardOpen();
  const {
    adjustInput,
    handleInputChange,
    handleMinus,
    handlePlus,
    handleRoundDown,
    handleRoundUp,
  } = useTimeAdjuster();

  return (
    <AdjustWrap className="adjust-wrap">
      <PanelContainer $kbOpen={kbOpen}>
        <SessionChip />

        <AdjustRow>
          <AdjustButton
            type="button"
            onClick={handleRoundDown}
            title="Округлить вниз"
          >
            <ChevronDownIcon />
          </AdjustButton>

          <AdjustButton type="button" onClick={handleMinus} title="Минус">
            <MinusIcon />
          </AdjustButton>

          <InputWrap>
            <MinutesInput
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              aria-label="Минуты корректировки"
              value={adjustInput}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  e.currentTarget.blur();
                }
              }}
            />
          </InputWrap>

          <AdjustButton type="button" onClick={handlePlus} title="Плюс">
            <PlusIcon />
          </AdjustButton>

          <AdjustButton
            type="button"
            onClick={handleRoundUp}
            title="Округлить вверх"
          >
            <ChevronUpIcon />
          </AdjustButton>
        </AdjustRow>
      </PanelContainer>
    </AdjustWrap>
  );
}
