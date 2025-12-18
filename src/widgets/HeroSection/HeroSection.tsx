import { Link } from "react-router-dom";

import {
  HeroSectionWrapper,
  HeroCard,
  HeroImage,
  Overlay,
  Content,
  TextBlock,
  Title,
  Subtitle,
  Actions,
  PrimaryButton,
} from "./HeroSection.styled";

export function HeroSection() {
  return (
    <HeroSectionWrapper>
      <HeroCard>
        <HeroImage src="/images/homebanner.jpg" alt="NEWSHA Professional Haircare" />

        <Overlay />

        <Content>
          <TextBlock>
            <Title>Професійний догляд за волоссям</Title>
            <Subtitle>Німецька якість NEWSHA. Видимий результат з першого використання.</Subtitle>

            <Actions>
              <PrimaryButton as={Link} to="/catalog">
                Перейти до каталогу
              </PrimaryButton>
            </Actions>
          </TextBlock>
        </Content>
      </HeroCard>
    </HeroSectionWrapper>
  );
}
