import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import i18n from "../../i18n";
import { CharacterStage } from "./CharacterStage";

describe("CharacterStage", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("pt");
  });

  it("renders the approved Josiane character asset with accessible text", () => {
    render(<CharacterStage />);

    expect(
      screen.getByRole("region", { name: "Operadora Josiane Gonçalves" }),
    ).toBeInTheDocument();

    const character = screen.getByRole("img", {
      name: "Representação estilizada de Josiane Gonçalves segurando um notebook.",
    });

    expect(character).toHaveAttribute("data-asset-state", "ready");
    expect(character.getAttribute("src")).toContain("josiane-character");
  });

  it("keeps FRAME // 01 and shows only the Josiane character", () => {
    const { container } = render(<CharacterStage />);

    expect(container.querySelector(".character-stage__frame-marker")).toHaveTextContent(
      "FRAME // 01",
    );
    expect(screen.queryByRole("figure")).not.toBeInTheDocument();
    expect(screen.queryByText("A.L.I.A.")).not.toBeInTheDocument();
    expect(container.querySelectorAll("img")).toHaveLength(1);
    expect(container.querySelector('img[src*="alia-mascot"]')).not.toBeInTheDocument();
    expect(container.querySelectorAll("h1")).toHaveLength(0);
  });
});
