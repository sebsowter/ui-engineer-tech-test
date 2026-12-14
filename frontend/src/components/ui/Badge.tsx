"use client";

import styled, { css } from "styled-components";
import type { TradeStatus } from "@/lib/schemas";

// The reference badge. Each tone sets a fill, ink and outline colour; the
// variant below picks the filled or outlined look.

type Tone = "neutral" | "warn" | "success" | "danger" | "muted";

const toneStyles = {
  neutral: css`
    --badge-fill: var(--bg-tint);
    --badge-ink: var(--fg-secondary);
    --badge-line: var(--border-default);
  `,
  warn: css`
    --badge-fill: var(--status-warning-tint);
    --badge-ink: var(--status-warning-on-subtle);
    --badge-line: var(--status-warning-border-subtle);
  `,
  success: css`
    --badge-fill: var(--status-success-tint);
    --badge-ink: var(--status-success-on-subtle);
    --badge-line: var(--status-success-border-subtle);
  `,
  danger: css`
    --badge-fill: var(--status-danger-tint);
    --badge-ink: var(--status-danger-on-subtle);
    --badge-line: var(--status-danger-border-subtle);
  `,
  // No reference equivalent: neutral with quieter ink, for deleted trades.
  muted: css`
    --badge-fill: var(--bg-tint);
    --badge-ink: var(--fg-tertiary);
    --badge-line: var(--border-default);
  `,
};

// "subtle" fills with the tone's tint (reference drawer header). "outlined"
// drops the fill for a --badge-line hairline (reference blotter rows).
type Variant = "subtle" | "outlined";

const variantStyles = {
  subtle: css`
    background: var(--badge-fill);
  `,
  outlined: css`
    background: none;
    border-color: var(--badge-line);
  `,
};

export const Badge = styled.span<{ $tone?: Tone; $variant?: Variant }>`
  display: inline-flex;
  align-items: center;
  gap: var(--space-4);
  height: var(--control-xs-height);
  padding: 0 var(--space-4);
  border: var(--border-width-hairline) solid transparent;
  border-radius: var(--radius-small);
  corner-shape: var(--corner-shape-smooth);
  color: var(--badge-ink);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  white-space: nowrap;
  text-transform: capitalize;
  font-variant-numeric: tabular-nums;

  ${({ $tone = "neutral" }) => toneStyles[$tone]}
  ${({ $variant = "subtle" }) => variantStyles[$variant]}
`;

// Tones for the filled status badge in the trade header. The reference drawer
// shows Disputed, Errored and Rejected as danger; it has no confirmed,
// submitted or deleted badge, so those keep their own tones.
export function statusTone(status: TradeStatus): Tone {
  switch (status) {
    case "dispute":
      return "danger";
    case "submitted":
      return "neutral";
    case "confirmed":
      return "success";
    case "deleted":
      return "muted";
    case "error":
      return "danger";
  }
}
