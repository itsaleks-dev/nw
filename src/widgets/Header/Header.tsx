import { useAppDispatch, useAppSelector } from "@/app/store";

import { openCart } from "@/features/cart/model";
import { openBurger, selectBurgerOpen } from "@/features/burger";

import { Container } from "@/shared/layout/Container";
import { ThemeToggle } from "@/shared/ui/ThemeToggle";
import { BurgerMenu } from "@/widgets/BurgerMenu/ui/BurgerMenu";
import { Logo } from "@/shared/ui/Logo";

import { HeaderRoot, HeaderInner, Nav, Actions, BurgerButton } from "./Header.styled";

export function Header() {
  const dispatch = useAppDispatch();
  const burgerOpen = useAppSelector(selectBurgerOpen);

  return (
    <HeaderRoot>
      <Container>
        <HeaderInner>
          <BurgerButton type="button" onClick={() => dispatch(openBurger())}>
            <img src="/icons/menu.svg" alt="menu" />
          </BurgerButton>

          <Logo />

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

      <BurgerMenu open={burgerOpen} />
    </HeaderRoot>
  );
}
