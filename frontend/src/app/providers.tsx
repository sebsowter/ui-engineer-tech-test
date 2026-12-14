"use client";

import { useEffect } from "react";
import { Provider as ReduxProvider } from "react-redux";
import { ThemeProvider } from "styled-components";
import StyledComponentsRegistry from "./registry";
import { store, startPersistence } from "@/lib/store";
import { theme } from "@/lib/theme";
import { GlobalStyle } from "@/lib/globalStyle";

export function Providers({ children }: { children: React.ReactNode }) {
  // Rehydrate saved UI state after the first render instead of gating the
  // tree on it. A PersistGate with loading={null} rendered nothing on the
  // server and blanked the page until storage was read. Starting persistence
  // after mount keeps the server HTML, and the first client render matches it.
  useEffect(() => {
    startPersistence();
  }, []);

  return (
    <StyledComponentsRegistry>
      <ReduxProvider store={store}>
        <ThemeProvider theme={theme}>
          <GlobalStyle />
          {children}
        </ThemeProvider>
      </ReduxProvider>
    </StyledComponentsRegistry>
  );
}
