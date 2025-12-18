import styled from "styled-components";

export const HeroSectionWrapper = styled.section`
  padding: 10px 0;
`;

export const HeroCard = styled.div`
  position: relative;
  width: 100%;
  height: 700px;
  border-radius: 16px;
  background: #000;
  overflow: hidden;
`;

export const HeroImage = styled.img`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center 0;
`;

export const Overlay = styled.div`
  position: absolute;
  inset: 0;

  background: linear-gradient(
    90deg,
    rgba(0, 0, 0, 0.55) 0%,
    rgba(0, 0, 0, 0.35) 35%,
    rgba(0, 0, 0, 0.15) 60%,
    rgba(0, 0, 0, 0.05) 100%
  );
`;

export const Content = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
`;

export const TextBlock = styled.div`
  max-width: 520px;
  margin-left: 60px;
  color: #fff;
`;

export const Title = styled.h1`
  margin-bottom: 40px;
  font-size: 42px;
  font-weight: 700;
  line-height: 1.15;
`;

export const Subtitle = styled.p`
  margin-bottom: 28px;
  font-size: 18px;
  line-height: 1.4;
  opacity: 0.9;
`;

export const Actions = styled.div`
  display: flex;
  gap: 14px;
`;

export const PrimaryButton = styled.button`
  padding: 14px 26px;
  border-radius: 16px;
  border: none;
  background-color: ${({ theme }) => theme.background.bg.nav};
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;

  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);
  }
`;
