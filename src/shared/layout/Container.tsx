import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.containers.desktopXL};
  margin: 0 auto;
  padding: 0 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktopXL}) {
    max-width: ${({ theme }) => theme.containers.desktop};
    padding: 0 20px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    max-width: ${({ theme }) => theme.containers.laptop};
    padding: 0 20px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    max-width: ${({ theme }) => theme.containers.tablet};
    padding: 0 16px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    max-width: ${({ theme }) => theme.containers.mobile};
    padding: 0 12px;
  }
`;
