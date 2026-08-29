import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const appSource = readFileSync(path.resolve(process.cwd(), "client/src/App.tsx"), "utf8");

describe("academic profile content", () => {
  it("shows the confirmed SDICCCA Regional Fellow role", () => {
    expect(appSource).toContain("SDICCCA Regional Fellow through SDSU at Palomar College");
    expect(appSource).not.toContain("I teach sociology at the community college level");
  });

  it("links the published AI & SOCIETY Version of Record", () => {
    expect(appSource).toContain("Published in");
    expect(appSource).toContain("10.1007%2Fs00146-026-03305-1");
    expect(appSource).toContain("The precautionary principle of dignity: toward a Freirean ethic of human–AI collaboration");
  });

  it("lists only the confirmed active under-review manuscripts", () => {
    expect(appSource).toContain("Despertar: A Sociological Album Suite");
    expect(appSource).toContain("From Religious Identity to Perceived Dispossession: Political Powerlessness, Group Grievance, and Electoral Distrust in the 2020 ANES");
    expect(appSource).toContain("The Algorithmic Generalized Other: Extending Mead's Theory of Self");
    expect(appSource).not.toContain("When the Worldview Exceeds the Index");
    expect(appSource).not.toContain("America's Long Liturgy");
  });
});
