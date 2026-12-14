"use client";

import styled from "styled-components";
import type { ReactNode } from "react";

// A reference frame (raised surface, hairline border, surface radius) holding
// a drawer module: a caption-style heading over the content.
const PanelRoot = styled.section`
  min-width: 0;
  overflow: hidden;
  background: var(--bg-raised);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-surface);
`;

const PanelHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-stack-tight);
  padding: var(--space-row-y) var(--space-row-y) 0;

  h2 {
    margin: 0;
    color: var(--fg-tertiary);
    font-size: var(--text-caption);
    line-height: var(--text-caption-line-height);
    font-weight: var(--text-caption-weight);
    letter-spacing: var(--text-caption-tracking);
    text-transform: var(--text-caption-transform);
  }
`;

const PanelBody = styled.div`
  padding: var(--space-stack-tight) var(--space-row-y) var(--space-row-y);
`;

interface PanelProps {
  title: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function Panel({ title, actions, children }: PanelProps) {
  return (
    <PanelRoot>
      <PanelHeader>
        <h2>{title}</h2>
        {actions ? <div>{actions}</div> : null}
      </PanelHeader>
      <PanelBody>{children}</PanelBody>
    </PanelRoot>
  );
}
