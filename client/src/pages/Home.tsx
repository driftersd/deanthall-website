import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Menu,
  X,
  ChevronDown,
  BookOpen,
  FileText,
  Download,
  ExternalLink,
  Send,
} from "lucide-react";

// CDN URLs for the two images used on this site (photo + CogniMap logo)
const DEAN_PHOTO =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663092514217/4DUwqJqxrA4PfU6PEa9PvU/dean-hall_0cd99a96.jpeg";
const COGNIMAP_LOGO =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663092514217/4DUwqJqxrA4PfU6PEa9PvU/cognimap-logo_8b949f15.png";

const CV_PDF_URL =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663092514217/4DUwqJqxrA4PfU6PEa9PvU/DeanHall_CV_6c76b221.pdf";

const NAV_SECTIONS = [
  "about",
  "work",
  "teaching",
  "writing",
  "cv",
  "speaking",
  "press",
  "connect",
];

type ContactForm = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const PRESS_ITEMS = [
  {
    outlet: "CSUSM News",
    date: "May 11, 2023",
    title: "Showing Resilience in Face of Tragedy",
    description:
      "A profile of Dean Hall's journey from incarceration to becoming the first in his family to graduate from college, and his work with Project Rebound at California State University San Marcos.",
    url: "https://news.csusm.edu/showing-resilience-in-face-of-tragedy/",
    type: "Feature Article",
  },
  {
    outlet: "Academia.edu — SDSU",
    date: "2025–2026",
    title: "Research Papers & Working Papers",
    description:
      "Dean's academic working papers — including \"Belief in Election Conspiracies: The Interplay of Evangelical Identity and Alienation in Democratic Trust\" and \"Gay Gentrification: A Case Study of the 1993 Transition in Atlanta's Northeast Neighborhoods\" — are available on his Academia.edu profile.",
    url: "https://sdsu.academia.edu/DeanHall",
    type: "Academic Profile",
  },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });
  const [formSending, setFormSending] = useState(false);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [formTouched, setFormTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string): string | undefined => {
    if (name === "name") {
      if (!value.trim()) return "Name is required.";
      if (value.trim().length < 2) return "Name must be at least 2 characters.";
    }
    if (name === "email") {
      if (!value.trim()) return "Email address is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address.";
    }
    if (name === "message") {
      if (!value.trim()) return "Message is required.";
      if (value.trim().length < 10) return "Message must be at least 10 characters.";
    }
    return undefined;
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formTouched[name]) {
      const error = validateField(name, value);
      setFormErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setFormErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate all fields on submit
    const nameError = validateField("name", form.name);
    const emailError = validateField("email", form.email);
    const messageError = validateField("message", form.message);
    const errors: FormErrors = {};
    if (nameError) errors.name = nameError;
    if (emailError) errors.email = emailError;
    if (messageError) errors.message = messageError;
    setFormErrors(errors);
    setFormTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length > 0) {
      toast.error("Please fix the errors below before sending.");
      return;
    }
    setFormSending(true);
    // Compose mailto link with form data
    const subject = encodeURIComponent(`[${form.subject}] Message from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`
    );
    window.location.href = `mailto:dean@deanthall.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setFormSending(false);
      setForm({ name: "", email: "", subject: "General Inquiry", message: "" });
      setFormErrors({});
      setFormTouched({});
      toast.success("Your email client has been opened. Thank you for reaching out!");
    }, 1000);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", ...NAV_SECTIONS];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ── Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={() => scrollToSection("home")}
              className="text-xl font-bold text-foreground hover:text-accent transition-colors tracking-tight"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Dean T. Hall
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {NAV_SECTIONS.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize text-sm font-medium transition-colors ${
                    activeSection === section
                      ? "text-foreground border-b border-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {section === "cv" ? "CV" : section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2 border-t border-border">
              {NAV_SECTIONS.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left px-4 py-2 capitalize text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                >
                  {section === "cv" ? "CV" : section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6 order-2 md:order-1">
              <h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Dean T. Hall
              </h1>
              <p
                className="text-2xl sm:text-3xl text-muted-foreground font-light"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Sociologist. Writer. Founder.
              </p>
              <p className="text-lg sm:text-xl text-foreground leading-relaxed">
                I study how belief systems shape power, belonging, and democracy
                in American life. My work examines how ideology becomes habit
                and how consciousness becomes a site of resistance.
              </p>
              <p className="text-base sm:text-lg text-foreground leading-relaxed">
                If you're working on projects that challenge power, create space
                for honest dialogue, or build tools for systemic change, let's
                talk.
              </p>
              <div className="pt-4">
                <Button
                  onClick={() => scrollToSection("connect")}
                  size="lg"
                  className="text-lg px-8 py-6"
                >
                  Let's Connect
                </Button>
              </div>
            </div>

            {/* Photo */}
            <div className="order-1 md:order-2">
              <div className="relative">
                <img
                  src={DEAN_PHOTO}
                  alt="Dean T. Hall"
                  className="w-full max-w-md mx-auto rounded-lg shadow-2xl"
                />
              </div>
            </div>
          </div>

          <button
            onClick={() => scrollToSection("about")}
            className="mt-16 mx-auto block text-muted-foreground hover:text-foreground transition-colors animate-bounce"
            aria-label="Scroll to About"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </section>

      {/* ── About Section ── */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl sm:text-5xl font-bold text-foreground mb-8"
            style={{ fontFamily: "Georgia, serif" }}
          >
            About
          </h2>
          <div className="space-y-6 text-lg text-foreground leading-relaxed">
            <p>
              I'm a sociologist, writer, and public speaker whose work sits at
              the intersection of politics, religion, race, and power. I study
              belief systems — especially what I call{" "}
              <em>American Sacred Nationalism</em> — not as abstract ideologies,
              but as deeply embedded worldviews that shape behavior, belonging,
              and policy in everyday life.
            </p>
            <p>
              My research asks hard questions: Who gets to feel at home in
              America? Who's left out and why? Who gets to trust the system?
              These aren't abstract puzzles to me — they're lived realities I've
              witnessed and survived.
            </p>
            <p>
              As a formerly incarcerated scholar, I've experienced what systemic
              exclusion looks and feels like. I grew up in North Augusta, South
              Carolina, attended The Citadel, and came out as gay in the early
              1990s — a moment that fundamentally changed the trajectory of my
              life. After years of loss, addiction, and incarceration, I rebuilt
              through recovery, education, and purpose. I became the first in my
              family to graduate from college (CSUSM, 2023) and am completing my
              M.A. in Sociology at San Diego State University (GPA 3.96).
            </p>
            <p>
              That experience doesn't just inform my research — it drives it. I
              bring clarity, purpose, and no-nonsense honesty into every space I
              enter, whether it's a classroom, a conference, or a community
              forum.
            </p>
            <p>
              People describe my style as calm, direct, and fully present. I
              don't posture or perform. I listen deeply, speak plainly, and
              invite others to do the same. My approach is grounded in care,
              critical thought, and a refusal to accept the world as it is when
              we know it can be otherwise.
            </p>
          </div>
        </div>
      </section>

      {/* ── Work & Research Section ── */}
      <section id="work" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl sm:text-5xl font-bold text-foreground mb-8"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Work &amp; Research
          </h2>
          <div className="space-y-6 text-lg text-foreground leading-relaxed">
            <p>
              My research focuses on belief systems as lived experience —
              particularly examining how{" "}
              <strong>American Sacred Nationalism (ASN)</strong> functions not
              only as a political ideology but as a 400-year religio-political
              worldview that sacralizes violence, structures social
              relationships, and defines who counts as a "real" American.
            </p>
            <p>
              Theoretically grounded in the work of{" "}
              <strong>Antonio Gramsci</strong>,{" "}
              <strong>Paulo Freire</strong>, and{" "}
              <strong>Pierre Bourdieu</strong>, my work explores how hegemonic
              power operates through cultural institutions, how consciousness
              can be transformed through critical pedagogy, and how social and
              cultural capital reproduce inequality across generations. I extend
              Du Bois's concept of the "wages of whiteness" to introduce what I
              call the <em>theologized wages of whiteness</em> — the moral and
              spiritual compensation that makes punitive policies feel righteous
              to their supporters.
            </p>
            <p>
              My M.A. thesis, <em>"Dismantling the Sacred Veil: American Sacred
              Nationalism as America's Embedded Worldview"</em>, was defended at
              SDSU in 2026. A companion article,{" "}
              <em>"American Sacred Nationalism: Sacralized Violence and the
              Long Liturgy of Domination"</em>, is currently under review at{" "}
              <em>Political Theology</em>.
            </p>
            <p>
              A second strand of my research examines{" "}
              <strong>election conspiracism</strong> — specifically the
              relationship between Evangelical identity, political alienation,
              and democratic trust, using ANES survey data and quantitative
              methods (OLS, logistic regression, factor and cluster analysis).
            </p>
            <p>
              Earlier work as a Primary Investigator at the{" "}
              <strong>Project Rebound Research Lab</strong> investigated food
              insecurity at Hispanic-Serving Institutions, examining barriers to
              CalFresh enrollment. Findings were presented at the Pacific
              Sociological Association (2023, 2024, 2025) and published in the{" "}
              <em>Project Rebound Journal</em>.
            </p>

            {/* CogniMap */}
            <div className="my-12 bg-muted/50 border border-border rounded-lg p-8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <img
                    src={COGNIMAP_LOGO}
                    alt="CogniMap Logo"
                    className="w-32 h-32 md:w-40 md:h-40 object-contain"
                  />
                </div>
                <div className="flex-1 space-y-4">
                  <h3
                    className="text-2xl font-bold text-foreground"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    CogniMap
                  </h3>
                  <p className="text-foreground">
                    Beyond traditional academic research, I founded{" "}
                    <strong>CogniMap</strong> (May 2025), an AI-driven research
                    synthesis platform that maps relationships among scholarly
                    concepts to reveal new directions for inquiry. This project
                    reflects my commitment to bridging the gap between scholarly
                    insight and practical application — creating tools that
                    serve communities working toward justice and systemic change.
                  </p>
                  <div className="pt-2">
                    <a
                      href="https://cognimap.org"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" size="sm" className="gap-2">
                        <ExternalLink size={14} />
                        Visit cognimap.org
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Alumbra */}
            <div className="my-8 bg-muted/50 border border-border rounded-lg p-8">
              <div className="space-y-4">
                <h3
                  className="text-2xl font-bold text-foreground"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Alumbra
                </h3>
                <p className="text-foreground">
                  I also founded <strong>Alumbra</strong> (March 2025), a
                  community-powered mobile alert system that notifies trusted
                  contacts when users are detained by law enforcement or ICE.
                  Alumbra is a direct application of sociological insight to
                  community safety and immigrant rights. Available in 10
                  languages including English, Spanish, Arabic, Vietnamese,
                  Tagalog, and more.
                </p>
                <div className="pt-2">
                  <a
                    href="https://alumbra.app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm" className="gap-2">
                      <ExternalLink size={14} />
                      Visit alumbra.app
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            <p>
              My approach is rooted in the understanding that research should
              serve those most affected by the systems we study. I'm interested
              in work that doesn't just describe inequality, but actively
              contributes to dismantling it.
            </p>
          </div>
        </div>
      </section>

      {/* ── Teaching Section ── */}
      <section
        id="teaching"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30"
      >
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl sm:text-5xl font-bold text-foreground mb-8"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Teaching
          </h2>
          <div className="space-y-6 text-lg text-foreground leading-relaxed">
            <p>
              My teaching philosophy is rooted in the transformative pedagogies
              of <strong>bell hooks</strong> and <strong>Paulo Freire</strong>.
              I see education as a practice of freedom — a space where students
              bring their full selves: their experiences, questions, and
              struggles. Together, we critically examine the systems that shape
              our lives and imagine alternatives that move us toward justice.
            </p>
            <p>
              Learning in my classroom isn't about depositing information into
              passive students; it's about cultivating critical consciousness. I
              structure courses around problem-posing rather than
              problem-solving, asking students not <em>what</em> to think but{" "}
              <em>how</em> to think about power, history, and possibility.
            </p>
            <p>
              Drawing from Freire's concept of <em>conscientização</em>, I
              encourage students to interrogate how power operates, whose
              interests are served by existing arrangements, and what
              possibilities exist for transformation. We treat knowledge as
              something co-created, not consumed.
            </p>
            <p>
              I created <strong>The Sociological 10th Step</strong> — a
              reflexivity tool that helps students integrate newly learned
              sociological concepts and theories into their own lives. I provide
              bilingual (English/Spanish) office hours and scaffolded assignment
              support, and consistently receive strong feedback on clarity and
              inclusivity of instruction.
            </p>

            <div className="mt-8 bg-muted/50 border border-border rounded-lg p-8">
              <h3
                className="text-xl font-semibold text-foreground mb-4"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Courses Taught — San Diego State University
              </h3>
              <ul className="space-y-3 text-foreground">
                {[
                  {
                    term: "Spring 2026",
                    course: "SOC 101 — Introductory Sociology (discussion section)",
                  },
                  {
                    term: "Fall 2025",
                    course:
                      "SOC 101 — Introductory Sociology; SOC 101/SOC 296 — Community Engagement Lab (two linked sections, ~25 students each)",
                  },
                  {
                    term: "AY 2024–2025",
                    course:
                      "SOC 101 — Introductory Sociology, Instructor of Record (3 sections, 82 students)",
                  },
                ].map((item) => (
                  <li key={item.term} className="flex flex-col sm:flex-row sm:gap-4">
                    <span className="text-muted-foreground font-medium min-w-[120px]">
                      {item.term}
                    </span>
                    <span>{item.course}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 bg-muted/50 border border-border rounded-lg p-8">
              <h3
                className="text-xl font-semibold text-foreground mb-4"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Selected Guest Lectures
              </h3>
              <ul className="space-y-3 text-foreground">
                {[
                  {
                    context: "SOC 101, SDSU (Oct 2025)",
                    title:
                      '"The Invisible Curriculum: How Public Schools Reproduce American Sacred Nationalism"',
                  },
                  {
                    context: "SOC 101, SDSU (Sept 2025)",
                    title:
                      '"Your Life as Data: Autoethnography, Standpoint Epistemology, and Carnal Knowledge"',
                  },
                  {
                    context: "Women, Gender & Sexuality Studies, CSUSM (Mar 2024)",
                    title:
                      '"Incarceration and LGBTQIA+ Experiences from a Gay Man\'s Perspective"',
                  },
                ].map((item) => (
                  <li key={item.context} className="flex flex-col sm:flex-row sm:gap-4">
                    <span className="text-muted-foreground font-medium min-w-[200px]">
                      {item.context}
                    </span>
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p>
              My own experience of incarceration and reentry shapes how I teach.
              I know what it means to be written off by institutions, to be told
              you don't belong in spaces of learning or power. That experience
              grounds my commitment to ensuring that all students — especially
              those historically marginalized — are recognized as knowers,
              thinkers, and agents of change.
            </p>
          </div>
        </div>
      </section>

      {/* ── Writing Section ── */}
      <section id="writing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl sm:text-5xl font-bold text-foreground mb-8"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Writing
          </h2>
          <div className="space-y-6 text-lg text-foreground leading-relaxed">
            <p>
              My writing bridges academic scholarship and public engagement,
              translating complex sociological analysis into accessible prose
              that speaks to a wide range of audiences. I write for scholars and
              organizers, practitioners and citizens — anyone working to
              understand and challenge systems of power.
            </p>
            <p>
              Whether for academic journals or public forums, my goal is the
              same: to make visible the systems that shape our lives, to ask
              hard questions about power and belonging, and to move conversations
              toward more just and equitable arrangements.
            </p>

            {/* Book */}
            <div className="mt-8 bg-muted/50 border border-border rounded-lg p-8">
              <div className="flex items-start gap-4">
                <BookOpen className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div className="space-y-3">
                  <h3
                    className="text-2xl font-semibold text-foreground"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    Book
                  </h3>
                  <div>
                    <p className="font-semibold text-foreground">
                      The 12 Steps for the Rest of Us: Honesty, Responsibility,
                      and a Practical Path to Living in Alignment
                    </p>
                    <p className="text-muted-foreground text-base mt-1">
                      Dean T. Hall — Independently published, 2026
                    </p>
                    <p className="mt-3 text-foreground">
                      A reframing of the Twelve Steps as a universal moral
                      technology — not just for people in recovery, but for
                      anyone tired of repeating the same patterns. The book
                      argues that the Steps are a structured practice of
                      accountability, repair, and honest self-examination that
                      our culture desperately needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Publications */}
            <div className="mt-8 bg-muted/50 border border-border rounded-lg p-8">
              <div className="flex items-start gap-4">
                <FileText className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div className="space-y-4 w-full">
                  <h3
                    className="text-2xl font-semibold text-foreground"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    Academic Publications
                  </h3>
                  <ul className="space-y-4 text-foreground">
                    {[
                      {
                        citation:
                          'Hall, D. (2026). "Serving Hungry College Students: An Investigation into Barriers to CalFresh at a Hispanic-Serving University." Project Rebound Journal.',
                        status: "Published",
                      },
                      {
                        citation:
                          'Hall, D. (2026). "American Sacred Nationalism: Sacralized Violence and the Long Liturgy of Domination." Political Theology.',
                        status: "Under Review",
                      },
                      {
                        citation:
                          'Hall, D. (2026). "The Precautionary Principle of Dignity: Toward a Freirean Ethics for Human-AI Collaboration." AI & Society.',
                        status: "Under Review",
                      },
                    ].map((pub) => (
                      <li key={pub.citation} className="flex flex-col gap-1">
                        <p className="text-sm leading-relaxed">{pub.citation}</p>
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded-full w-fit ${
                            pub.status === "Published"
                              ? "bg-green-100 text-green-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {pub.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Despertar */}
            <div className="mt-8 bg-muted/50 border border-border rounded-lg p-8">
              <div className="flex items-start gap-4">
                <BookOpen className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3
                      className="text-2xl font-semibold text-foreground"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      Despertar
                    </h3>
                    <span className="text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded bg-muted text-muted-foreground">
                      Album
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">Dean T. Hall — Sociological Concepts through Sonic Praxis</p>
                  <p className="text-foreground">
                    <em>Despertar</em> is a concept album that teaches core sociological
                    ideas through music — translating theory into lived sound. Each track
                    engages a distinct sociological concept, using sonic praxis as a
                    pedagogical tool to make abstract frameworks accessible, embodied,
                    and emotionally resonant. The album reflects Dean's commitment to
                    education as a practice of freedom and his belief that knowledge
                    should be felt, not just read.
                  </p>
                </div>
              </div>
            </div>

            {/* Substack */}
            <div className="mt-8 bg-muted/50 border border-border rounded-lg p-8">
              <div className="flex items-start gap-4">
                <ExternalLink className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div className="space-y-3">
                  <h3
                    className="text-2xl font-semibold text-foreground"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    Structure and Biography — Substack
                  </h3>
                  <p className="text-foreground">
                    My Substack newsletter connects the personal, the
                    structural, and the political. Recent essays include:{" "}
                    <em>
                      "Not With Theory, With Stone: American Sacred Nationalism,
                      Cultural Hegemony, and the Monument at the Center of
                      Everything"
                    </em>
                    ;{" "}
                    <em>
                      "God Outranks Everyone: What Pete Hegseth Just Told Us
                      About America"
                    </em>
                    ; and{" "}
                    <em>
                      "The Checklist and the Body: On Othering, Formation, and
                      What Happens Underneath."
                    </em>
                  </p>
                  <a
                    href="https://deanthall.substack.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent hover:underline font-medium"
                  >
                    Read on Substack <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CV Section ── */}
      <section id="cv" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl sm:text-5xl font-bold text-foreground mb-8"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Curriculum Vitae
          </h2>
          <div className="space-y-8 text-lg text-foreground leading-relaxed">

            {/* Education */}
            <div>
              <h3
                className="text-2xl font-semibold text-foreground mb-4 border-b border-border pb-2"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Education
              </h3>
              <ul className="space-y-4">
                {[
                  {
                    degree: "M.A. Sociology (expected May 2026)",
                    institution: "San Diego State University",
                    detail:
                      'Thesis: "Dismantling the Sacred Veil: American Sacred Nationalism as America\'s Embedded Worldview" — GPA 3.96',
                  },
                  {
                    degree: "B.A. Social Sciences (Dec 2023)",
                    institution: "California State University San Marcos",
                    detail:
                      "Psychology (primary) | Communications & Political Science (secondary) — First in family to graduate from college",
                  },
                ].map((ed) => (
                  <li key={ed.degree} className="flex flex-col gap-1">
                    <span className="font-semibold">{ed.degree}</span>
                    <span className="text-muted-foreground">{ed.institution}</span>
                    <span className="text-base">{ed.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div>
              <h3
                className="text-2xl font-semibold text-foreground mb-4 border-b border-border pb-2"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Skills &amp; Methods
              </h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  {
                    category: "Quantitative Methods",
                    items: "OLS, Logistic, Factor & Cluster Analysis (R, Stata)",
                  },
                  {
                    category: "Qualitative Methods",
                    items: "Thematic Coding, Grounded Theory (MAXQDA, NVivo)",
                  },
                  {
                    category: "Mixed Methods",
                    items: "Survey design, cognitive interviewing, critical-theory analysis",
                  },
                  {
                    category: "Technical",
                    items: "Python, JavaScript/React, SQL, Supabase, Firebase, Git/GitHub",
                  },
                  {
                    category: "Languages",
                    items: "English (native), Spanish (professional fluency)",
                  },
                  {
                    category: "Public Engagement",
                    items: "Bilingual content creation, public speaking, op-ed writing",
                  },
                ].map((skill) => (
                  <div key={skill.category}>
                    <p className="font-semibold text-base">{skill.category}</p>
                    <p className="text-muted-foreground text-base">{skill.items}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Affiliations */}
            <div>
              <h3
                className="text-2xl font-semibold text-foreground mb-4 border-b border-border pb-2"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Professional Affiliations
              </h3>
              <ul className="space-y-2 text-foreground">
                <li>American Sociological Association</li>
                <li>Pacific Sociological Association</li>
                <li>Project Rebound Fellow</li>
              </ul>
            </div>

            {/* Download */}
            <div className="mt-8 bg-muted/50 border border-border rounded-lg p-8">
              <div className="flex items-start gap-4">
                <FileText className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div className="flex-1 space-y-4">
                  <h3
                    className="text-2xl font-semibold text-foreground"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    Full CV
                  </h3>
                  <p className="text-muted-foreground">
                    Download the current version of my CV as a PDF.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row gap-3">
                    <a
                      href={CV_PDF_URL}
                      download="DeanHall_CV.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button size="lg" className="text-base px-6 py-4 w-full sm:w-auto">
                        <Download className="w-5 h-5 mr-2" />
                        Download CV (PDF)
                      </Button>
                    </a>
                    <a
                      href={CV_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" size="lg" className="text-base px-6 py-4 w-full sm:w-auto">
                        <ExternalLink className="w-5 h-5 mr-2" />
                        View CV
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Speaking & Engagement Section ── */}
      <section id="speaking" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl sm:text-5xl font-bold text-foreground mb-8"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Speaking &amp; Engagement
          </h2>
          <div className="space-y-6 text-lg text-foreground leading-relaxed">
            <p>
              I speak to diverse audiences — from academic conferences to
              community forums — about the systems that shape belonging,
              exclusion, and power in American life. My talks cut through
              abstraction to address the concrete ways belief systems operate in
              policy, institutions, and everyday interactions.
            </p>
            <p>
              Whether I'm addressing scholars, practitioners, or community
              members, my approach stays the same: direct, grounded, and focused
              on actionable insight. I don't perform complexity; I invite
              understanding. My presentations balance clarity with rigor,
              offering analysis rooted in both research and lived experience.
            </p>

            <div className="my-8 bg-muted/50 border border-border rounded-lg p-8">
              <h3
                className="text-xl font-semibold text-foreground mb-4"
                style={{ fontFamily: "Georgia, serif" }}
              >
                My speaking engagements often explore:
              </h3>
              <ul className="space-y-2 text-foreground">
                {[
                  "American Sacred Nationalism as an embedded 400-year worldview",
                  "Systemic exclusion, mass incarceration, and reentry",
                  "Race, religion, and political belonging in America",
                  "Election conspiracism and the erosion of democratic trust",
                  "AI ethics and the Precautionary Principle of Dignity",
                  "Building democratic trust and inclusive institutions",
                ].map((topic) => (
                  <li key={topic} className="flex items-start">
                    <span className="mr-3 text-accent font-bold">—</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 bg-muted/50 border border-border rounded-lg p-8">
              <h3
                className="text-xl font-semibold text-foreground mb-4"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Recent Conference Presentations
              </h3>
              <ul className="space-y-4 text-foreground">
                {[
                  {
                    event: "Dignified Learning Projects — 8th Annual Praxis in Education Conference, SDSU (Mar 2026)",
                    title:
                      '"Dismantling the Sacred Veil: Why American Sacred Nationalism Is Not a Movement, But an Atmosphere"',
                  },
                  {
                    event: "Student Research Symposium, SDSU (Feb 2026)",
                    title:
                      '"The Precautionary Principle of Dignity: Towards a Freirean Ethic for Human-AI Collaboration"',
                  },
                  {
                    event: "Project Rebound Research Lab Conference, Long Beach (Aug 2025)",
                    title:
                      '"Sacralized Violence: How American Sacred Nationalism Became America\'s Long Liturgy"',
                  },
                  {
                    event: "Pacific Sociological Association, San Francisco (Mar 2025)",
                    title:
                      '"Belief in Election Conspiracies: The Interplay of Evangelical Identity and Alienation in Democratic Trust"',
                  },
                  {
                    event: "Pacific Sociological Association, San Diego (Mar 2024)",
                    title:
                      '"Serving Hungry Students: Barriers to CalFresh Enrollment at a Hispanic-Serving Institution"',
                  },
                ].map((pres) => (
                  <li key={pres.event} className="flex flex-col gap-1">
                    <span className="text-muted-foreground text-base font-medium">
                      {pres.event}
                    </span>
                    <span className="text-base">{pres.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p>
              I bring the same energy to public dialogue that I bring to
              teaching — calm, purposeful, and committed to honest engagement. I
              create space for difficult conversations and invite audiences to
              think critically about systems we often take for granted.
            </p>
          </div>
        </div>
      </section>

      {/* ── Press & Media Section ── */}
      <section id="press" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl sm:text-5xl font-bold text-foreground mb-4"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Press &amp; Media
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            For media inquiries, interview requests, or press materials, please use the contact form below or email{" "}
            <a href="mailto:dean@deanthall.com" className="text-accent hover:underline">dean@deanthall.com</a>.
          </p>
          <div className="space-y-6">
            {PRESS_ITEMS.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-background border border-border rounded-lg p-6 hover:border-foreground/30 hover:shadow-md transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded bg-muted text-muted-foreground">
                      {item.type}
                    </span>
                    <span className="text-sm font-medium text-foreground">{item.outlet}</span>
                  </div>
                  <span className="text-sm text-muted-foreground flex-shrink-0">{item.date}</span>
                </div>
                <h3
                  className="text-xl font-semibold text-foreground mb-2 group-hover:underline"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed">{item.description}</p>
                <div className="mt-3 flex items-center gap-1 text-sm text-accent font-medium">
                  <ExternalLink size={14} />
                  <span>Read more</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Connect Section ── */}
      <section
        id="connect"
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl sm:text-5xl font-bold text-foreground mb-8"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Let's Connect
          </h2>
          <div className="space-y-6 text-lg text-foreground leading-relaxed">
            <p>
              I'm interested in connecting with people and organizations working
              toward systems that are less exclusionary and more just, honest,
              and human.
            </p>
            <p>
              Whether you're engaged in research, organizing, policy work, or
              building tools and platforms that serve marginalized communities,
              I'd welcome the conversation. I'm particularly interested in
              collaborations that bridge different forms of expertise and center
              the voices of those most affected by systemic inequality.
            </p>
            <p>
              If you're working on projects that challenge existing power
              structures, create space for honest dialogue about difficult
              topics, or develop practical solutions to systemic problems, let's
              talk.
            </p>

            {/* Contact Form */}
            <div className="pt-8">
              <div className="bg-muted/50 border border-border rounded-lg p-8 space-y-6">
                <h3
                  className="text-2xl font-semibold text-foreground"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Send a Message
                </h3>
                <p className="text-muted-foreground">
                  Reach out to discuss collaboration, speaking engagements, research partnerships, or media inquiries.
                </p>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">
                        Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleFormChange}
                        onBlur={handleBlur}
                        placeholder="Your full name"
                        className={`w-full rounded-md border px-3 py-2 text-base text-foreground placeholder:text-muted-foreground bg-background focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
                          formErrors.name ? "border-destructive focus:ring-destructive/30" : "border-input"
                        }`}
                      />
                      {formErrors.name && (
                        <p className="text-sm text-destructive mt-1">{formErrors.name}</p>
                      )}
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="email" className="text-sm font-medium text-foreground">
                        Email <span className="text-accent">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleFormChange}
                        onBlur={handleBlur}
                        placeholder="your@email.com"
                        className={`w-full rounded-md border px-3 py-2 text-base text-foreground placeholder:text-muted-foreground bg-background focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
                          formErrors.email ? "border-destructive focus:ring-destructive/30" : "border-input"
                        }`}
                      />
                      {formErrors.email && (
                        <p className="text-sm text-destructive mt-1">{formErrors.email}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="subject" className="text-sm font-medium text-foreground">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleFormChange}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Speaking Engagement">Speaking Engagement</option>
                      <option value="Research Collaboration">Research Collaboration</option>
                      <option value="Media / Press">Media / Press</option>
                      <option value="Teaching / Academic">Teaching / Academic</option>
                      <option value="CogniMap / Alumbra">CogniMap / Alumbra</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">
                      Message <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleFormChange}
                      onBlur={handleBlur}
                      placeholder="Tell me about your project, question, or inquiry..."
                      className={`w-full rounded-md border px-3 py-2 text-base text-foreground placeholder:text-muted-foreground bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none transition-colors ${
                        formErrors.message ? "border-destructive focus:ring-destructive/30" : "border-input"
                      }`}
                    />
                    {formErrors.message && (
                      <p className="text-sm text-destructive mt-1">{formErrors.message}</p>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
                    <Button
                      type="submit"
                      size="lg"
                      disabled={formSending}
                      className="text-base px-8 py-4"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      {formSending ? "Opening email..." : "Send Message"}
                    </Button>
                    <p className="text-sm text-muted-foreground">
                      Or email directly:{" "}
                      <a href="mailto:dean@deanthall.com" className="text-accent hover:underline">
                        dean@deanthall.com
                      </a>
                    </p>
                  </div>
                </form>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <a
                href="https://deanthall.substack.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg" className="text-base px-6 py-4 w-full sm:w-auto">
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Substack
                </Button>
              </a>
              <a
                href="https://www.linkedin.com/in/deanthallsd"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg" className="text-base px-6 py-4 w-full sm:w-auto">
                  <ExternalLink className="w-5 h-5 mr-2" />
                  LinkedIn
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>Dean T. Hall</h3>
              <p className="text-sm text-muted-foreground">Sociologist. Writer. Founder.</p>
              <p className="text-sm text-muted-foreground">Escondido, CA</p>
              <a href="mailto:dean@deanthall.com" className="text-sm text-accent hover:underline block">
                dean@deanthall.com
              </a>
            </div>
            {/* Site Links */}
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">Site</h3>
              {["about", "work", "teaching", "writing", "cv", "speaking", "press", "connect"].map((s) => (
                <button
                  key={s}
                  onClick={() => scrollToSection(s)}
                  className="block text-sm text-muted-foreground hover:text-foreground transition-colors capitalize"
                >
                  {s}
                </button>
              ))}
            </div>
            {/* Projects & Social */}
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">Projects</h3>
              <a href="https://cognimap.org" target="_blank" rel="noopener noreferrer" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">CogniMap → cognimap.org</a>
              <a href="https://alumbra.app" target="_blank" rel="noopener noreferrer" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Alumbra → alumbra.app</a>
              <div className="pt-2">
                <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider mb-2">Follow</h3>
                <a href="https://deanthall.substack.com" target="_blank" rel="noopener noreferrer" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Substack</a>
                <a href="https://www.linkedin.com/in/deanthallsd" target="_blank" rel="noopener noreferrer" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
                <a href="https://sdsu.academia.edu/DeanHall" target="_blank" rel="noopener noreferrer" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Academia.edu</a>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-6 text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Dean T. Hall. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
