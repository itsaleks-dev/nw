import { lightTheme } from "./theme";
import type { ThemeMode } from "@/app/providers/ThemeProvider/ThemeContext";

export type AppTheme = typeof lightTheme & {
  mode: ThemeMode;
};
