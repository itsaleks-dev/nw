import { Outlet } from "react-router-dom";

import { Container } from "@/shared/layout/Container";

import { Header } from "@/widgets/Header/ui/Header";

import { LayoutWrapper, Content } from "./MainLayout.styled";

export function MainLayout() {
  return (
    <LayoutWrapper>
      <Content>
        <Container>
          <Header />
          <Outlet />
        </Container>
      </Content>
    </LayoutWrapper>
  );
}
