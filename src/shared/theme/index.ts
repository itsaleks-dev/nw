import { lightTheme, darkTheme } from "./theme";
import type { ThemeMode } from "@/app/providers/ThemeProvider/ThemeContext";

export { lightTheme, darkTheme };
export type { ThemeType } from "./theme";

export type AppTheme = typeof lightTheme & {
  mode: ThemeMode;
};
