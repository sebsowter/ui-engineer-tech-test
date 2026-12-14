"use client";

import styled from "styled-components";
import Link from "next/link";
import { Badge } from "./ui";
import { formatDate, formatNotional } from "@/lib/format";
import type { Trade } from "@/lib/schemas";

const Frame = styled.div`
  background: var(--bg-default);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-control);
  overflow: hidden;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);

  th,
  td {
    padding: var(--space-4) var(--space-8);
    border-bottom: var(--border-width-hairline) solid var(--border-divider);
    text-align: left;
    vertical-align: middle;
  }

  th:first-child,
  td:first-child {
    padding-left: var(--space-12);
  }

  th {
    height: var(--row-md);
    background: var(--bg-subtle);
    color: var(--fg-secondary);
    font-weight: var(--text-meta-weight);
    white-space: nowrap;
  }

  td {
    height: var(--row-lg);
    color: var(--fg-default);
  }

  /* Whole-row click, as in the reference blotter: the trade ID link is
     stretched over the row (see TradeLink), so the row keeps one link, one
     tab stop and native middle-click / open in new tab. */
  tbody tr {
    position: relative;
    transition: background-color var(--duration-quick) var(--easing-standard);
  }

  tbody tr:hover {
    background: var(--state-hover);
  }

  /* Keyboard focus tints the row like the reference, instead of a ring
     around the stretched link. */
  tbody tr:has(a:focus-visible) {
    background: var(--state-press);
  }

  tbody tr:last-child td {
    border-bottom: 0;
  }
`;

const TradeLink = styled(Link)`
  color: var(--fg-link);
  text-decoration: none;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }

  &:focus-visible {
    box-shadow: none;
    text-decoration: underline;
  }
`;

interface TradesTableProps {
  trades: Trade[];
}

export function TradesTable({ trades }: TradesTableProps) {
  return (
    <Frame>
      <Table>
        <thead>
          <tr>
            <th>Trade ID</th>
            <th>Counterparty</th>
            <th>Product</th>
            <th>Notional</th>
            <th>Trade date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((t) => (
            <tr key={t.id}>
              <td>
                <TradeLink href={`/trades/${t.id}`}>{t.trade_id}</TradeLink>
              </td>
              <td>{t.counterparty_name}</td>
              <td>{t.product_type}</td>
              <td>{formatNotional(t.notional_amount, t.currency_code)}</td>
              <td>{formatDate(t.trade_date)}</td>
              <td>
                <Badge $variant="outlined">{t.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Frame>
  );
}
