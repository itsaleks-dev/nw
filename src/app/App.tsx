import { ThemeProvider } from "styled-components";

import { AppRoutes } from "./routes";

import { GlobalStyles } from "@/shared/styles/GlobalStyles";
import { theme } from "@/shared/theme";
import { ErrorBoundary, ErrorFallback } from "@/shared/ui/error-boundary";

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />

      <ErrorBoundary fallback={<ErrorFallback />}>
        <AppRoutes />
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
