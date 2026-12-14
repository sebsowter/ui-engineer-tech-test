"use client";

import { useMemo, useState } from "react";
import styled from "styled-components";
import { Button, Panel, EmptyState } from "./ui";
import { useSubmitNoteMutation } from "@/lib/api/tradesApi";
import { formatDateTime } from "@/lib/format";
import { BREAK_STATUSES, type Note, type TradeStatus } from "@/lib/schemas";

// Laid out like the reference's event log: the comment box first, then the
// entries, newest first.

const MAX_LENGTH = 500;

const Form = styled.form`
  display: grid;
  gap: var(--space-stack-tight);
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;

const Label = styled.label`
  color: var(--fg-tertiary);
  font-size: var(--text-label);
  line-height: var(--text-label-line-height);
  font-weight: var(--text-label-weight);
`;

const TextArea = styled.textarea`
  display: block;
  width: 100%;
  padding: var(--space-8);
  background: var(--bg-default);
  border: var(--border-width-hairline) solid var(--border-control);
  border-radius: var(--radius-control);
  color: var(--fg-default);
  font-family: inherit;
  font-size: var(--text-control);
  line-height: var(--text-control-line-height);
  font-weight: var(--text-control-weight);
  resize: vertical;
  transition: box-shadow var(--duration-quick) var(--easing-standard);

  &::placeholder {
    color: var(--fg-placeholder);
  }

  &:hover,
  &:focus {
    border-color: var(--border-strong);
  }
`;

const Status = styled.p`
  margin: 0;
  color: var(--status-danger-fg);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-stack-tight);
`;

const Count = styled.span`
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  font-variant-numeric: tabular-nums;
`;

const List = styled.ol`
  display: grid;
  gap: var(--space-stack-tight);
  margin: 0;
  padding: 0;
  list-style: none;

  form + & {
    margin-top: var(--space-row-y);
  }
`;

const Entry = styled.li`
  min-width: 0;
  padding: var(--space-row-y);
  background: var(--bg-raised);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-surface);

  p {
    margin: 0;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    color: var(--fg-default);
    font-size: var(--text-body-compact);
    line-height: var(--text-body-compact-line-height);
    font-weight: var(--text-body-compact-weight);
  }

  time {
    display: block;
    margin-top: var(--space-4);
    color: var(--fg-secondary);
    font-size: var(--text-meta);
    line-height: var(--text-meta-line-height);
    font-weight: var(--text-meta-weight);
  }
`;

interface NotesPanelProps {
  tradeId: string;
  status: TradeStatus;
  notes: Note[];
}

function createdTime(note: Note): number {
  const t = new Date(note.created_at).getTime();
  return Number.isNaN(t) ? -Infinity : t;
}

export function NotesPanel({ tradeId, status, notes }: NotesPanelProps) {
  const [draft, setDraft] = useState("");
  const [submitNote, { isLoading, error }] = useSubmitNoteMutation();

  const canSubmit = BREAK_STATUSES.has(status);
  const isEmpty = !draft.trim();

  // Newest first, like the reference event log and the emails thread.
  const entries = useMemo(
    () => [...notes].sort((a, b) => createdTime(b) - createdTime(a)),
    [notes],
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || isEmpty) return;
    submitNote({ tradeId, content: draft }).then((result) => {
      if (!("error" in result)) {
        setDraft("");
      }
    });
  };

  return (
    <Panel title={`Notes · ${notes.length}`}>
      {canSubmit ? (
        <Form onSubmit={onSubmit} aria-busy={isLoading}>
          <Field>
            <Label htmlFor="note">Add a note</Label>
            <TextArea
              id="note"
              rows={3}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Add a note..."
              maxLength={MAX_LENGTH}
            />
            {error ? (
              <Status role="alert">
                {"status" in error
                  ? `Request failed (${error.status}).`
                  : "Something went wrong. Please try again."}
              </Status>
            ) : null}
          </Field>
          <Row>
            <Count>
              {draft.length}/{MAX_LENGTH}
            </Count>
            <Button type="submit" disabled={isLoading || isEmpty}>
              {isLoading ? "Saving..." : "Save note"}
            </Button>
          </Row>
        </Form>
      ) : null}

      {entries.length === 0 ? (
        <EmptyState
          title="No notes yet"
          description={
            canSubmit
              ? "Add the first note to help inform future agentic processes."
              : "Notes can be added once this trade enters a break status."
          }
        />
      ) : (
        <List>
          {entries.map((n) => (
            <Entry key={n.id}>
              <p>{n.content}</p>
              <time dateTime={n.created_at}>
                {formatDateTime(n.created_at)}
              </time>
            </Entry>
          ))}
        </List>
      )}
    </Panel>
  );
}
