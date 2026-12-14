"use client";

import { useMemo, useState } from "react";
import styled from "styled-components";
import { Panel, EmptyState } from "./ui";
import { formatDateTime } from "@/lib/format";
import type { Email } from "@/lib/schemas";

// Laid out like the reference's email thread: one card per message, newest
// first and open, older ones collapsed to a one-line snippet.

const Thread = styled.ol`
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: var(--space-8);
`;

const Card = styled.li`
  min-width: 0;
  background: var(--bg-raised);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-surface);
`;

const Head = styled.button<{ $open: boolean }>`
  display: block;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: var(--space-16);
  border: 0;
  /* Match the card's inner corners so the hover tint and focus ring follow
     them; square the bottom while the body sits below. */
  border-radius: ${({ $open }) =>
    $open
      ? "calc(var(--radius-surface) - var(--border-width-hairline)) calc(var(--radius-surface) - var(--border-width-hairline)) 0 0"
      : "calc(var(--radius-surface) - var(--border-width-hairline))"};
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background var(--duration-quick) var(--easing-standard);

  &:hover {
    background: var(--state-hover);
  }

  &:active {
    background: var(--state-press);
  }
`;

const From = styled.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--fg-default);
  font-size: var(--text-body-compact);
  line-height: var(--text-body-compact-line-height);
  font-weight: var(--text-body-compact-weight);
`;

const Meta = styled.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
`;

const Sep = styled.span`
  margin: 0 var(--space-4);
`;

const Subject = styled.span`
  display: block;
  margin-top: var(--space-8);
  overflow-wrap: anywhere;
  color: var(--fg-default);
  font-size: var(--text-body-compact);
  line-height: var(--text-body-compact-line-height);
  font-weight: var(--text-body-compact-weight);
`;

const Snippet = styled.span`
  display: block;
  margin-top: var(--space-4);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
`;

const Body = styled.div`
  padding: 0 var(--space-16) var(--space-16);
`;

const Recipients = styled.dl`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-2) var(--space-stack-tight);
  margin: 0 0 var(--space-stack-tight);
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);

  dd {
    margin: 0;
    overflow-wrap: anywhere;
  }
`;

const Text = styled.p`
  margin: 0;
  padding-top: var(--space-row-y);
  border-top: var(--border-width-hairline) solid var(--border-divider);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--fg-default);
  font-size: var(--text-body);
  line-height: var(--text-body-line-height);
  font-weight: var(--text-body-weight);
`;

function sentTime(email: Email): number {
  const t = email.sent_at ? new Date(email.sent_at).getTime() : NaN;
  return Number.isNaN(t) ? -Infinity : t;
}

export function EmailsPanel({ emails }: { emails: Email[] }) {
  // Newest first; emails without a valid date go last.
  const thread = useMemo(
    () => [...emails].sort((a, b) => sentTime(b) - sentTime(a)),
    [emails],
  );
  const [open, setOpen] = useState<ReadonlySet<number>>(
    () => new Set(thread.length > 0 ? [thread[0].id] : []),
  );

  const toggle = (id: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  if (thread.length === 0) {
    return (
      <Panel title="Emails">
        <EmptyState
          title="No emails on this trade"
          description="Emails from the counterparty will appear here once received."
        />
      </Panel>
    );
  }

  return (
    <Panel title={`Emails · ${thread.length}`}>
      <Thread>
        {thread.map((email) => {
          const { id, from_name, from_address, to, subject, body, sent_at } =
            email;
          const isOpen = open.has(id);
          const bodyId = `email-${id}-body`;
          const snippet = body?.replace(/\s+/g, " ").trim();
          return (
            <Card key={id}>
              <Head
                type="button"
                $open={isOpen}
                aria-expanded={isOpen}
                aria-controls={bodyId}
                onClick={() => toggle(id)}
              >
                <From>{from_name}</From>
                <Meta>
                  {from_address}
                  <Sep aria-hidden="true">·</Sep>
                  <time dateTime={sent_at ?? undefined}>
                    {formatDateTime(sent_at)}
                  </time>
                </Meta>
                {subject ? <Subject>{subject}</Subject> : null}
                {!isOpen && snippet ? <Snippet>{snippet}</Snippet> : null}
              </Head>
              <Body id={bodyId} hidden={!isOpen}>
                <Recipients>
                  <dt>To</dt>
                  <dd>{to.map((r) => r.name).join(", ")}</dd>
                </Recipients>
                {body ? <Text>{body}</Text> : null}
              </Body>
            </Card>
          );
        })}
      </Thread>
    </Panel>
  );
}
