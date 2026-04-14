/* =============================================================
   DEAN T. HALL — APPALACHIAN NOIR
   Home.tsx — Single-page layout with all sections
   Sections: Hero, About, Music, Poetry, Stories, Contact
   Design: Cinematic, literary, dark atmosphere
   Images: All CDN URLs from generated assets
   ============================================================= */

import { useEffect, useRef, useState } from "react";
import Navigation from "@/components/Navigation";
import OrnamentDivider from "@/components/OrnamentDivider";
import { Music, BookOpen, FileText, Mail, ChevronDown, Play } from "lucide-react";

// CDN URLs for generated visual assets
const ASSETS = {
  heroBg: "https://d2xsxph8kpxj0f.cloudfront.net/310519663092514217/4DUwqJqxrA4PfU6PEa9PvU/dean_hero_bg-Pv4en9sbrzDA4AHo6X222v.webp",
  musicBg: "https://d2xsxph8kpxj0f.cloudfront.net/310519663092514217/4DUwqJqxrA4PfU6PEa9PvU/dean_music_bg-62hgx3HSN6hfkc8SU7r84v.webp",
  poetryBg: "https://d2xsxph8kpxj0f.cloudfront.net/310519663092514217/4DUwqJqxrA4PfU6PEa9PvU/dean_poetry_bg-Y8NXJ4D6Lse9zsPj4TmXsn.webp",
  portrait: "https://d2xsxph8kpxj0f.cloudfront.net/310519663092514217/4DUwqJqxrA4PfU6PEa9PvU/dean_about_portrait-BVGC3DLmMrsdKX7Mcwtpe2.webp",
  storiesBg: "https://d2xsxph8kpxj0f.cloudfront.net/310519663092514217/4DUwqJqxrA4PfU6PEa9PvU/dean_stories_bg-FryNsYxHxKyhGHpfVCsVet.webp",
};

// Song list for the music section
const SONGS = [
  { title: "Cold Hard Rain", album: "Hallowed Ground", year: "2016" },
  { title: "Hallowed Ground", album: "Hallowed Ground", year: "2016" },
  { title: "Black Sun", album: "Hallowed Ground", year: "2016" },
  { title: "Where Are All The Angels?", album: "Hallowed Ground", year: "2016" },
  { title: "Nourishment to the Gods", album: "Hallowed Ground", year: "2016" },
  { title: "A Little Travelin' Song", album: "Hallowed Ground", year: "2016" },
  { title: "Waiting for Willie", album: "Hallowed Ground", year: "2016" },
  { title: "Moving Forward", album: "Hallowed Ground", year: "2016" },
];

// Poetry excerpts
const POEMS = [
  {
    title: "Hallowed Ground",
    excerpt:
      "Days pass by, while the earth\nReeks of hate\nAnd corruption — corruption of the\nSoul in all its glorious\nRage against humanity.\n\nBut from this narrow row of inanity\nI will Fly Away, because this ain't\nMy Hallowed Ground.",
  },
  {
    title: "Nourishment to the Gods",
    excerpt:
      "The knife plunged deep into his chest,\nAnd the gods smiled.\nProof, they said,\nOf divine devotion as the worshipers ripped\nHis heart from his gaping chest —\nAnd held high for all the devout to see.",
  },
];

// Short story excerpt
const STORY_EXCERPT = {
  title: "You Can't Get There From Here",
  text: `I was daydreaming out my kitchen window, staring at the new I-64 road construction, when Ray yanked the guitar from my hands to show me how to properly make the Hendrix chord. "You can't get there from here," he said with a wry chuckle. A partially-lit Lucky Strike bounced in Ray's mouth as he prattled through the sound of each note in the chord, while he raked his thumb-pick over the strings on his Gretsch Country Gentleman.

Guitar lessons were hard to come by in Grayson, Kentucky, during the 60s and 70s. Life lessons even more so. A restless spirit and a healthy dose of childhood curiosity often conflict with worldviews limited by fundamentalist religion and cultural mobility.`,
};

// Scroll reveal hook (inline for simplicity)
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    const reveals = el.querySelectorAll(".reveal");
    reveals.forEach((r) => observer.observe(r));
    if (el.classList.contains("reveal")) observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// Contact form state
interface FormState {
  name: string;
  email: string;
  message: string;
  sent: boolean;
}

export default function Home() {
  const aboutRef = useReveal();
  const musicRef = useReveal();
  const poetryRef = useReveal();
  const storiesRef = useReveal();
  const contactRef = useReveal();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
    sent: false,
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForm((prev) => ({ ...prev, sent: true }));
  };

  return (
    <div className="min-h-screen" style={{ background: "oklch(0.12 0.01 80)" }}>
      <Navigation />

      {/* ═══════════════════════════════════════════════════════
          HERO SECTION
          Full-bleed cinematic image with Ken Burns zoom
          ═══════════════════════════════════════════════════════ */}
      <section
        id="home"
        className="relative h-screen overflow-hidden flex items-center"
      >
        {/* Background image with Ken Burns */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={ASSETS.heroBg}
            alt="Dean T. Hall — Blues Musician"
            className="w-full h-full object-cover ken-burns"
            style={{ transformOrigin: "center center" }}
          />
          {/* Gradient overlays for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.12_0.01_80/0.85)] via-[oklch(0.12_0.01_80/0.5)] to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.01_80/0.8)] via-transparent to-[oklch(0.12_0.01_80/0.3)]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <div className="max-w-2xl">
            <p
              className="section-label mb-6"
              style={{ animationDelay: "0.2s" }}
            >
              Official Site
            </p>
            <h1
              className="font-display text-6xl md:text-7xl lg:text-8xl font-light leading-[0.95] mb-6"
              style={{
                color: "oklch(0.90 0.03 85)",
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Dean
              <br />
              <span style={{ color: "oklch(0.72 0.12 75)" }}>T.</span> Hall
            </h1>
            <p
              className="text-lg md:text-xl font-light leading-relaxed mb-10"
              style={{
                color: "oklch(0.72 0.025 85)",
                fontFamily: "'Source Serif 4', serif",
                fontStyle: "italic",
                maxWidth: "480px",
              }}
            >
              Blues-rock singer, songwriter, musician, producer,
              and part-time poet — Middle Tennessee.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => {
                  document.querySelector("#music")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-ui text-xs tracking-widest px-8 py-3 border transition-all duration-300"
                style={{
                  borderColor: "oklch(0.52 0.10 195)",
                  color: "oklch(0.52 0.10 195)",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "oklch(0.52 0.10 195)";
                  (e.currentTarget as HTMLButtonElement).style.color = "oklch(0.12 0.01 80)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  (e.currentTarget as HTMLButtonElement).style.color = "oklch(0.52 0.10 195)";
                }}
              >
                Hear the Music
              </button>
              <button
                onClick={() => {
                  document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-ui text-xs tracking-widest px-8 py-3 border transition-all duration-300"
                style={{
                  borderColor: "oklch(0.90 0.03 85 / 0.3)",
                  color: "oklch(0.75 0.025 85)",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "oklch(0.90 0.03 85 / 0.6)";
                  (e.currentTarget as HTMLButtonElement).style.color = "oklch(0.90 0.03 85)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "oklch(0.90 0.03 85 / 0.3)";
                  (e.currentTarget as HTMLButtonElement).style.color = "oklch(0.75 0.025 85)";
                }}
              >
                About Dean
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
          style={{ color: "oklch(0.90 0.03 85)" }}
        >
          <span className="font-ui text-[0.6rem] tracking-widest">Scroll</span>
          <ChevronDown size={16} className="animate-bounce" />
        </button>
      </section>

      {/* ═══════════════════════════════════════════════════════
          ABOUT SECTION
          Split layout: portrait left, text right
          ═══════════════════════════════════════════════════════ */}
      <section id="about" ref={aboutRef} className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Portrait */}
            <div className="reveal relative">
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: "3/4", maxHeight: "600px" }}
              >
                <img
                  src={ASSETS.portrait}
                  alt="Dean T. Hall"
                  className="w-full h-full object-cover object-top"
                  style={{ filter: "grayscale(20%) contrast(1.05)" }}
                />
                {/* Vignette */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, transparent 50%, oklch(0.12 0.01 80 / 0.6) 100%)",
                  }}
                />
                {/* Gold accent border */}
                <div
                  className="absolute bottom-0 left-0 w-16 h-1"
                  style={{ background: "oklch(0.72 0.12 75)" }}
                />
              </div>
            </div>

            {/* Text */}
            <div className="reveal" style={{ transitionDelay: "0.15s" }}>
              <p className="section-label mb-4">About</p>
              <h2
                className="font-display text-5xl lg:text-6xl font-light mb-8 leading-tight"
                style={{ color: "oklch(0.90 0.03 85)" }}
              >
                You Can't Get There
                <br />
                <span style={{ fontStyle: "italic", color: "oklch(0.72 0.12 75)" }}>
                  From Here
                </span>
              </h2>

              <div
                className="space-y-5 text-base leading-relaxed"
                style={{
                  color: "oklch(0.72 0.025 85)",
                  fontFamily: "'Source Serif 4', serif",
                }}
              >
                <p>
                  Dean T. Hall is a blues-rock singer, songwriter, musician, producer,
                  and part-time poet living in Middle Tennessee. His passions are blues,
                  civil rights, equality, and social justice.
                </p>
                <p>
                  He holds a degree in Philosophy from MTSU and is completing a degree
                  in music business at MTSU's College of Media and Entertainment.
                  Growing up in Grayson, Kentucky — a small town where guitar lessons
                  were hard to come by — Dean found his way to the stage through
                  restless curiosity and sheer determination.
                </p>
                <p>
                  A short-lived football scholarship to the University of Kentucky got
                  him out of Grayson. Hard-to-come-by guitar lessons, countless hours
                  of practice, and three CDs worth of songs have since taken him around
                  the world a few times.
                </p>
                <p
                  style={{
                    fontStyle: "italic",
                    color: "oklch(0.60 0.02 85)",
                    borderLeft: "2px solid oklch(0.72 0.12 75)",
                    paddingLeft: "1.25rem",
                  }}
                >
                  "The best aspect of life comes by way of personal experience; the
                  second best is sharing that experience with someone else."
                </p>
              </div>

              <OrnamentDivider className="my-8" />

              <div className="flex gap-12">
                {[
                  { label: "Albums", value: "3" },
                  { label: "Years Playing", value: "40+" },
                  { label: "Home", value: "Tennessee" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p
                      className="font-display text-3xl font-semibold"
                      style={{ color: "oklch(0.72 0.12 75)" }}
                    >
                      {stat.value}
                    </p>
                    <p
                      className="font-ui text-[0.6rem] tracking-widest mt-1"
                      style={{ color: "oklch(0.52 0.10 195)" }}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          MUSIC SECTION
          Full-bleed background with song list
          ═══════════════════════════════════════════════════════ */}
      <section id="music" ref={musicRef} className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={ASSETS.musicBg}
            alt="Music"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, oklch(0.12 0.01 80 / 0.97) 0%, oklch(0.12 0.01 80 / 0.85) 50%, oklch(0.12 0.01 80 / 0.6) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <div className="reveal">
              <p className="section-label mb-4">Discography</p>
              <h2
                className="font-display text-5xl lg:text-6xl font-light mb-4 leading-tight"
                style={{ color: "oklch(0.90 0.03 85)" }}
              >
                Hallowed Ground
              </h2>
              <p
                className="text-base leading-relaxed mb-12"
                style={{
                  color: "oklch(0.65 0.02 85)",
                  fontFamily: "'Source Serif 4', serif",
                  fontStyle: "italic",
                  maxWidth: "520px",
                }}
              >
                An eleven-song journey through the metaphysical ore of Appalachian
                Christian fundamentalism, Deep South racism, drugs, deceit,
                disappointment, and death — and the lighter side of life.
              </p>
            </div>

            {/* Song list */}
            <div className="space-y-0">
              {SONGS.map((song, i) => (
                <div
                  key={song.title}
                  className="reveal flex items-center justify-between py-4 border-b group cursor-pointer"
                  style={{
                    borderColor: "oklch(1 0 0 / 0.08)",
                    transitionDelay: `${i * 0.06}s`,
                  }}
                >
                  <div className="flex items-center gap-5">
                    <span
                      className="font-ui text-[0.6rem] tracking-widest w-6"
                      style={{ color: "oklch(0.40 0.01 85)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p
                        className="font-display text-lg font-medium group-hover:text-[oklch(0.72_0.12_75)] transition-colors duration-300"
                        style={{ color: "oklch(0.85 0.03 85)" }}
                      >
                        {song.title}
                      </p>
                      <p
                        className="font-ui text-[0.6rem] tracking-widest"
                        style={{ color: "oklch(0.45 0.01 85)" }}
                      >
                        {song.album}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className="font-ui text-[0.6rem] tracking-widest"
                      style={{ color: "oklch(0.40 0.01 85)" }}
                    >
                      {song.year}
                    </span>
                    <div
                      className="w-8 h-8 rounded-full border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ borderColor: "oklch(0.52 0.10 195)" }}
                    >
                      <Play
                        size={10}
                        style={{ color: "oklch(0.52 0.10 195)" }}
                        fill="oklch(0.52 0.10 195)"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="reveal mt-10" style={{ transitionDelay: "0.5s" }}>
              <a
                href="https://www.deanhall.com/music/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui text-xs tracking-widest inline-flex items-center gap-3 transition-colors duration-300"
                style={{ color: "oklch(0.52 0.10 195)" }}
              >
                <Music size={14} />
                View Full Archive at deanhall.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          POETRY SECTION
          Candlelit notebook background, poem excerpts
          ═══════════════════════════════════════════════════════ */}
      <section id="poetry" ref={poetryRef} className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={ASSETS.poetryBg}
            alt="Poetry"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to left, oklch(0.12 0.01 80 / 0.97) 0%, oklch(0.12 0.01 80 / 0.88) 50%, oklch(0.12 0.01 80 / 0.65) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-end">
            <div className="max-w-2xl">
              <div className="reveal">
                <p className="section-label mb-4">Poetry</p>
                <h2
                  className="font-display text-5xl lg:text-6xl font-light mb-12 leading-tight"
                  style={{ color: "oklch(0.90 0.03 85)" }}
                >
                  Words from the
                  <br />
                  <span style={{ fontStyle: "italic", color: "oklch(0.72 0.12 75)" }}>
                    Dark Corners
                  </span>
                </h2>
              </div>

              <div className="space-y-12">
                {POEMS.map((poem, i) => (
                  <div
                    key={poem.title}
                    className="reveal"
                    style={{ transitionDelay: `${i * 0.15}s` }}
                  >
                    <h3
                      className="font-display text-2xl font-semibold mb-4"
                      style={{ color: "oklch(0.72 0.12 75)" }}
                    >
                      {poem.title}
                    </h3>
                    <pre
                      className="text-sm leading-loose whitespace-pre-wrap"
                      style={{
                        fontFamily: "'Source Serif 4', serif",
                        fontStyle: "italic",
                        color: "oklch(0.70 0.02 85)",
                        fontWeight: 300,
                      }}
                    >
                      {poem.excerpt}
                    </pre>
                    <div
                      className="mt-4 h-px w-12"
                      style={{ background: "oklch(0.72 0.12 75 / 0.4)" }}
                    />
                  </div>
                ))}
              </div>

              <div className="reveal mt-10" style={{ transitionDelay: "0.35s" }}>
                <a
                  href="https://www.deanhall.com/poetry/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-ui text-xs tracking-widest inline-flex items-center gap-3 transition-colors duration-300"
                  style={{ color: "oklch(0.52 0.10 195)" }}
                >
                  <BookOpen size={14} />
                  Read More Poetry at deanhall.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SHORT STORIES SECTION
          Appalachian road background, story excerpt
          ═══════════════════════════════════════════════════════ */}
      <section id="stories" ref={storiesRef} className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={ASSETS.storiesBg}
            alt="Short Stories"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, oklch(0.12 0.01 80 / 0.7) 0%, oklch(0.12 0.01 80 / 0.85) 50%, oklch(0.12 0.01 80 / 0.95) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <div className="reveal">
              <p className="section-label mb-4">Short Stories</p>
              <h2
                className="font-display text-5xl lg:text-6xl font-light mb-8 leading-tight"
                style={{ color: "oklch(0.90 0.03 85)" }}
              >
                {STORY_EXCERPT.title}
              </h2>
            </div>

            <div
              className="reveal"
              style={{ transitionDelay: "0.15s" }}
            >
              <div
                className="text-base leading-loose text-left space-y-4 mb-10"
                style={{
                  fontFamily: "'Source Serif 4', serif",
                  color: "oklch(0.68 0.02 85)",
                  fontWeight: 300,
                }}
              >
                {STORY_EXCERPT.text.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                <p
                  style={{
                    fontStyle: "italic",
                    color: "oklch(0.50 0.015 85)",
                  }}
                >
                  — Continue reading at deanhall.com
                </p>
              </div>
            </div>

            <div className="reveal" style={{ transitionDelay: "0.3s" }}>
              <OrnamentDivider className="my-8" />
              <a
                href="https://www.deanhall.com/short-stories/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui text-xs tracking-widest inline-flex items-center gap-3 transition-colors duration-300"
                style={{ color: "oklch(0.52 0.10 195)" }}
              >
                <FileText size={14} />
                Read All Stories at deanhall.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          CONTACT SECTION
          Dark surface, simple form
          ═══════════════════════════════════════════════════════ */}
      <section
        id="contact"
        ref={contactRef}
        className="py-24 lg:py-32"
        style={{ background: "oklch(0.16 0.012 80)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: Info */}
            <div className="reveal">
              <p className="section-label mb-4">Get in Touch</p>
              <h2
                className="font-display text-5xl lg:text-6xl font-light mb-8 leading-tight"
                style={{ color: "oklch(0.90 0.03 85)" }}
              >
                Say Hello
              </h2>
              <p
                className="text-base leading-relaxed mb-10"
                style={{
                  fontFamily: "'Source Serif 4', serif",
                  color: "oklch(0.65 0.02 85)",
                  maxWidth: "400px",
                }}
              >
                Whether you want to talk music, book a show, discuss poetry,
                or just share a story — Dean would love to hear from you.
                Sit back, relax, and enjoy yourself. It's relatively free.
              </p>

              <div className="space-y-4">
                {[
                  { label: "Official Site", value: "deanhall.com", href: "https://www.deanhall.com" },
                  { label: "Facebook", value: "facebook.com/deanhallmusic", href: "https://www.facebook.com" },
                ].map((link) => (
                  <div key={link.label} className="flex items-center gap-4">
                    <span
                      className="font-ui text-[0.6rem] tracking-widest w-24"
                      style={{ color: "oklch(0.45 0.01 85)" }}
                    >
                      {link.label}
                    </span>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm teal-underline transition-colors duration-300"
                      style={{
                        fontFamily: "'Source Serif 4', serif",
                        color: "oklch(0.52 0.10 195)",
                      }}
                    >
                      {link.value}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <div className="reveal" style={{ transitionDelay: "0.15s" }}>
              {form.sent ? (
                <div
                  className="p-8 border text-center"
                  style={{
                    borderColor: "oklch(0.72 0.12 75 / 0.3)",
                    background: "oklch(0.20 0.01 80)",
                  }}
                >
                  <p
                    className="font-display text-2xl mb-3"
                    style={{ color: "oklch(0.72 0.12 75)" }}
                  >
                    Message Received
                  </p>
                  <p
                    className="text-sm"
                    style={{
                      fontFamily: "'Source Serif 4', serif",
                      color: "oklch(0.60 0.02 85)",
                    }}
                  >
                    Thank you for reaching out. Dean will be in touch.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  {[
                    { id: "name", label: "Your Name", type: "text", placeholder: "John Doe" },
                    { id: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
                  ].map((field) => (
                    <div key={field.id}>
                      <label
                        htmlFor={field.id}
                        className="font-ui text-[0.6rem] tracking-widest block mb-2"
                        style={{ color: "oklch(0.52 0.10 195)" }}
                      >
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        placeholder={field.placeholder}
                        required
                        value={field.id === "name" ? form.name : form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            [field.id]: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 text-sm outline-none transition-all duration-300"
                        style={{
                          background: "oklch(0.20 0.01 80)",
                          border: "1px solid oklch(1 0 0 / 0.1)",
                          color: "oklch(0.90 0.03 85)",
                          fontFamily: "'Source Serif 4', serif",
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = "oklch(0.52 0.10 195 / 0.5)";
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = "oklch(1 0 0 / 0.1)";
                        }}
                      />
                    </div>
                  ))}
                  <div>
                    <label
                      htmlFor="message"
                      className="font-ui text-[0.6rem] tracking-widest block mb-2"
                      style={{ color: "oklch(0.52 0.10 195)" }}
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Your message..."
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      className="w-full px-4 py-3 text-sm outline-none transition-all duration-300 resize-none"
                      style={{
                        background: "oklch(0.20 0.01 80)",
                        border: "1px solid oklch(1 0 0 / 0.1)",
                        color: "oklch(0.90 0.03 85)",
                        fontFamily: "'Source Serif 4', serif",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "oklch(0.52 0.10 195 / 0.5)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "oklch(1 0 0 / 0.1)";
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full font-ui text-xs tracking-widest py-4 flex items-center justify-center gap-3 transition-all duration-300"
                    style={{
                      background: "oklch(0.52 0.10 195)",
                      color: "oklch(0.12 0.01 80)",
                      border: "none",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = "oklch(0.65 0.09 195)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = "oklch(0.52 0.10 195)";
                    }}
                  >
                    <Mail size={14} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FOOTER
          ═══════════════════════════════════════════════════════ */}
      <footer
        className="py-10 border-t"
        style={{
          background: "oklch(0.12 0.01 80)",
          borderColor: "oklch(1 0 0 / 0.06)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="font-display text-lg"
            style={{ color: "oklch(0.72 0.12 75)" }}
          >
            Dean T. Hall
          </p>
          <p
            className="font-ui text-[0.6rem] tracking-widest"
            style={{ color: "oklch(0.40 0.01 85)" }}
          >
            Blues-Rock · Middle Tennessee · © {new Date().getFullYear()}
          </p>
          <div className="flex gap-6">
            {[
              { label: "Music", href: "https://www.deanhall.com/music/" },
              { label: "Poetry", href: "https://www.deanhall.com/poetry/" },
              { label: "Stories", href: "https://www.deanhall.com/short-stories/" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui text-[0.6rem] tracking-widest transition-colors duration-300"
                style={{ color: "oklch(0.40 0.01 85)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "oklch(0.72 0.12 75)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "oklch(0.40 0.01 85)";
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
