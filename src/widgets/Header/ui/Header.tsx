import { useAppDispatch } from "@/app/store";

import { openCart } from "@/features/cart/model";

import { Container } from "@/shared/layout/Container";

import { HeaderRoot, HeaderInner, Logo, Nav, Actions } from "./Header.styled";
import { ThemeToggle } from "@/shared/ui/ThemeToggle";

export function Header() {
  const dispatch = useAppDispatch();

  return (
    <HeaderRoot>
      <Container>
        <HeaderInner>
          <Logo>
            <img alt="Newsha" />
          </Logo>

          <Nav>
            <a href="#">Каталог</a>
            <a href="#">Потреби</a>
            <a href="#">Тип волосся</a>
            <a href="#">Про бренд</a>
          </Nav>

          <Actions>
            <ThemeToggle />
            <button>
              <img src="/icons/search.svg" alt="search" />
            </button>
            <button>
              <img src="/icons/user.svg" alt="user" />
            </button>
            <button type="button" onClick={() => dispatch(openCart())}>
              <img src="/icons/cart.svg" alt="cart" />
            </button>
          </Actions>
        </HeaderInner>
      </Container>
    </HeaderRoot>
  );
}
