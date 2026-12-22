import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { contactChannels } from "../../data/professional";
import i18n from "../../i18n";
import { AvailabilityPanel } from "./AvailabilityPanel";

const emailHref = contactChannels.find(({ id }) => id === "email")?.href;

function getGroup(label: string) {
  return screen.getByText(label).closest("div") as HTMLElement;
}

describe("AvailabilityPanel", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("pt");
  });

  it("presents roles, work modes, location and an email link in PT", () => {
    render(<AvailabilityPanel />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Disponibilidade" }),
    ).toBeInTheDocument();
    expect(
      within(getGroup("Cargos"))
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual([
      "Desenvolvedora Full Stack",
      "Desenvolvedora Back-end",
      "Desenvolvedora Front-end",
    ]);
    expect(
      within(getGroup("Modalidade"))
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Presencial", "Híbrido", "Remoto"]);
    expect(within(getGroup("Local")).getByText("Uberlândia, MG, Brasil")).toBeInTheDocument();

    const contact = screen.getByRole("link", { name: "Entrar em contato" });
    expect(emailHref).toMatch(/^mailto:/);
    expect(contact).toHaveAttribute("href", emailHref);
    expect(contact).not.toHaveAttribute("target");
  });

  it("presents roles, work modes, location and an email link in EN", async () => {
    await i18n.changeLanguage("en");
    render(<AvailabilityPanel />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Availability" }),
    ).toBeInTheDocument();
    expect(
      within(getGroup("Roles"))
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Full Stack Developer", "Back-end Developer", "Front-end Developer"]);
    expect(
      within(getGroup("Work mode"))
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["On-site", "Hybrid", "Remote"]);
    expect(within(getGroup("Location")).getByText("Uberlândia, MG, Brasil")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Get in touch" })).toHaveAttribute(
      "href",
      emailHref,
    );
  });
});
