export const shadows = {
  none: "none",

  xs: "0 2px 6px rgba(0,0,0,0.06)",
  sm: "0 4px 10px rgba(0,0,0,0.07)",
  md: "0 6px 14px rgba(0,0,0,0.12)",
  lg: "0 16px 40px rgba(0,0,0,0.12)",
  xl: "0 24px 60px rgba(0,0,0,0.15)",

  inset: {
    subtle: "0 0 0 1px rgba(0,0,0,0.04) inset",
    soft: "0 0 0 1px rgba(0,0,0,0.06) inset",
    strong: "0 0 0 1px rgba(0,0,0,0.08) inset",
  },

  focus: "0 0 0 1px rgba(17,17,17,0.06)",
} as const;
