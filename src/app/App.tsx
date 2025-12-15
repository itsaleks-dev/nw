import { ThemeProvider } from "styled-components";

import { AppRoutes } from "./routes";

import { GlobalStyles } from "@/shared/styles/GlobalStyles";
import { theme } from "@/shared/theme";

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <AppRoutes />
    </ThemeProvider>
  );
}

export default App;
