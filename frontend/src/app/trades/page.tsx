"use client";

import { Suspense, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styled, { keyframes } from "styled-components";
import { useListTradesQuery } from "@/lib/api/tradesApi";
import { TradeStatusSchema, type TradeStatus } from "@/lib/schemas";
import { StatusFilter } from "@/components/StatusFilter";
import { TradesTable } from "@/components/TradesTable";
import { EmptyState } from "@/components/ui";

const Header = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-16);
  margin-bottom: var(--space-16);

  h1 {
    margin: 0;
    font-size: var(--text-heading-lg);
    line-height: var(--text-title-line-height);
    font-weight: var(--text-title-weight);
  }
`;

const FilterRow = styled.div`
  margin-bottom: var(--space-16);
`;

// The reference's busy pulse. Only opacity animates, so it stays on the
// compositor; reduced motion stops it through the tokens' global rule.
const pulse = keyframes`
  0%, 100% { opacity: 0; }
  50% { opacity: 1; }
`;

// Mirrors the trades table's frame, header and row heights so nothing moves
// when the data arrives.
const SkeletonFrame = styled.div`
  background: var(--bg-default);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-control);
  overflow: hidden;
`;

const SkeletonHead = styled.div`
  height: var(--row-md);
  background: var(--bg-subtle);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);
`;

// One cell per table column, padded like the table's cells.
const SKELETON_COLUMNS = 6;

const SkeletonRow = styled.div`
  display: grid;
  grid-template-columns: repeat(${SKELETON_COLUMNS}, minmax(0, 1fr));
  align-items: center;
  height: var(--row-tall);
  padding: 0 var(--space-8) 0 var(--space-12);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);

  &:last-child {
    border-bottom: 0;
  }
`;

// A short bar in each cell at a fixed fraction of the column, the same on
// every row. The reference has no table skeleton to copy, so this reads as a
// table without inventing a varied rhythm.
const SkeletonBar = styled.span`
  position: relative;
  width: 60%;
  height: var(--space-12);
  border-radius: var(--radius-mark);
  background: var(--skeleton-base);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--skeleton-pulse);
    opacity: 0;
    animation: ${pulse} 1200ms var(--easing-standard) infinite;
  }
`;

function TableSkeleton() {
  return (
    <SkeletonFrame aria-hidden="true">
      <SkeletonHead />
      {Array.from({ length: 8 }, (_, i) => (
        <SkeletonRow key={i}>
          {Array.from({ length: SKELETON_COLUMNS }, (_, j) => (
            <SkeletonBar key={j} />
          ))}
        </SkeletonRow>
      ))}
    </SkeletonFrame>
  );
}

function parseStatuses(raw: string[]): TradeStatus[] {
  return raw.flatMap((s) => {
    const parsed = TradeStatusSchema.safeParse(s);
    return parsed.success ? [parsed.data] : [];
  });
}

export default function TradesPage() {
  return (
    <Suspense
      fallback={<TableSkeleton />}
    >
      <TradesPageInner />
    </Suspense>
  );
}

function TradesPageInner() {
  const router = useRouter();
  const params = useSearchParams();
  const statuses = parseStatuses(params.getAll("status"));

  const query = useListTradesQuery(
    statuses.length > 0 ? statuses : undefined,
  );
  const trades = query.data ?? [];

  const counts = useMemo(() => {
    const acc: Record<TradeStatus, number> = {
      dispute: 0,
      submitted: 0,
      confirmed: 0,
      deleted: 0,
      error: 0,
    };
    for (const t of trades) acc[t.status] += 1;
    return acc;
  }, [trades]);

  const setStatuses = (next: TradeStatus[]) => {
    const sp = new URLSearchParams();
    next.forEach((s) => sp.append("status", s));
    const qs = sp.toString();
    router.replace(qs ? `/trades?${qs}` : "/trades");
  };

  return (
    <div>
      <Header>
        <div>
          <h1>Trades</h1>
        </div>
      </Header>

      <FilterRow>
        <StatusFilter
          selected={statuses}
          counts={counts}
          onChange={setStatuses}
        />
      </FilterRow>

      {query.isLoading ? (
        <TableSkeleton />
      ) : query.isError ? (
        <EmptyState
          title="Failed to load trades"
          description="Check the API is running on http://localhost:8000."
        />
      ) : (
        <TradesTable trades={trades} />
      )}
    </div>
  );
}
