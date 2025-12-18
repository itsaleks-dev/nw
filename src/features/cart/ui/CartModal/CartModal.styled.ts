import styled from "styled-components";

export const CartOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1800;
  background-color: rgba(242, 242, 242, 0ю3);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
`;
export const CartRow = styled.div``;

export const CartRowImage = styled.div``;

export const CartRowInfo = styled.div``;

export const CartRowTitle = styled.div``;

export const CartRowMeta = styled.div``;

export const CartRowQty = styled.div``;

export const QtyButton = styled.button``;

export const CartRowPrice = styled.div``;

export const RemoveButton = styled.button``;

export const CartEmptyState = styled.div`
  font-size: 14px;
  font-weight: 500;
  text-align: center;
  margin-bottom: 10px;
`;

export const CartList = styled.div``;

export const CartHeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
`;

export const CartTitle = styled.h2`
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.5px;
`;

export const CartSubtitle = styled.div``;

export const CloseButton = styled.button`
  width: 24px;
  height: 24px;
  border-radius: 999px;
  border: none;
  font-size: 18px;
  background-color: #d4e6ff;
  color: #ffffff;
  box-shadow: "0 2px 5px rgba(0,0,0,0.15)", "0 0 0 1px rgba(0,0,0,0.08) inset";
  cursor: pointer;

  transition:
    background 0.18s ease,
    transform 0.16s ease,
    box-shadow 0.18s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

export const CartFooterRoot = styled.div``;

export const FooterLeft = styled.div``;

export const FooterRight = styled.div``;

export const ClearCartButton = styled.button``;

export const SummaryRow = styled.div``;

export const SummaryLabel = styled.div``;

export const SummaryValue = styled.div``;

export const CheckoutButton = styled.button``;

export const CartPanel = styled.div`
  position: fixed;
  top: 120px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  width: min(960px, calc(100vw - 40px));
  max-height: calc(100vh - 96px);
  z-index: 1900;
  padding: 30px 20px 16px;
  border-radius: 16px;
  background-color: #ffffff;
  animation: slide-in-center 0.26s cubic-bezier(0.16, 1, 0.3, 1);
`;

export const CartBody = styled.div``;
