"use client";

import type { ReactNode } from "react";
import styled from "styled-components";

// The reference's empty-state at its md size: centred, no frame of its own.
const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  min-width: 0;
  padding: var(--space-stack-loose) var(--space-16);
  text-align: center;
  color: var(--fg-tertiary);
  font-size: var(--text-body);
  line-height: var(--text-body-line-height);
  font-weight: var(--text-body-weight);
`;

const Title = styled.p`
  margin: 0;
  font-weight: var(--weight-semibold);
  color: var(--fg-secondary);
`;

const Description = styled.p`
  margin: 0;
`;

// The reference's .empty-state-actions row, centred under the text.
const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-8);
  margin-top: var(--space-4);
`;

interface EmptyStateProps {
  title: string;
  description?: string;
  /** Optional buttons shown under the text, such as a retry. */
  actions?: ReactNode;
}

export function EmptyState({ title, description, actions }: EmptyStateProps) {
  return (
    <Wrap>
      <Title>{title}</Title>
      {description ? <Description>{description}</Description> : null}
      {actions ? <Actions>{actions}</Actions> : null}
    </Wrap>
  );
}
