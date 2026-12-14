"use client";

import { use } from "react";
import styled from "styled-components";
import { useGetTradeQuery } from "@/lib/api/tradesApi";
import { TradeMetadata } from "@/components/TradeMetadata";
import { EmailsPanel } from "@/components/EmailsPanel";
import { NotesPanel } from "@/components/NotesPanel";
import { EmptyState, Link } from "@/components/ui";

// Spaced like the reference's page-head back link.
const Back = styled(Link)`
  margin-bottom: var(--space-4);
`;

const Grid = styled.div`
  display: flex;
  gap: var(--space-stack);
  margin-top: var(--space-stack);

  > section {
    flex: 1;
  }
`;

export default function TradeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const query = useGetTradeQuery(id);

  const back = (
    <Back href="/trades" $size="sm">
      ← Back to trades
    </Back>
  );

  if (query.isLoading) {
    return (
      <div>
        {back}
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
        {back}
        <div role="alert">
          <EmptyState
            title={notFound ? "Trade not found" : "Couldn't load this trade"}
            description={
              notFound
                ? "It may have been removed, or the link is wrong."
                : "Check the API is running on http://localhost:8000, then reload."
            }
          />
        </div>
      </div>
    );
  }

  const trade = query.data;

  return (
    <div>
      {back}
      <TradeMetadata trade={trade} />
      <Grid>
        <EmailsPanel emails={trade.emails} />
        <NotesPanel
          tradeId={trade.id}
          status={trade.status}
          notes={trade.notes}
        />
      </Grid>
    </div>
  );
}
