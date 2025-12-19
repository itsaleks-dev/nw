import styled from "styled-components";

export const BurgerOverlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? "auto" : "none")};
  transition: opacity 0.3s ease;
  z-index: 998;
`;

export const BurgerPanel = styled.div<{ $open: boolean }>`
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  ${({ theme }) => theme.mixins.flexColumn};
  padding: 24px 20px;
  gap: 12px;
  background: ${({ theme }) => theme.background.bg.page};
  color: ${({ theme }) => theme.colors.text.primary};
  backdrop-filter: blur(12px);
  transform: ${({ $open }) => ($open ? "translate3d(0, 0, 0)" : "translate3d(-100%, 0, 0)")};
  opacity: ${({ $open }) => ($open ? 1 : 0)};

  transition:
    transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.25s ease;

  will-change: transform, opacity;
  z-index: 999;

  @media (max-width: 1023.9px) {
    width: 80%;
  }

  @media (max-width: 767.9px) {
  }
`;

export const BurgerHeader = styled.div`
  ${({ theme }) => theme.mixins.flexCenter};
  justify-content: space-between;
  gap: 12px;
`;

export const BurgerHeaderActions = styled.div`
  display: flex;
  gap: 12px;
`;

export const CloseBtn = styled.button`
  ${({ theme }) => theme.mixins.flexCenter};
  justify-content: center;
  ${({ theme }) => theme.mixins.iconsSize};
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.7);
  font-size: 20px;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 1);
  }
`;

export const Categories = styled.div`
  ${({ theme }) => theme.mixins.flexColumn};
  margin-top: 24px;
`;

export const Item = styled.div`
  padding: 10px 0;

  a {
    font-size: 15px;
    color: ${({ theme }) => theme.colors.text.primary};
    text-decoration: none;

    &:hover {
      opacity: 0.6;
    }
  }
`;
