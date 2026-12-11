// src/components/modals/SessionModal.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { useAppDispatch, useAppSelector } from "@/store";
import { setSessionMinutes } from "@/store/slices/stopwatch.slice";
import { closeSessionModal } from "@/store/slices/ui.slice";
import { triggerToast } from "@/store/thunks/stopwatch.thunks";
import { ModalActions, ModalBase, ModalButton } from "./ModalBase";

const SessionInput = styled.input`
  width: 100%;
  border: 1px solid transparent;
  border-radius: 14px;
  padding: 16px;
  font-size: 22px;
  font-family: inherit;
  text-align: center;
  font-variant-numeric: tabular-nums;
  font-weight: 400;
  outline: none;

  ${({ theme }) => theme.mixins.modalInput}
`;

export function SessionModal() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isSessionModalOpen);
  const currentMinutes = useAppSelector(
    (state) => state.stopwatch.sessionMinutes,
  );

  const [draft, setDraft] = useState(String(currentMinutes));
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setDraft(String(currentMinutes));
    const timer = setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 100);
    return () => clearTimeout(timer);
  }, [isOpen, currentMinutes]);

  const handleClose = () => dispatch(closeSessionModal());

  const handleSave = () => {
    const parsed = parseInt(draft, 10);
    if (Number.isNaN(parsed) || parsed <= 0) {
      dispatch(triggerToast("Введите число > 0"));
      return;
    }
    dispatch(setSessionMinutes(parsed));
    handleClose();
  };

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={handleClose}
      title="Длительность сессии"
      subtitle="Минуты"
    >
      <SessionInput
        ref={inputRef}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={draft}
        onChange={(e) => setDraft(e.target.value.replace(/[^0-9]/g, ""))}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSave();
        }}
      />
      <ModalActions>
        <ModalButton type="button" $variant="cancel" onClick={handleClose}>
          Отмена
        </ModalButton>
        <ModalButton type="button" $variant="save" onClick={handleSave}>
          Сохранить
        </ModalButton>
      </ModalActions>
    </ModalBase>
  );
}
