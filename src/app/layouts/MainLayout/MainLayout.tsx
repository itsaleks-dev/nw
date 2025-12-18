import { Outlet } from "react-router-dom";

import { Container } from "@/shared/layout/Container";

import { Header } from "@/widgets/Header/ui/Header";
import { CartModal } from "@/features/cart/ui/CartModal";

import { LayoutWrapper, Content } from "./MainLayout.styled";

export function MainLayout() {
  return (
    <LayoutWrapper>
      <Header />
      <Content>
        <Container>
          <Outlet />
        </Container>
      </Content>
      <CartModal />
    </LayoutWrapper>
  );
}
