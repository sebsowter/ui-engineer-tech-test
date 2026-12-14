"use client";

import styled, { css } from "styled-components";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md";

interface StyleProps {
  $variant?: Variant;
  $size?: Size;
}

// Hover and press are a tint laid over the fill (the ::after below), as in
// the reference, so each variant only picks which state tokens it uses.
const variantStyles = {
  primary: css`
    --button-tint-hover: var(--state-hover-on-fill);
    --button-tint-press: var(--state-press-on-fill);
    background: var(--brand-control);
    border-color: var(--brand-control);
    color: var(--brand-on-control);
  `,
  secondary: css`
    &:disabled {
      color: var(--fg-disabled);
      border-color: var(--border-divider);
    }
  `,
  ghost: css`
    --button-tint-hover: var(--state-ghost-hover);
    --button-tint-press: var(--state-ghost-press);
    background: none;
    border-color: transparent;
    color: var(--fg-secondary);
  `,
  danger: css`
    --button-tint-hover: var(--state-hover-on-fill);
    --button-tint-press: var(--state-press-on-fill);
    background: var(--status-danger-fill-strong);
    border-color: var(--status-danger-fill-strong);
    color: var(--status-danger-on-fill);
  `,
};

const sizeStyles = {
  sm: css`
    height: var(--control-sm-height);
    padding: 0 var(--control-sm-padding-x);
    border-radius: var(--radius-small);
    font-size: var(--text-meta);
    line-height: var(--text-meta-line-height);
    font-weight: var(--text-meta-weight);
  `,
  md: css`
    height: var(--control-md-height);
    padding: 0 var(--control-md-padding-x);
    border-radius: var(--radius-control);
    font-size: var(--text-control);
    line-height: var(--text-control-line-height);
    font-weight: var(--text-control-weight);
  `,
};

export const Button = styled.button.attrs<StyleProps>(({ type }) => ({
  type: type ?? "button",
}))<StyleProps>`
  --button-tint-hover: var(--state-hover);
  --button-tint-press: var(--state-press);
  --button-tint: transparent;

  position: relative;
  isolation: isolate;
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  border: var(--border-width-hairline) solid var(--border-default);
  background: var(--bg-default);
  color: var(--fg-default);
  font-family: inherit;
  white-space: nowrap;
  cursor: pointer;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    pointer-events: none;
    background: var(--button-tint);
    transition: background var(--duration-quick) var(--easing-standard);
  }

  &:hover:not(:disabled) {
    --button-tint: var(--button-tint-hover);
  }

  &:focus-visible,
  &:active:not(:disabled) {
    --button-tint: var(--button-tint-press);
  }

  &:disabled {
    opacity: var(--state-disabled-opacity);
    cursor: default;
  }

  ${({ $size = "md" }) => sizeStyles[$size]}
  ${({ $variant = "primary" }) => variantStyles[$variant]}
`;
