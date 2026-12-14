"use client";

import type { ReactNode } from "react";
import styled from "styled-components";
import { Badge, Panel, statusTone } from "./ui";
import { formatDate, formatNotional } from "@/lib/format";
import type { TradeDetail } from "@/lib/schemas";

// Laid out like the reference's trade drawer header (caption, heading, tags),
// with Home's page-title size since this is a full page. It is the first
// module on the page surface, padded like the drawer header.
const Head = styled.header`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
  padding: var(--space-row-y);
  background: var(--bg-default);
`;

const Caption = styled.p`
  margin: 0;
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
`;

const Title = styled.h1`
  margin: 0;
  color: var(--fg-default);
  font-size: var(--text-title);
  line-height: var(--text-title-line-height);
  font-weight: var(--text-title-weight);
  letter-spacing: var(--text-title-tracking);
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
  margin-top: var(--space-4);
`;

// The reference's facts list: label and value in two columns.
const Facts = styled.dl`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-4) var(--space-row-y);
  margin: 0;
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);

  dt {
    color: var(--fg-tertiary);
    font-size: var(--text-label);
    line-height: var(--text-label-line-height);
    font-weight: var(--text-label-weight);
  }

  dd {
    margin: 0;
    color: var(--fg-default);
    overflow-wrap: anywhere;
  }
`;

export function TradeMetadata({
  trade,
  back,
}: {
  trade: TradeDetail;
  /** The page's back link, shown first in the header as in the reference drawer. */
  back?: ReactNode;
}) {
  return (
    <>
      <Head>
        {back}
        <Caption>{trade.trade_id}</Caption>
        <Title>{trade.counterparty_name}</Title>
        <Tags>
          <Badge $tone={statusTone(trade.status)}>{trade.status}</Badge>
        </Tags>
      </Head>
      <Panel title="Key economics">
        <Facts>
          <dt>Product</dt>
          <dd>{trade.product_type}</dd>
          <dt>Notional</dt>
          <dd>{formatNotional(trade.notional_amount, trade.currency_code)}</dd>
          <dt>Trade date</dt>
          <dd>{formatDate(trade.trade_date)}</dd>
          <dt>Maturity</dt>
          <dd>{formatDate(trade.maturity_date)}</dd>
        </Facts>
      </Panel>
    </>
  );
}
