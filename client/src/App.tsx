import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, BookOpen, FileText, Download, ExternalLink } from "lucide-react";

const deanHallPhoto = "/manus-storage/public/WarmLibraryPortraitofaSmilingMan_7599743a.png";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "research", "publications", "writing", "teaching", "cv", "connect"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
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
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button onClick={() => scrollToSection("home")} className="text-xl font-bold text-foreground hover:text-accent-foreground transition-colors">
              Dean T. Hall
            </button>

            <div className="hidden md:flex space-x-8">
              {[
                { id: "about", label: "About" },
                { id: "research", label: "Research" },
                { id: "publications", label: "Publications" },
                { id: "writing", label: "Writing" },
                { id: "teaching", label: "Teaching" },
                { id: "cv", label: "CV" },
                { id: "connect", label: "Connect" },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === item.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-foreground">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              {[
                { id: "about", label: "About" },
                { id: "research", label: "Research" },
                { id: "publications", label: "Publications" },
                { id: "writing", label: "Writing" },
                { id: "teaching", label: "Teaching" },
                { id: "cv", label: "CV" },
                { id: "connect", label: "Connect" },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 order-2 md:order-1">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">Dean T. Hall</h1>
              <p className="text-2xl sm:text-3xl text-muted-foreground font-light">Sociologist of power, recognition, and social formation.</p>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed italic">
                American Sacred Nationalism · Critical Pedagogy · AI &amp; Society
              </p>
              <p className="text-lg sm:text-xl text-foreground leading-relaxed">
                I study how social orders determine who and what becomes recognizable, legitimate, sacred, deviant, or disposable. My research follows those questions across religion, nationalism, punishment, democratic life, and technology.
              </p>
              <div className="pt-4">
                <Button onClick={() => scrollToSection("research")} size="lg" className="text-lg px-8 py-6">Explore the Work</Button>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="relative">
                <img src={deanHallPhoto} alt="Dean T. Hall" className="w-full max-w-md mx-auto rounded-lg shadow-2xl" />
              </div>
            </div>
          </div>

          <button onClick={() => scrollToSection("about")} className="mt-16 mx-auto block text-muted-foreground hover:text-foreground transition-colors animate-bounce">
            <ChevronDown size={32} />
          </button>
        </div>
      </section>

      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-8">About</h2>
          <div className="space-y-6 text-lg text-foreground leading-relaxed">
            <p>
              Dean Thomas Hall is a sociologist whose work examines power, recognition, nationalism, inequality, and the social consequences of emerging technologies. He earned his M.A. in Sociology from San Diego State University, where his thesis developed the concept of American Sacred Nationalism to examine the historical and cultural processes through which nationalism, religion, and social hierarchy become mutually reinforcing. His current research extends this work into questions of recognition, human–AI collaboration, and emergent sociality.
            </p>
            <p>
              Hall is an Adjunct Professor of Sociology at National University and a 2026–2027 San Diego and Imperial Counties Community College Association Regional Fellow assigned to Palomar College, with the fellowship housed through San Diego State University. He has also taught sociology at SDSU. His scholarship is informed by his experience as a formerly incarcerated scholar and by a commitment to understanding how institutions produce exclusion, whose knowledge is recognized, and how those processes might be transformed.
            </p>
          </div>
        </div>
      </section>

      <section id="research" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Research Program</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl">
            I study how power becomes ordinary: how institutions, stories, moral vocabularies, and technologies organize recognition, belonging, and legitimacy.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-muted/50 border border-border rounded-lg p-8 space-y-4">
              <div className="text-sm font-semibold text-primary uppercase tracking-wide">Research Area</div>
              <h3 className="text-2xl font-bold text-foreground">Sacred Nation &amp; Political Formation</h3>
              <p className="text-sm text-muted-foreground italic">American Sacred Nationalism, Christian nationalism, race, religion, and political legitimacy.</p>
              <p className="text-foreground">
                American Sacred Nationalism examines how national authority, hierarchy, and belonging become sacralized in American political life. It traces the historical and cultural processes through which nationalism, religion, and social hierarchy become mutually reinforcing.
              </p>
              <p className="text-sm text-muted-foreground">Book proposal under review at Springer Nature.</p>
            </div>

            <div className="bg-muted/50 border border-border rounded-lg p-8 space-y-4">
              <div className="text-sm font-semibold text-primary uppercase tracking-wide">Research Area</div>
              <h3 className="text-2xl font-bold text-foreground">Recognition, Dignity &amp; Social Sorting</h3>
              <p className="text-sm text-muted-foreground italic">How institutions classify persons, distribute worth, and make inequality feel natural or deserved.</p>
              <p className="text-foreground">
                This work examines the institutional practices and moral vocabularies through which persons and groups are granted recognition, legitimacy, and belonging while others are rendered deviant, disposable, or outside the circle of concern.
              </p>
              <p className="text-sm text-muted-foreground">
                Includes <em>The Precautionary Principle of Dignity</em>, published in <a href="https://link.springer.com/article/10.1007%2Fs00146-026-03305-1?utm_medium=organic_social&utm_source=partner&utm_content=null&utm_term=null&utm_campaign=CONR_JRNLS_LYLT_GL_PJNL_06PJ3_ARTPROMTK" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary transition-colors"><em>AI &amp; Society</em></a>.
              </p>
            </div>

            <div className="bg-muted/50 border border-border rounded-lg p-8 space-y-4">
              <div className="text-sm font-semibold text-primary uppercase tracking-wide">Research Area</div>
              <h3 className="text-2xl font-bold text-foreground">Democratic Trust &amp; Political Alienation</h3>
              <p className="text-sm text-muted-foreground italic">Election conspiracism, grievance, evangelical identity, and the conditions of democratic legitimacy.</p>
              <p className="text-foreground">
                This research examines how political powerlessness, group grievance, and religious identity shape electoral distrust and the conditions under which democratic institutions are viewed as legitimate.
              </p>
              <p className="text-sm text-muted-foreground"><em>From Religious Identity to Perceived Dispossession</em> is under review.</p>
            </div>

            <div className="bg-muted/50 border border-border rounded-lg p-8 space-y-4">
              <div className="text-sm font-semibold text-primary uppercase tracking-wide">Research Area</div>
              <h3 className="text-2xl font-bold text-foreground">AI, Technology &amp; Human Dignity</h3>
              <p className="text-sm text-muted-foreground italic">Human-AI collaboration, critical pedagogy, and technical systems designed to preserve human agency.</p>
              <p className="text-foreground">
                The Species Line Research Program investigates the constitutive role of socialization in artificial intelligence and autonomous agency. It develops a theoretical and ethical framework through The Social Actor Orientation and an operational research framework through Engineering a Developing Social Actor. <strong>Stagecraft-AI</strong> is a human-centered multi-agent AI system designed to improve human-AI collaboration by bringing multiple structured perspectives into a single reasoning process. Rather than relying on one model response, Stagecraft organizes distinct AI roles and synthesizes their contributions while preserving human judgment and agency. Dean Hall is the founder of Stagecraft-AI. The underlying system is patent pending.
              </p>
              <p className="text-sm text-muted-foreground">CogniMap and Alumbra are earlier projects arising from related concerns with recognition, agency, dignity, social systems, and human-centered technology.</p>
            </div>
          </div>

          <div className="mt-12 p-8 border-l-4 border-primary bg-muted/20 rounded-r-lg">
            <p className="text-lg text-foreground leading-relaxed">
              These research areas are related strands of one research program, not separate brands. Together they examine how social orders produce recognition, legitimacy, belonging, exclusion, and particular kinds of subjects.
            </p>
          </div>
        </div>
      </section>

      <section id="publications" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-8">Publications & Manuscripts</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2"><FileText className="w-5 h-5 text-primary" />Selected Publications</h3>
              <div className="space-y-6">
                <div className="border-l-2 border-border pl-6 space-y-1">
                  <p className="text-foreground font-medium">"Serving Hungry College Students: An Investigation into Barriers to CalFresh at a Hispanic-Serving University"</p>
                  <p className="text-muted-foreground text-sm"><em>Project Rebound Journal</em> (2026)</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-6 space-y-1">
                  <p className="text-foreground font-medium">
                    <a href="https://link.springer.com/article/10.1007%2Fs00146-026-03305-1?utm_medium=organic_social&utm_source=partner&utm_content=null&utm_term=null&utm_campaign=CONR_JRNLS_LYLT_GL_PJNL_06PJ3_ARTPROMTK" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                      "The precautionary principle of dignity: toward a Freirean ethic of human–AI collaboration" <ExternalLink className="w-4 h-4 inline ml-1" />
                    </a>
                  </p>
                  <p className="text-muted-foreground text-sm"><em>AI &amp; SOCIETY</em> (published August 25, 2026)</p>
                </div>
                <div className="border-l-2 border-border pl-6 space-y-1">
                  <p className="text-foreground font-medium">
                    <a href="https://go.nature.com/4zHGcX6" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                      "Even Solo-Authored Papers Aren’t Really Solo" <ExternalLink className="w-4 h-4 inline ml-1" />
                    </a>
                  </p>
                  <p className="text-muted-foreground text-sm"><em>Springer Nature Research Communities</em>, Behind the Paper (August 27, 2026)</p>
                  <p className="text-muted-foreground text-sm">A feature on the intellectual development of the Precautionary Principle of Dignity, including its connections to Despertar, George Herbert Mead, Paulo Freire, and human–AI collaboration.</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2"><FileText className="w-5 h-5 text-primary" />Current Research / Manuscripts</h3>
              <div className="space-y-6">
                <div className="border-l-2 border-primary/50 pl-6 space-y-1">
                  <p className="text-foreground font-medium">"When the Worldview Exceeds the Index: American Sacred Nationalism and the Limits of Christian Nationalism Measurement"</p>
                  <p className="text-muted-foreground text-sm">Under review at <em>Critical Research on Religion</em></p>
                </div>
                <div className="border-l-2 border-primary/50 pl-6 space-y-1">
                  <p className="text-foreground font-medium">"The Algorithmic Generalized Other: Extending Mead's Theory of Self"</p>
                  <p className="text-muted-foreground text-sm">Under review</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-6 space-y-1">
                  <p className="text-foreground font-medium">"From Religious Identity to Perceived Dispossession: Political Powerlessness, Group Grievance, and Electoral Distrust in the 2020 ANES"</p>
                  <p className="text-muted-foreground text-sm">Under review</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-6 space-y-1">
                  <p className="text-foreground font-medium">"Despertar: A Sociological Album Suite"</p>
                  <p className="text-muted-foreground text-sm"><em>TRAILS</em> (under review, July 22, 2026)</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-6 space-y-1">
                  <p className="text-foreground font-medium">"Who Designed the Game? Artificial Intelligence and the Production of the Future It Predicts"</p>
                  <p className="text-muted-foreground text-sm">Under review at <em>Social Epistemology</em></p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2"><BookOpen className="w-5 h-5 text-primary" />Book Project</h3>
              <div className="border-l-2 border-primary/50 pl-6 space-y-2">
                <p className="text-foreground font-medium"><em>The Sacred Nation: Why "Christian Nationalism" Misnames America's Sacred Political Formation</em></p>
                <p className="text-muted-foreground text-sm">Proposal under review at Springer Nature</p>
                <p className="text-foreground text-sm mt-2">
                  A nine-chapter monograph developing American Sacred Nationalism as a four-century pedagogical regime. Traces the formation from colonial theology and the Doctrine of Discovery through law, schooling, civic ritual, sport, prosperity-gospel economics, media, and state violence.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2"><FileText className="w-5 h-5 text-primary" />Thesis</h3>
              <div className="border-l-2 border-primary/50 pl-6 space-y-1">
                <p className="text-foreground font-medium"><em>Dismantling the Sacred Veil: American Sacred Nationalism as America's Embedded Worldview</em></p>
                <p className="text-muted-foreground text-sm">M.A. Thesis, San Diego State University (2026)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="writing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Writing</h2>
          <p className="text-xl text-muted-foreground mb-8">Public scholarship through <strong className="text-foreground">Structure and Biography</strong>, my Substack newsletter.</p>
          <div className="space-y-6 text-lg text-foreground leading-relaxed">
            <p>
              I write to make sociological analysis available beyond the academy. <em>Structure and Biography</em> reads current events through the lens of American Sacred Nationalism, examining how Christian nationalism becomes American identity before anyone calls it politics. It is writing from inside that formation: naming the structures that shaped me, and tracing how they shape the country.
            </p>

            <div className="mt-8 bg-muted/50 border border-border rounded-lg p-8 space-y-6">
              <h3 className="text-xl font-semibold text-foreground">Recent Essays</h3>
              <div className="space-y-4">
                <div className="border-l-2 border-primary/50 pl-6">
                  <p className="text-foreground font-medium">"An AI apocalypse isn’t inevitable. Neither is AI safety."</p>
                  <p className="text-sm text-muted-foreground"><em>The Washington Post</em>, Letters to the Editor (September 14, 2026)</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-6">
                  <p className="text-foreground font-medium">"What We Owe to Uncertainty"</p>
                  <p className="text-sm text-muted-foreground"><em>Structure and Biography</em> (March 20, 2026)</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-6">
                  <a href="https://deanthall.substack.com/p/read-the-world" target="_blank" rel="noopener noreferrer" className="text-foreground font-medium hover:text-primary transition-colors">
                    "Read the World" <ExternalLink className="w-4 h-4 inline ml-1" />
                  </a>
                  <p className="text-sm text-muted-foreground">Formation and the Broken Relationships Left Along the Way</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-6">
                  <a href="https://deanthall.substack.com/p/recognition-the-conversation-i-didnt" target="_blank" rel="noopener noreferrer" className="text-foreground font-medium hover:text-primary transition-colors">
                    "Recognition: The Conversation I Didn't Know I Belonged To" <ExternalLink className="w-4 h-4 inline ml-1" />
                  </a>
                  <p className="text-sm text-muted-foreground">On Finding an Intellectual Home</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-6">
                  <a href="https://deanthall.substack.com/p/twenty-procedural-tools-senate-democrats" target="_blank" rel="noopener noreferrer" className="text-foreground font-medium hover:text-primary transition-colors">
                    "Twenty Procedural Tools Senate Democrats Have" <ExternalLink className="w-4 h-4 inline ml-1" />
                  </a>
                  <p className="text-sm text-muted-foreground">Used as Tactics, Never as Strategy</p>
                </div>
              </div>
              <div className="pt-4">
                <a href="https://deanthall.substack.com" target="_blank" rel="noopener noreferrer" className="inline-block">
                  <Button size="lg" className="text-base px-6 py-4"><ExternalLink className="w-5 h-5 mr-2" />Subscribe on Substack</Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="teaching" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-8">Teaching</h2>
          <div className="space-y-6 text-lg text-foreground leading-relaxed">
            <p>
              I currently teach sociology as an Adjunct Professor at National University. My recent teaching includes Sociology 101 and linked community-engagement sections, along with bilingual English-Spanish office hours and scaffolded assignment support.
            </p>
            <p>
              My teaching draws on the pedagogies of <strong>Paulo Freire</strong> and <strong> bell hooks</strong>. Education is not information transfer. It is a process of inquiry: developing the capacity to name the world, question one's own formation, and act collectively within the structures that shape our lives.
            </p>
            <p>
              I structure courses around problem-posing rather than problem-solving. Students are not asked what to think but how to examine power, history, and possibility. Drawing from Freire's concept of conscientization, I invite students to interrogate how systems of meaning transform historically contingent arrangements into seemingly natural realities.
            </p>
            <p>
              My own experience of incarceration and reentry shapes how I teach. I know what it means to be written off by institutions, to have your claim on recognition suspended. That experience grounds my commitment to ensuring that all students, especially those historically marginalized, are recognized as knowers, thinkers, and agents of change.
            </p>
            <p>
              Despertar, my eighteen-track concept album on sociological theory, is integrated into my teaching practice. It translates critical theory into accessible, affective, and dialogical form, reflecting a commitment to knowledge that is lived, shared, and connected to experience.
            </p>
          </div>
        </div>
      </section>

      <section id="cv" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-8">Curriculum Vitae</h2>
          <div className="space-y-6 text-lg text-foreground leading-relaxed">
            <div className="space-y-4"><h3 className="text-xl font-semibold text-foreground">Education</h3><p>M.A. Sociology, San Diego State University (August 2026)</p><p>B.A. Social Sciences, California State University San Marcos (December 2023), with primary study in Psychology and secondary study in Communications and Political Science</p></div>
            <div className="space-y-4"><h3 className="text-xl font-semibold text-foreground">Professional Appointments</h3><p>Adjunct Professor of Sociology, National University (October 2026–present)</p><p>2026–2027 San Diego and Imperial Counties Community College Association Regional Fellow, assigned to Palomar College; fellowship housed through San Diego State University.</p></div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Research Interests</h3>
              <p>Political sociology, sociology of religion, nationalism, power and recognition, social inequality, democratic trust, human–AI sociality, critical pedagogy, and sociology of knowledge</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Theoretical Foundations</h3>
              <p>Antonio Gramsci, Paulo Freire, Pierre Bourdieu, George Herbert Mead, W.E.B. Du Bois, Ida B. Wells, bell hooks, Frantz Fanon, Angela Davis, Loic Wacquant</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Research Experience</h3>
              <p>Species Line Research Program; graduate research at San Diego State University; Project Rebound Research Lab study of food insecurity and CalFresh barriers at Hispanic-Serving Institutions.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Presentations &amp; Public Engagement</h3>
              <p>Presented research at the Pacific Sociological Association Annual Conference, SDSU Student Research Symposium, the Dignified Learning Projects Praxis in Education Student Conference, and Project Rebound Research Lab conferences. Guest lectures have addressed human–AI interaction, design and human capacity, autoethnography, American Sacred Nationalism, and incarceration and LGBTQIA+ experience.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Innovation &amp; Community Technology</h3>
              <p>Founder and lead developer of Alumbra, CogniMap, and Stagecraft-AI. Research and development interests include multi-agent AI coordination, sociological theory, survey and mixed-methods research, Python, JavaScript, SQL, and human-centered technology.</p>
            </div>

            <div className="mt-8 bg-muted/50 border border-border rounded-lg p-8">
              <div className="flex items-start gap-4">
                <FileText className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div className="flex-1 space-y-4">
                  <h3 className="text-2xl font-semibold text-foreground">Full CV</h3>
                  <p className="text-muted-foreground">A complete curriculum vitae is available upon request.</p>
                  <div className="pt-4"><a href="mailto:dean@deanthall.com?subject=CV%20Request" className="inline-block"><Button size="lg" className="text-base px-6 py-4"><Download className="w-5 h-5 mr-2" />Request CV</Button></a></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="connect" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-8">Connect</h2>
          <div className="space-y-6 text-lg text-foreground leading-relaxed">
            <p>
              I am interested in connecting with scholars, organizers, educators, and practitioners working on questions of power, recognition, institutional exclusion, and human-centered technology. I welcome conversations about research collaboration, speaking engagements, and pedagogical partnerships.
            </p>
            <p>
              I am particularly interested in work that centers the voices of those most affected by systems of exclusion and takes seriously the social conditions that shape recognition, belonging, and legitimacy.
            </p>
            <div className="pt-8">
              <div className="bg-muted/50 border border-border rounded-lg p-8 space-y-4">
                <h3 className="text-2xl font-semibold text-foreground">Get in Touch</h3>
                <p className="text-muted-foreground">For collaboration, speaking, or research inquiries.</p>
                <div className="pt-4 flex flex-wrap gap-4"><a href="mailto:dean@deanthall.com" className="inline-block"><Button size="lg" className="text-lg px-8 py-6">Email Me</Button></a><a href="https://www.linkedin.com/in/deanthallsd" target="_blank" rel="noopener noreferrer" className="inline-block"><Button variant="outline" size="lg" className="text-lg px-8 py-6">LinkedIn</Button></a></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-2 text-muted-foreground">
            <p className="text-sm">Dean T. Hall</p>
            <p className="text-xs">Sociologist of power, recognition, and social formation.</p>
            <p className="text-xs mt-4">&copy; {new Date().getFullYear()} Dean T. Hall. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
