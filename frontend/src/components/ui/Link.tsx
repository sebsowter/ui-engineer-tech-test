"use client";

import NextLink from "next/link";
import styled, { css } from "styled-components";

type Size = "sm" | "md";
type Color = "brand" | "neutral";

interface StyleProps {
  $size?: Size;
  $color?: Color;
}

const sizeStyles = {
  md: css`
    font-size: var(--text-body);
    line-height: var(--text-body-line-height);
    font-weight: var(--text-body-weight);
  `,
  sm: css`
    font-size: var(--text-meta);
    line-height: var(--text-meta-line-height);
    font-weight: var(--text-meta-weight);
  `,
};

const colorStyles = {
  brand: css`
    color: var(--fg-link);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  `,
  neutral: css`
    color: var(--fg-default);
    text-decoration: underline;
    text-decoration-color: var(--border-strong);
    text-decoration-thickness: var(--border-width-hairline);
    text-underline-offset: var(--space-2);

    &:hover {
      text-decoration-color: currentColor;
    }
  `,
};

// A text link for navigation, matching the reference's .link. Wraps Next's
// Link, so it takes the same props (href, prefetch, ...).
export const Link = styled(NextLink)<StyleProps>`
  display: inline-flex;
  align-items: center;
  gap: var(--space-4);

  ${({ $size = "md" }) => sizeStyles[$size]}
  ${({ $color = "brand" }) => colorStyles[$color]}

  /* The reference marks a focused link with an underline and a press tint
     rather than the ring. */
  &:focus-visible {
    box-shadow: none;
    text-decoration: underline;
    background: var(--state-press);
    border-radius: var(--radius-mark);
  }
`;
