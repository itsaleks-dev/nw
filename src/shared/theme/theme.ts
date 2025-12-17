import {
  background,
  backgroundDark,
  breakpoints,
  colors,
  colorsDark,
  containers,
  fonts,
  mixins,
  shadows,
  typography,
} from "./variables";

export const lightTheme = {
  background,
  colors,
  breakpoints,
  containers,
  fonts,
  mixins,
  shadows,
  typography,
};

export const darkTheme = {
  background: backgroundDark,
  colors: colorsDark,
  breakpoints,
  containers,
  fonts,
  mixins,
  shadows,
  typography,
};

export type ThemeType = typeof lightTheme;
