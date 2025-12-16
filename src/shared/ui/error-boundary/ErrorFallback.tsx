import { Wrapper, Title, Text, ReloadButton } from "./ErrorFallback.styled";

export function ErrorFallback() {
  return (
    <Wrapper>
      <Title>Щось пішло не так</Title>
      <Text>Спробуйте оновити сторінку</Text>
      <ReloadButton onClick={() => window.location.reload()}>Оновити</ReloadButton>
    </Wrapper>
  );
}
