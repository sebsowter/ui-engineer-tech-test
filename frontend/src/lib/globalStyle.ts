"use client";

import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body {
    margin: 0;
    padding: 0;
    font-family: var(--family-sans);
    font-size: var(--text-body);
    line-height: var(--text-body-line-height);
    background: var(--bg-subtle);
    color: var(--fg-default);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button {
    font-family: inherit;
  }

  :focus-visible {
    outline: none;
    box-shadow: var(--focus-ring);
  }

  /* box-shadow is dropped in forced-colours mode, so fall back to an outline. */
  @media (forced-colors: active) {
    :focus-visible {
      outline: var(--border-width-rule) solid CanvasText;
      outline-offset: var(--space-2);
    }
  }
`;
