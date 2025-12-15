import {
  background,
  breakpoints,
  colors,
  containers,
  fonts,
  mixins,
  shadows,
  typography,
} from "./variables";

export const theme = {
  background,
  breakpoints,
  colors,
  containers,
  fonts,
  mixins,
  shadows,
  typography,
} as const;

export type ThemeType = typeof theme;
