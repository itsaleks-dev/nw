import { formatPrice } from "@/shared/lib";

import {
  CartFooterRoot,
  FooterLeft,
  FooterRight,
  SummaryRow,
  SummaryLabel,
  SummaryValue,
  CheckoutButton,
  ClearCartButton,
} from "./CartModal.styled";

type CartFooterProps = {
  totalPrice: number;
  onClearCart: () => void;
  onCheckout: () => void;
};

export function CartFooter({ totalPrice, onClearCart, onCheckout }: CartFooterProps) {
  return (
    <CartFooterRoot>
      <FooterLeft>
        <ClearCartButton type="button" onClick={onClearCart}>
          Очистити кошик
        </ClearCartButton>
      </FooterLeft>

      <FooterRight>
        <SummaryRow>
          <SummaryLabel>Сума</SummaryLabel>
          <SummaryValue>{formatPrice(totalPrice)}</SummaryValue>
        </SummaryRow>

        <CheckoutButton type="button" onClick={onCheckout}>
          Оформити замовлення
        </CheckoutButton>
      </FooterRight>
    </CartFooterRoot>
  );
}
