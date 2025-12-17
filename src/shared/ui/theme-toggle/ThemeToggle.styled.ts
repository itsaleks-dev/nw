import styled from "styled-components";

export const ThemeToggleRoot = styled.button<{ $dark: boolean }>`
  all: unset;
  box-sizing: border-box;
  position: relative;
  width: 48px;
  height: 28px;
  border-radius: 999px;
  cursor: pointer;
  overflow: hidden;

  background-color: ${({ $dark }) => ($dark ? "#e5e5e5" : "#1c1f26")};

  border: 1px solid ${({ $dark }) => ($dark ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.15)")};

  box-shadow:
    inset 0 1px 2px rgba(0, 0, 0, 0.35),
    inset 0 -1px 1px rgba(255, 255, 255, 0.08);

  transition:
    background-color 0.35s ease,
    border-color 0.35s ease,
    box-shadow 0.35s ease;
`;

export const Thumb = styled.span<{ $dark: boolean }>`
  position: absolute;
  top: 1px;
  left: ${({ $dark }) => ($dark ? "22px" : "2px")};

  width: 24px;
  height: 24px;
  border-radius: 50%;

  background-color: ${({ $dark }) => ($dark ? "#ffffff" : "#0f1115")};

  border: 1px solid ${({ $dark }) => ($dark ? "rgba(0,0,0,0.25)" : "rgba(0,0,0,0.15)")};

  box-shadow:
    0 2px 6px rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);

  display: flex;
  align-items: center;
  justify-content: center;

  transition:
    left 0.28s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.35s ease,
    border-color 0.35s ease;
`;

export const Icon = styled.img`
  width: 18px;
  height: 18px;
  pointer-events: none;
`;
