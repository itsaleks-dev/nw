import { ThemeToggleRoot, Thumb, Icon } from "./ThemeToggle.styled";
import { useTheme } from "@/app/providers/ThemeProvider";

export function ThemeToggle() {
  const { mode, toggle } = useTheme();
  const isDark = mode === "dark";

  return (
    <ThemeToggleRoot
      data-theme-toggle
      onClick={toggle}
      role="switch"
      aria-checked={isDark}
      $dark={isDark}
    >
      <Thumb $dark={isDark}>
        <Icon src={isDark ? "/icons/moon.svg" : "/icons/sun.svg"} alt="theme icon" />
      </Thumb>
    </ThemeToggleRoot>
  );
}
