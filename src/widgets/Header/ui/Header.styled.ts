import styled from "styled-components";

export const HeaderRoot = styled.header``;

export const HeaderInner = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  height: 80px;
`;

export const Logo = styled.div`
  img {
    height: 20px;
    display: block;
    content: url(${({ theme }) => theme.assets.logo});
  }
`;

export const Nav = styled.nav`
  display: flex;
  gap: 30px;

  a {
    font-size: 14px;
  }
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 15px;

  button:not([data-theme-toggle]) {
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;

    img {
      width: 22px;
      height: 22px;
      display: block;

      filter: ${({ theme }) => (theme.mode === "dark" ? "invert(1) brightness(1.2)" : "none")};
      transition: filter 0.35s ease;
    }
  }
`;
