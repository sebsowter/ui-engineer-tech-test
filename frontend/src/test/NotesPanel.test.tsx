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
});
