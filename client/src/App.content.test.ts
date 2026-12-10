import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const appSource = readFileSync(path.resolve(process.cwd(), "client/src/App.tsx"), "utf8");
const documentHead = readFileSync(path.resolve(process.cwd(), "client/index.html"), "utf8");

describe("academic profile content", () => {
  it("shows the current fellowship accurately in the About section and CV", () => {
    expect(appSource).toContain("2026–2027 San Diego and Imperial Counties Community College Association Regional Fellow assigned to Palomar College");
    expect(appSource).toContain("Professional Appointments");
    expect(appSource).toContain("fellowship housed through San Diego State University");
  });

  it("uses the restored public identity across the hero, footer, and metadata", () => {
    const legacyFramework = ["Sociology", "of", "Liber" + "ation"].join(" ");
    expect(`${appSource}\n${documentHead}`.toLocaleLowerCase()).not.toContain(legacyFramework.toLocaleLowerCase());
    expect(appSource).toContain("Sociologist of power, recognition, and social formation.");
    expect(documentHead).toContain("Dean T. Hall | Sociologist of Power, Recognition, and Social Formation");
    expect(documentHead).toContain("human-AI sociality");
    expect(documentHead).toContain('"@type": "Person"');
  });

  it("links the published AI & SOCIETY article with its publication date", () => {
    expect(appSource).toContain("Selected Publications");
    expect(appSource).toContain("10.1007%2Fs00146-026-03305-1");
    expect(appSource).toContain("The precautionary principle of dignity: toward a Freirean ethic of human–AI collaboration");
    expect(appSource).toContain("published August 25, 2026");
  });

  it("distinguishes the Springer Nature Behind the Paper feature from peer-reviewed scholarship", () => {
    expect(appSource).toContain("Even Solo-Authored Papers Aren’t Really Solo");
    expect(appSource).toContain("https://go.nature.com/4zHGcX6");
    expect(appSource).toContain("Springer Nature Research Communities");
    expect(appSource).toContain("Behind the Paper (August 27, 2026)");
  });

  it("shows the corrected 2026 M.A. thesis year", () => {
    expect(appSource).toContain("M.A. Thesis, San Diego State University (2026)");
    expect(appSource).not.toContain("M.A. Thesis, San Diego State University (2024)");
  });

  it("includes the current CV education, appointment, and research records", () => {
    expect(appSource).toContain("B.A. Social Sciences, California State University San Marcos (December 2023)");
    expect(appSource).toContain("Adjunct Professor of Sociology, National University (October 2026–present)");
    expect(appSource).toContain("Species Line Research Program");
  });

  it("includes the CV's added publication and public-writing records", () => {
    expect(appSource).toContain("Serving Hungry College Students: An Investigation into Barriers to CalFresh at a Hispanic-Serving University");
    expect(appSource).toContain("Who Designed the Game? Artificial Intelligence and the Production of the Future It Predicts");
    expect(appSource).toContain("An AI apocalypse isn’t inevitable. Neither is AI safety.");
    expect(appSource).toContain("What We Owe to Uncertainty");
  });

  it("separates current manuscripts from published work using verified statuses", () => {
    expect(appSource).toContain("Current Research / Manuscripts");
    expect(appSource).toContain("The Algorithmic Generalized Other: Extending Mead's Theory of Self");
    expect(appSource).toContain("From Religious Identity to Perceived Dispossession: Political Powerlessness, Group Grievance, and Electoral Distrust in the 2020 ANES");
    expect(appSource).toContain("Who Designed the Game? Artificial Intelligence and the Production of the Future It Predicts");
    expect(appSource).not.toContain("When the Worldview Exceeds the Index");
    expect(appSource).not.toContain("Despertar: A Sociological Album Suite");
    expect(appSource).not.toContain("Politics and Religion");
    expect(appSource).not.toContain("Journal for the Theory of Social Behaviour");
  });

  it("shows the current independently published book", () => {
    expect(appSource).toContain("The 12 Steps for the Rest of Us: Honesty, Responsibility, and a Practical Path to Living in Alignment");
    expect(appSource).toContain("https://therestofusbook.com");
    expect(appSource).toContain("Independently published (2026)");
    expect(appSource).not.toContain("The Sacred Nation: Why \"Christian Nationalism\" Misnames America's Sacred Political Formation");
  });

  it("places Stagecraft-AI at the center of the current technology research area", () => {
    expect(appSource).toContain("Stagecraft-AI");
    expect(appSource).toContain("human-centered multi-agent AI system");
    expect(appSource).toContain("CogniMap and Alumbra are earlier projects");
  });
});
