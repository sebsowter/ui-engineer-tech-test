import { describe, it, expect } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EmailsPanel } from "@/components/EmailsPanel";
import type { Email } from "@/lib/schemas";
import { renderWithProviders } from "./helpers";

function email(id: number, from: string, sentAt: string, body: string): Email {
  return {
    id,
    from_name: from,
    from_address: `${from.toLowerCase()}@bank.example`,
    to: [{ name: "Ops" }],
    cc: [],
    subject: `Subject from ${from}`,
    body,
    sent_at: sentAt,
  };
}

const emails = [
  email(1, "Older", "2025-06-07T16:19:00Z", "First message"),
  email(2, "Newer", "2025-06-08T18:47:00Z", "Second message"),
];

describe("EmailsPanel", () => {
  it("lists the newest email first, open, with older ones collapsed", () => {
    renderWithProviders(<EmailsPanel emails={emails} />);

    const heads = screen.getAllByRole("button");
    expect(within(heads[0]).getByText("Newer")).toBeInTheDocument();
    expect(within(heads[1]).getByText("Older")).toBeInTheDocument();
    expect(heads[0]).toHaveAttribute("aria-expanded", "true");
    expect(heads[1]).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Emails · 2")).toBeInTheDocument();
  });

  it("opens a collapsed email when its header is clicked", async () => {
    const user = userEvent.setup();
    renderWithProviders(<EmailsPanel emails={emails} />);

    const older = screen.getAllByRole("button")[1];
    const body = document.getElementById(
      older.getAttribute("aria-controls") ?? "",
    );
    expect(body).not.toBeVisible();

    await user.click(older);

    expect(older).toHaveAttribute("aria-expanded", "true");
    expect(body).toBeVisible();
  });
});
