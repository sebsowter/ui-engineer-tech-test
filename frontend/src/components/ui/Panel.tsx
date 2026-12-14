"use client";

import styled from "styled-components";
import type { ReactNode } from "react";

// The reference's drawer module (.drawer-module): no frame of its own, just
// a caption-style heading over the content. The surface it sits on draws the
// hairlines between modules.
const PanelRoot = styled.section`
  min-width: 0;
  padding: var(--space-row-y);
  background: var(--bg-default);
`;

const PanelHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-stack-tight);
  margin-bottom: var(--space-stack-tight);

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
  min-width: 0;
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
