"use client";

import { use } from "react";
import Link from "next/link";
import styled from "styled-components";
import { useGetTradeQuery } from "@/lib/api/tradesApi";
import { TradeMetadata } from "@/components/TradeMetadata";
import { EmailsPanel } from "@/components/EmailsPanel";
import { NotesPanel } from "@/components/NotesPanel";
import { EmptyState } from "@/components/ui";

const Back = styled(Link)`
  display: inline-block;
  margin-bottom: ${({ theme }) => theme.space.lg};
  color: ${({ theme }) => theme.colors.accent};
  text-decoration: none;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  &:hover {
    text-decoration: underline;
  }
`;

const Grid = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space.lg};
  margin-top: ${({ theme }) => theme.space.xl};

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

  const back = <Back href="/trades">← Back to trades</Back>;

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
