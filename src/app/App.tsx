import { ThemeProvider } from "@/app/providers/ThemeProvider";

import { AppRoutes } from "./routes";

import { GlobalStyles } from "@/shared/styles/GlobalStyles";
import { ErrorBoundary, ErrorFallback } from "@/shared/ui/ErrorBoundary";

export function App() {
  return (
    <ThemeProvider>
      <GlobalStyles />

      <ErrorBoundary fallback={<ErrorFallback />}>
        <AppRoutes />
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
