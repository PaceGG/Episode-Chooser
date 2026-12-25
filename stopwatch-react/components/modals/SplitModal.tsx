"use client";
import { useRef, useState } from "react";
import styled from "styled-components";
import { splitStep } from "@/core/utils/lap-edit";
import { formatTime } from "@/core/utils/time.utils";
import { ModalBase, ModalButton, ModalActions } from "./ModalBase";

const Form = styled.div`
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
  .parts {
    display: flex;
    justify-content: space-between;
    gap: 4px;
    font-size: 12px;
  }
  .parts strong {
    display: block;
    margin-top: 5px;
    font-size: clamp(14px, 4.2vw, 19px);
    font-variant-numeric: tabular-nums;
  }
  .parts span:first-child {
    color: var(--editor-accent);
  }
  [role="slider"] {
    touch-action: none;
    height: 48px;
    display: grid;
    align-items: center;
    cursor: ew-resize;
    margin: 8px 0;
    padding: 0 10px;
  }
  .track {
    height: var(--rail-height, 6px);
    border-radius: var(--editor-radius);
    position: relative;
    background: var(--rail-bg, #8886);
  }
  .fill {
    height: 100%;
    width: var(--position);
    border-radius: inherit;
    background: var(--editor-fill);
  }
  .thumb {
    position: absolute;
    left: var(--position);
    top: 50%;
    transform: translate(-50%, -50%);
    width: var(--thumb-size, 20px);
    aspect-ratio: 1;
    border-radius: var(--editor-radius);
    background: var(--editor-accent);
    box-shadow: var(--editor-shadow);
  }
  [role="slider"]:active .thumb {
    scale: 1.08;
  }
  label {
    display: flex;
    gap: 8px;
    align-items: center;
    justify-content: center;
  }
  [role="alert"] {
    color: var(--editor-danger);
    font-size: 12px;
    margin-top: 6px;
  }
`;
const Input = styled.input`
  font: inherit;
  font-size: 18px;
  text-align: center;
  color: inherit;
  padding: 11px 6px;
  min-width: 0;
  width: 65%;
  border: 1px solid transparent;
  border-radius: 12px;
  ${({ theme }) => theme.mixins.modalInput}
`;
function time(ms: number) {
  return (
    formatTime(ms) + (ms % 1000 ? "." + String(ms % 1000).padStart(3, "0") : "")
  );
}
interface Props {
  ms: number;
  number: number;
  onClose: () => void;
  onSplit: (at: number) => void;
}
export function SplitModal({ ms, number, onClose, onSplit }: Props) {
  const step = splitStep(ms),
    max = Math.floor((ms - 1) / step);
  const [value, set] = useState(Math.max(1, Math.floor(ms / step / 2)));
  const [draft, input] = useState<string | null>(null);
  const [focused, focus] = useState(false);
  const valid = (v: number) => Number.isInteger(v) && v >= 1 && v <= max;
  const error = draft !== null && !valid(Number(draft));
  const drag = useRef<{
    x: number;
    start: number;
    width: number;
    id: number;
  } | null>(null);
  const field = useRef<HTMLInputElement>(null);
  const pad = (n: number) => String(n).padStart(2, "0");
  function move(v: number) {
    set(Math.max(1, Math.min(max, v)));
    input(null);
  }
  const position = max <= 1 ? 50 : (100 * (value - 1)) / (max - 1);
  return (
    <ModalBase
      isOpen
      onClose={onClose}
      title={"Разделение ката №" + pad(number)}
      subtitle={time(ms)}
    >
      <Form data-split="">
        <div className="parts">
          <span>
            КАТ {pad(number)}
            <strong>{time(value * step)}</strong>
          </span>
          <span>
            КАТ {pad(number + 1)}
            <strong>{time(ms - value * step)}</strong>
          </span>
        </div>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Длительность первой части"
          aria-valuemin={1}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-valuetext={time(value * step)}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            field.current?.blur();
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = {
              x: e.clientX,
              start: value,
              width:
                e.currentTarget.firstElementChild!.getBoundingClientRect()
                  .width,
              id: e.pointerId,
            };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (
              d?.id !== e.pointerId ||
              !d.width ||
              (e.clientX === d.x && value === d.start)
            )
              return;
            move(
              d.start + Math.round(((e.clientX - d.x) * (max - 1)) / d.width),
            );
          }}
          onLostPointerCapture={() => (drag.current = null)}
          onKeyDown={(e) => {
            const next: Record<string, number> = {
              ArrowLeft: value - 1,
              ArrowRight: value + 1,
              ArrowDown: value - 1,
              ArrowUp: value + 1,
              Home: 1,
              End: max,
            };
            if (Object.hasOwn(next, e.key)) {
              e.preventDefault();
              move(next[e.key]);
            }
          }}
        >
          <div
            className="track"
            style={{ "--position": position + "%" } as React.CSSProperties}
          >
            <div className="fill" />
            <div className="thumb" />
          </div>
        </div>
        <label>
          <Input
            ref={field}
            type="text"
            inputMode="numeric"
            aria-label="Первая часть"
            aria-invalid={!focused && error}
            value={
              focused || error ? (draft ?? String(value)) : time(value * step)
            }
            onFocus={(e) => {
              focus(true);
              const target = e.currentTarget;
              requestAnimationFrame(() => target.select());
            }}
            onChange={(e) => {
              const text = e.target.value.replace(/\D/g, "");
              input(text);
              if (valid(Number(text))) set(Number(text));
            }}
            onBlur={() => {
              focus(false);
              if (!error) input(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                e.currentTarget.blur();
              }
            }}
          />
          {step === 60000 ? "мин" : step === 1000 ? "сек" : "мс"}
        </label>
        {error && !focused && (
          <div role="alert">Введите число от 1 до {max}</div>
        )}
      </Form>
      <ModalActions>
        <ModalButton
          type="button"
          $variant="save"
          disabled={error}
          onClick={() => onSplit(value * step)}
        >
          Разделить
        </ModalButton>
        <ModalButton type="button" $variant="cancel" onClick={onClose}>
          Отмена
        </ModalButton>
      </ModalActions>
    </ModalBase>
  );
}
