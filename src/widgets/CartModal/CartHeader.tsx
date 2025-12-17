import { CartHeaderRow, CartTitle, CartSubtitle, CloseButton } from "./CartModal.styled";

type CartHeaderProps = {
  totalQty: number;
  onClose: () => void;
};

export function CartHeader({ totalQty, onClose }: CartHeaderProps) {
  return (
    <CartHeaderRow>
      <div>
        <CartTitle>Кошик</CartTitle>

        {totalQty > 0 && (
          <CartSubtitle>
            {totalQty} {totalQty === 1 ? "товар" : "товари"}
          </CartSubtitle>
        )}
      </div>

      <CloseButton type="button" onClick={onClose}>
        ✕
      </CloseButton>
    </CartHeaderRow>
  );
}
