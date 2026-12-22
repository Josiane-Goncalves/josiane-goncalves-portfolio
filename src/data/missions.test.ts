import { describe, expect, it } from "vitest";

import i18n from "../i18n";
import { missionStatuses, missions } from "./missions";

describe("mission data", () => {
  it("publishes exactly the three approved missions with stable IDs", () => {
    expect(missions).toHaveLength(3);
    expect(missions.map(({ id }) => id)).toEqual([
      "medasset",
      "nova-tech",
      "portfolio",
    ]);
    expect(missions.map(({ code }) => code)).toEqual([
      "MISSION 001",
      "MISSION 002",
      "MISSION 003",
    ]);
  });

  it("uses unique IDs and slugs", () => {
    expect(new Set(missions.map(({ id }) => id)).size).toBe(missions.length);
    expect(new Set(missions.map(({ slug }) => slug)).size).toBe(
      missions.length,
    );
  });

  it("uses valid statuses and technology values", () => {
    for (const mission of missions) {
      if (mission.status) {
        expect(missionStatuses).toContain(mission.status);
      }
      expect(new Set(mission.technologies).size).toBe(
        mission.technologies.length,
      );

      for (const technology of mission.technologies) {
        expect(technology.trim()).not.toBe("");
      }
    }
  });

  it("does not label portfolio documentation progress as project status", () => {
    expect(missions.every(({ status }) => status !== "documenting")).toBe(true);
  });

  it("only accepts valid optional project links", () => {
    for (const mission of missions) {
      for (const link of [mission.repositoryUrl, mission.liveUrl]) {
        if (link) {
          expect(() => new URL(link)).not.toThrow();
          expect(new URL(link).protocol).toMatch(/^https?:$/);
        }
      }
    }
  });

  it("publishes the three confirmed GitHub repositories", () => {
    expect(
      Object.fromEntries(missions.map(({ id, repositoryUrl }) => [id, repositoryUrl])),
    ).toEqual({
      medasset: "https://github.com/Josiane-Goncalves/medasset",
      "nova-tech":
        "https://github.com/Josiane-Goncalves/nova-tech-aws-architecture",
      portfolio:
        "https://github.com/Josiane-Goncalves/josiane-goncalves-portfolio",
    });
    expect(missions.every(({ repositoryUrl }) => Boolean(repositoryUrl))).toBe(true);
  });

  it("publishes a live URL only for the deployed portfolio", () => {
    expect(
      Object.fromEntries(missions.map(({ id, liveUrl }) => [id, liveUrl])),
    ).toEqual({
      medasset: undefined,
      "nova-tech": undefined,
      portfolio: "https://josiane-goncalves-portfolio.vercel.app/",
    });
  });

  it("assigns the confirmed status to each project", () => {
    expect(
      Object.fromEntries(missions.map(({ id, status }) => [id, status])),
    ).toEqual({
      medasset: "inDevelopment",
      "nova-tech": "caseStudy",
      portfolio: "operational",
    });
  });

  it("references available mission content in both languages", () => {
    for (const mission of missions) {
      for (const language of ["pt", "en"]) {
        const basePath = `missions.items.${mission.translationKey}`;

        expect(i18n.exists(`${basePath}.title`, { lng: language })).toBe(true);
        expect(i18n.exists(`${basePath}.summary`, { lng: language })).toBe(
          true,
        );

        for (const section of mission.sections) {
          expect(
            i18n.exists(`${basePath}.sections.${section}`, { lng: language }),
          ).toBe(true);
        }
      }
    }
  });
});
