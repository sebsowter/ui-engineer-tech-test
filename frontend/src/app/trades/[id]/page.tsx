"use client";

import { use } from "react";
import Link from "next/link";
import styled from "styled-components";
import { useGetTradeQuery } from "@/lib/api/tradesApi";
import { TradeMetadata } from "@/components/TradeMetadata";
import { EmailsPanel } from "@/components/EmailsPanel";
import { NotesPanel } from "@/components/NotesPanel";
import { Button, EmptyState } from "@/components/ui";

// The reference's small page-head back link (.page-head-back). In the drawer
// header it sits 8px above the caption: its --space-4 margin plus the stack's
// --space-4 gap. Our header stack has a --space-2 gap, so inside it the margin
// is --space-6; on its own (loading and error states) it is the full 8px.
const Back = styled(Link)<{ $inHeader?: boolean }>`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: var(--space-4);
  margin-bottom: ${({ $inHeader }) =>
    $inHeader ? "var(--space-6)" : "var(--space-8)"};
  color: var(--fg-link);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  svg {
    flex: 0 0 auto;
  }
`;

// The reference's "arrowleft" glyph, inlined: the app has no icon set, and
// this is the only icon the page needs.
function ArrowLeft() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M21 12L3 12M3 12L11.5 3.5M3 12L11.5 20.5" />
    </svg>
  );
}

// One white surface for the trade, like the reference drawer: its modules
// (header, Key economics, the Emails/Notes row) are divided by hairlines
// rather than floating as separate boxes. The hairlines are the divider
// colour showing through a 1px gap between white modules; --border-divider is
// translucent, so it is layered over white to match a border on white. The drawer is
// docked and square; this one floats on the page, so it takes the radius of
// the reference's .table-frame (--radius-control), matching the trades table.
const Surface = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--border-width-hairline);
  overflow: clip;
  background:
    linear-gradient(var(--border-divider), var(--border-divider)),
    var(--bg-default);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-control);
`;

// Two equal columns that stack once either would drop below --measure-tight.
// The system has no layout token for this, so the text measure stands in.
// Its 1px gap shows the surface's hairline colour: vertical side by side,
// horizontal when stacked.
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(min(100%, var(--measure-tight)), 1fr)
  );
  gap: var(--border-width-hairline);
`;

export default function TradeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const query = useGetTradeQuery(id);

  const back = (inHeader = false) => (
    <Back href="/trades" $inHeader={inHeader}>
      <ArrowLeft />
      Back to trades
    </Back>
  );

  if (query.isLoading) {
    return (
      <div>
        {back()}
        <p role="status">Loading trade...</p>
      </div>
    );
  }

  if (query.isError || !query.data) {
    // 404: no such trade. 422: the id in the URL isn't a valid UUID.
    const notFound =
      !!query.error &&
      "status" in query.error &&
      (query.error.status === 404 || query.error.status === 422);
    return (
      <div>
        {back()}
        <div role="alert">
          <EmptyState
            title={notFound ? "Trade not found" : "Couldn't load this trade"}
            description={
              notFound
                ? "It may have been removed, or the link is wrong."
                : "Something went wrong on our side. Try again in a moment."
            }
            actions={
              notFound ? undefined : (
                <Button $variant="secondary" $size="sm" onClick={() => query.refetch()}>
                  Try again
                </Button>
              )
            }
          />
        </div>
      </div>
    );
  }

  const trade = query.data;

  return (
    <div>
      <Surface>
        <TradeMetadata trade={trade} back={back(true)} />
        <Grid>
          <EmailsPanel emails={trade.emails} />
          <NotesPanel
            tradeId={trade.id}
            status={trade.status}
            notes={trade.notes}
          />
        </Grid>
      </Surface>
    </div>
  );
}
