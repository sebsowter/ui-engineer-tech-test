import { describe, it, expect, vi, afterEach } from "vitest";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { tradesApi } from "@/lib/api/tradesApi";

const TRADE_ID = "41357e8c-30a9-00ad-939b-462de645f129";

function trade(notes: { id: number; content: string }[]) {
  return {
    id: TRADE_ID,
    trade_id: "MW-146542",
    counterparty_name: "Bank of America",
    status: "dispute",
    currency_code: "USD",
    notional_amount: 945469.98,
    trade_date: "2025-06-07",
    maturity_date: null,
    product_type: "Total Return Swap",
    has_notes: notes.length > 0,
    emails: [],
    notes: notes.map((n) => ({
      ...n,
      trade_id: TRADE_ID,
      created_at: "2025-06-08T18:19:00Z",
    })),
  };
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function makeStore() {
  return configureStore({
    reducer: combineReducers({ [tradesApi.reducerPath]: tradesApi.reducer }),
    middleware: (getDefault) => getDefault().concat(tradesApi.middleware),
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("submitNote", () => {
  it("refetches the trade detail so the new note appears", async () => {
    let notes: { id: number; content: string }[] = [];
    const fetchMock = vi.fn(async (input: Request) => {
      if (input.method === "POST") {
        notes = [...notes, { id: 1, content: "Called the desk" }];
        return json(
          {
            id: 1,
            trade_id: TRADE_ID,
            content: "Called the desk",
            created_at: "2025-06-08T18:19:00Z",
          },
          201,
        );
      }
      return json(trade(notes));
    });
    vi.stubGlobal("fetch", fetchMock);

    const store = makeStore();
    const sub = store.dispatch(tradesApi.endpoints.getTrade.initiate(TRADE_ID));
    await sub;
    expect(
      tradesApi.endpoints.getTrade.select(TRADE_ID)(store.getState()).data
        ?.notes,
    ).toHaveLength(0);

    await store.dispatch(
      tradesApi.endpoints.submitNote.initiate({
        tradeId: TRADE_ID,
        content: "Called the desk",
      }),
    );

    await vi.waitFor(() => {
      expect(
        tradesApi.endpoints.getTrade.select(TRADE_ID)(store.getState()).data
          ?.notes,
      ).toHaveLength(1);
    });
    const gets = fetchMock.mock.calls.filter(([req]) => req.method === "GET");
    expect(gets).toHaveLength(2);

    sub.unsubscribe();
  });
});
