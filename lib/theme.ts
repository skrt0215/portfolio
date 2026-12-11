// The palette itself lives in app/globals.css (:root). These are references to it,
// so a re-theme is a one-file change. Use literal values only where a library needs them (e.g. anime.js tweens).
export const colors = {
  bg: "var(--bg)",
  bgAlt: "var(--bg-alt)",
  surface: "var(--surface)",
  surfaceAlt: "var(--surface-alt)",
  border: "var(--border)",
  borderStrong: "var(--border-strong)",
  textPrimary: "var(--text)",
  textSecondary: "var(--text-2)",
  textMuted: "var(--text-3)",
  accent: "var(--accent)",
  accentBright: "var(--accent-bright)",
  accentDark: "var(--accent-dark)",
  accentTint: "var(--accent-tint)",
  accentBorder: "var(--accent-border)",
  pass: "var(--pass)",
  warn: "var(--warn)",
  ai: "var(--ai)",
} as const;

export const radius = {
  sm: "10px",
  md: "14px",
  lg: "18px",
} as const;

export const softShadow = "0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 16px rgba(0, 0, 0, 0.25)";

export const cardStyle = {
  background: colors.surface,
  border: `1px solid ${colors.border}`,
  borderRadius: radius.lg,
  boxShadow: softShadow,
} as const;

export const monoFont = "var(--font-mono), ui-monospace, monospace";

export const RESUME_PATH = "/Steven_Kurt_Resume.pdf";
