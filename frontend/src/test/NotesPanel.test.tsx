import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NotesPanel } from "@/components/NotesPanel";
import { renderWithProviders } from "./helpers";

describe("NotesPanel", () => {
  it("hides the submission form for non-break statuses", () => {
    renderWithProviders(
      <NotesPanel
        tradeId="00000000-0000-0000-0000-000000000000"
        status="confirmed"
        notes={[]}
      />,
    );
    expect(screen.queryByLabelText(/add a note/i)).not.toBeInTheDocument();
    expect(
      screen.getByText(/notes can be added once this trade/i),
    ).toBeInTheDocument();
  });

  it("shows the submission form when the trade is in dispute", () => {
    renderWithProviders(
      <NotesPanel
        tradeId="00000000-0000-0000-0000-000000000000"
        status="dispute"
        notes={[]}
      />,
    );
    expect(screen.getByLabelText(/add a note/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /save note/i }),
    ).toBeInTheDocument();
  });

  it("keeps Save disabled until the note has text", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <NotesPanel
        tradeId="00000000-0000-0000-0000-000000000000"
        status="dispute"
        notes={[]}
      />,
    );

    const save = screen.getByRole("button", { name: /save note/i });
    expect(save).toBeDisabled();

    await user.type(screen.getByLabelText(/add a note/i), "   ");
    expect(save).toBeDisabled();

    await user.type(screen.getByLabelText(/add a note/i), "Called the desk");
    expect(save).toBeEnabled();
    expect(screen.getByText("18/500")).toBeInTheDocument();
  });

  it("lists the newest note first", () => {
    const tradeId = "00000000-0000-0000-0000-000000000000";
    renderWithProviders(
      <NotesPanel
        tradeId={tradeId}
        status="confirmed"
        notes={[
          {
            id: 1,
            trade_id: tradeId,
            content: "Older",
            created_at: "2025-06-07T10:00:00Z",
          },
          {
            id: 2,
            trade_id: tradeId,
            content: "Newer",
            created_at: "2025-06-08T10:00:00Z",
          },
        ]}
      />,
    );
    const items = screen.getAllByRole("listitem").map((li) => li.textContent);
    expect(items[0]).toMatch(/^Newer/);
    expect(items[1]).toMatch(/^Older/);
  });

  it("disables the button while a note is saving", async () => {
    // Hold the request open so the pending state stays visible.
    vi.stubGlobal("fetch", vi.fn(() => new Promise<Response>(() => {})));
    const user = userEvent.setup();
    renderWithProviders(
      <NotesPanel
        tradeId="00000000-0000-0000-0000-000000000000"
        status="dispute"
        notes={[]}
      />,
    );

    await user.type(screen.getByLabelText(/add a note/i), "Called the desk");
    await user.click(screen.getByRole("button", { name: /save note/i }));

    expect(await screen.findByRole("button", { name: /saving/i })).toBeDisabled();
    vi.unstubAllGlobals();
  });

  it("shows an error and keeps the draft when saving fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        new Response(JSON.stringify({ detail: "boom" }), {
          status: 500,
          headers: { "content-type": "application/json" },
        }),
      ),
    );
    const user = userEvent.setup();
    renderWithProviders(
      <NotesPanel
        tradeId="00000000-0000-0000-0000-000000000000"
        status="dispute"
        notes={[]}
      />,
    );

    await user.type(screen.getByLabelText(/add a note/i), "Called the desk");
    await user.click(screen.getByRole("button", { name: /save note/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Request failed (500).",
    );
    expect(screen.getByRole("button", { name: /save note/i })).toBeEnabled();
    expect(screen.getByLabelText(/add a note/i)).toHaveValue("Called the desk");
    vi.unstubAllGlobals();
  });
});
