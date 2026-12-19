import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const appSource = readFileSync(path.resolve(process.cwd(), "client/src/App.tsx"), "utf8");
const contentSource = readFileSync(path.resolve(process.cwd(), "client/src/content.ts"), "utf8");
const documentHead = readFileSync(path.resolve(process.cwd(), "client/index.html"), "utf8");
const sitemap = readFileSync(path.resolve(process.cwd(), "client/public/sitemap.xml"), "utf8");

describe("redesigned academic site", () => {
  it("uses the approved scholarly identity and homepage statement", () => {
    expect(appSource).toContain("Dean T. Hall");
    expect(appSource).toContain("Sociologist of Power, Recognition, and Social Formation");
    expect(appSource).toContain("I study how social worlds constitute subjects, organize recognition, and reproduce power.");
    expect(appSource).toContain("Explore My Research");
    expect(appSource).toContain("Download CV");
  });

  it("centralizes six research areas and the three overarching concerns", () => {
    expect(contentSource).toContain("Sacred Authority and Political Formation");
    expect(contentSource).toContain("Recognition, Dignity, and Institutional Exclusion");
    expect(contentSource).toContain("Democratic Legitimacy and Political Alienation");
    expect(contentSource).toContain("Algorithmic Mediation and Social Formation");
    expect(contentSource).toContain("Artificial Intelligence, Agency, and Institutional Power");
    expect(contentSource).toContain("Critical Pedagogy and Knowledge Production");
    expect(contentSource).toContain("The six areas describe different sites where power, recognition, and social formation become organized.");
  });

  it("records the published AI & SOCIETY article and verified DOI", () => {
    expect(contentSource).toContain("The precautionary principle of dignity: toward a Freirean ethic of human–AI collaboration");
    expect(contentSource).toContain("10.1007/s00146-026-03305-1");
    expect(contentSource).toContain("https://link.springer.com/article/10.1007%2Fs00146-026-03305-1");
    expect(contentSource).toContain("Published online August 25, 2026");
  });

  it("records the officially published CalFresh article with its repository citation", () => {
    expect(contentSource).toContain("Serving Hungry College Students: An Investigation into Barriers to CalFresh at a Hispanic Serving University");
    expect(contentSource).toContain("Project Rebound Journal: Vol. 1, Article 5");
    expect(contentSource).toContain("Published December 9, 2026");
    expect(contentSource).toContain("https://digitalcommons.humboldt.edu/projectrebound/vol1/iss1/5");
    expect(sitemap).toContain("https://deanthall.com/publications/calfresh-barriers");
  });

  it("distinguishes the Behind the Paper feature from peer-reviewed scholarship", () => {
    expect(contentSource).toContain("Even Solo-Authored Papers Aren’t Really Solo");
    expect(contentSource).toContain("Springer Nature Research Communities, Behind the Paper");
    expect(contentSource).toContain("https://go.nature.com/4zHGcX6");
    expect(contentSource).toContain("Public scholarship");
  });

  it("includes the corrected 2026 thesis record and direct PDF link", () => {
    expect(contentSource).toContain("M.A. thesis, August 2026. ProQuest Publication No. 32858364.");
    expect(contentSource).toContain("/manus-storage/public/Dismantling_the_Sacred_Veil_A_988177bc.pdf");
    expect(contentSource).not.toContain("https://www.proquest.com/");
    expect(appSource).toContain("Download thesis PDF");
    expect(sitemap).toContain("/publications/dismantling-sacred-veil");
  });

  it("keeps current manuscripts and statuses explicit", () => {
    expect(contentSource).toContain("The Algorithmic Generalized Other: Extending Mead's Theory of Self");
    expect(contentSource).toContain("From Religious Identity to Perceived Dispossession");
    expect(contentSource).toContain("Who Designed the Game? Artificial Intelligence and the Production of the Future It Predicts");
    expect(contentSource).toContain("The Governable Interregnum: Adaptive Hegemony and the Algorithmic Domestication of Political Subjects");
    expect(contentSource).toContain('status: "Under review, second round"');
    expect(contentSource).toContain('category: "Under review"');
    expect(contentSource).not.toContain("When the Worldview Exceeds the Index");
    expect(contentSource).not.toContain("Despertar: A Sociological Album Suite");
  });

  it("preserves the book, project directory, and approved professional links", () => {
    expect(contentSource).toContain("The 12 Steps for the Rest of Us");
    expect(contentSource).toContain("https://therestofusbook.com");
    expect(contentSource).toContain("Stagecraft-AI");
    expect(contentSource).toContain("https://cognimap.org");
    expect(contentSource).toContain("https://alumbra.app");
  });

  it("records the verified SOC 350 course without inventing a Critical AI course", () => {
    expect(contentSource).toContain("SOC 350 — Cultural Diversity");
    expect(contentSource).toContain("National University");
    expect(contentSource).toContain("social and historical construction of sex, gender, race, ethnicity, and class");
    expect(contentSource).toContain("essentialist framing and Cartesian dualism");
    expect(contentSource).toContain("normal, natural, or inevitable");
    expect(contentSource).not.toContain("Critical AI literacy and social inquiry");
    expect(contentSource).toContain("It is not presented as a separately taught course.");
    expect(contentSource).toContain("Critical AI literacy encourages students to interrogate algorithmically mediated knowledge");
  });

  it("includes permanent concept URLs and the required AGO distinction", () => {
    expect(contentSource).toContain("Algorithmic Generalized Other");
    expect(contentSource).toContain("the generalized other constituted by the subject that becomes distorted through recursive, individuated algorithmic mediation");
    expect(sitemap).toContain("/concepts/algorithmic-generalized-other");
    expect(sitemap).toContain("/concepts/experimental-constitution");
  });

  it("contains the new top-level routes and metadata defaults", () => {
    for (const route of ["/research", "/concepts", "/publications", "/teaching", "/projects", "/public-sociology", "/genealogy", "/about", "/cv"]) expect(appSource).toContain(`"${route}"`);
    expect(documentHead).toContain('"@type": "Person"');
    expect(readFileSync(path.resolve(process.cwd(), "client/public/robots.txt"), "utf8")).toContain("Sitemap: https://deanthall.com/sitemap.xml");
  });

  it("adds Public Sociology without duplicating store commerce infrastructure", () => {
    expect(contentSource).toContain("Public Writing and Commentary");
    expect(contentSource).toContain("Sociology Beyond the Classroom");
    expect(contentSource).toContain("The Sociological Imagination Store");
    expect(contentSource).toContain("An independent collection of sociology-inspired apparel celebrating social theory, intellectual curiosity");
    expect(contentSource).toContain("Featuring original designs in English and Spanish.");
    expect(contentSource).toContain("Wear Your Sociology.");
    expect(contentSource).toContain("https://sociologicalimagination.printful.me/");
    expect(contentSource).toContain("Harriet Martineau, Ida B. Wells, Antonio Gramsci, and Michel Foucault");
    expect(sitemap).toContain("https://deanthall.com/public-sociology");
    expect(appSource).toContain("Independent brand");
    expect(appSource).toContain("View product");
    expect(appSource).not.toContain("add to cart");
  });

  it("adds the dedicated store route and verified public catalog records", () => {
    expect(appSource).toContain('path === "/store"');
    expect(appSource).toContain("The Sociological Imagination — Sociology Beyond the Classroom");
    expect(appSource).toContain("Visit the Store");
    expect(appSource).toContain('href="/store"');
    expect(appSource).toContain('>Shop</SiteLink>');
    expect(contentSource).toContain("harriet-martineau-english_cc845f04.webp");
    expect(contentSource).toContain("ida-b-wells-english_03d2e4b8.webp");
    expect(contentSource).toContain("antonio-gramsci-english_0fe773ea.webp");
    expect(contentSource).toContain("harriett-martineau-english-unisex-long-sleeve-tee");
    expect(contentSource).toContain("ida-b-wells-english-unisex-long-sleeve-tee");
    expect(contentSource).toContain("garment-dyed-heavyweight-long-sleeve-shirt-gramsci-english");
    expect(sitemap).toContain("https://deanthall.com/store");
    expect(appSource).toContain("Shopping and Fulfillment");
    expect(appSource).not.toContain("Commerce boundary");
  });

  it("removes public implementation language and preserves the approved publications introduction", () => {
    expect(appSource).toContain("My scholarship spans theoretical development, empirical research, critical pedagogy, and public sociology.");
    expect(appSource).toContain("Theoretical Contributions");
    expect(appSource).not.toContain("structured record");
    expect(appSource).not.toContain("owner verification");
    expect(appSource).not.toContain("Materials structure");
    expect(appSource).not.toContain("contact-information gate");
    expect(appSource).not.toContain("publication record");
  });

  it("places the three foundational mentors before the academic genealogy", () => {
    expect(appSource).toContain("Before I Had the Language");
    expect(appSource).toContain("My intellectual formation did not begin in a university classroom.");
    expect(contentSource).toContain("Ricardo Núñez");
    expect(contentSource).toContain("Ángel Bustos");
    expect(contentSource).toContain("Jim Nelson");
    expect(contentSource).toContain("Accountability · Care · Transformative Pedagogy");
    expect(contentSource).toContain("Consistency · Informal Power · Love with Boundaries");
    expect(contentSource).toContain("Spiritual Principles · Agency · Patience");
    expect(appSource.indexOf("Before I Had the Language")).toBeLessThan(appSource.indexOf("<Section title=\"Interlocutors\">") );
    expect(appSource).toContain("Ongoing interlocutors, not an exhaustive canon");
  });
});
