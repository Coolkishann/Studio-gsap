"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

export default function ThemeProvider({ children }: { children: ReactNode }) {
  return <NextThemesProvider attribute="class" forcedTheme="dark" enableSystem={false} disableTransitionOnChange>{children}</NextThemesProvider>;
}
