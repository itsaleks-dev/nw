import { Link } from "react-router-dom";

import { DEFAULT_CATEGORIES } from "@/app/fakeApi/Categories";
import { buildCategoryTree, type CategoryNode } from "@/entities/category";

import { useBurgerMenu } from "../model/useBurgerMenu";

import {
  BurgerOverlay,
  BurgerPanel,
  BurgerHeader,
  BurgerHeaderActions,
  CloseBtn,
  Item,
  Categories,
} from "./BurgerMenu.styled";

import { Logo } from "@/shared/ui/Logo";
import { ThemeToggle } from "@/shared/ui/ThemeToggle";

interface Props {
  open: boolean;
}

export function BurgerMenu({ open }: Props) {
  const { close } = useBurgerMenu(open);

  const categoryTree: CategoryNode[] = buildCategoryTree(DEFAULT_CATEGORIES);

  return (
    <>
      <BurgerOverlay $open={open} onClick={close} />

      <BurgerPanel $open={open} onClick={(e) => e.stopPropagation()}>
        <BurgerHeader>
          <Logo size="sm" />

          <BurgerHeaderActions>
            <ThemeToggle />
            <CloseBtn type="button" onClick={close}>
              ✕
            </CloseBtn>
          </BurgerHeaderActions>
        </BurgerHeader>

        <Categories>
          {categoryTree.map((category) => (
            <Item key={category.id}>
              <Link to={`/catalog/${category.slug}`} onClick={close}>
                {category.name}
              </Link>
            </Item>
          ))}
        </Categories>

        <Item>
          <Link to="/about" onClick={close}>
            Про NEWSHA
          </Link>
        </Item>

        <Item>
          <Link to="/cooperation" onClick={close}>
            Співробітництво
          </Link>
        </Item>
      </BurgerPanel>
    </>
  );
}
