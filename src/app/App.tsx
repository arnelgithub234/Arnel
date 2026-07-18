import { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, ChevronDown, Send, Menu, X } from "lucide-react";

const skills = {
  "Front-End": ["Vue.js", "Quasar", "React.js", "HTML", "CSS", "JavaScript"],
  "Back-End / APIs": ["PHP", "Python", "Node.js", "Express.js", "JSON Server"],
  "Hardware & IoT": ["Arduino", "Electronics Integration", "IoT", "Robotics"],
  "Tools & Languages": ["Git", "GitLab", "Axios", "Unity", "C++", "C#", "Java", "Rust", "Go"],
};

const projects = [
  {
    title: "Campus Eats",
    subtitle: "Progressive Web Application",
    description:
      "A PWA for campus food ordering and digital payment management. Led research and development, designed mobile-first interfaces, and implemented the full MERN stack solution from concept to production-ready delivery.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "PWA"],
    year: "2024–2025",
    role: "Lead Researcher & Front-End Developer",
    link: "https://campus-eats-iota.vercel.app/",
    highlight: true,
  },
  {
    title: "Vue.js Client UI",
    subtitle: "Front-End Internship Project",
    description:
      "Dynamic and responsive UI components built for client-facing applications using Vue.js and Quasar. Integrated Axios for efficient API communication and real-time data handling with JSON Server.",
    tags: ["Vue.js", "Quasar", "Axios", "JSON Server", "GitLab"],
    year: "2024",
    role: "Front-End Developer Intern",
    highlight: false,
  },
  {
    title: "Linguistic Dataset Tooling",
    subtitle: "AI Data Annotation",
    description:
      "Contributed to Pangasinan, Filipino, and Philippine English linguistic AI projects. Performed transcription, annotation, quality assurance, and ensured datasets met standards for AI model development.",
    tags: ["NLP", "Data Annotation", "Quality Assurance", "AI"],
    year: "2026",
    role: "Linguistic Data Contributor",
    highlight: false,
  },
  {
    title: "Weather App + Day Planner",
    subtitle: "Full-Stack Web Application",
    description:
      "A full-stack weather and planning app that combines daily and weekly forecasts with task scheduling, alerts, and priority-based planning using Laravel, React, and MySQL.",
    tags: ["Laravel", "React", "MySQL", "OpenWeatherMap", "Axios"],
    year: "2026",
    role: "Full-Stack Developer",
    link: "https://github.com/arnelgithub234/weather_app",
    highlight: true,
  },
];

const experience = [
  {
    company: "Mercor",
    role: "Gameplay Data Collection Associate",
    period: "Jan 2026 – Jun 2026",
    type: "Remote · Freelance",
    points: [
      "Conducted structured gameplay sessions for AI training data collection.",
      "Ensured recording quality — stable FPS, correct settings — before submission.",
      "Uploaded recordings and metadata to designated storage platforms.",
    ],
  },
  {
    company: "SigmaAI",
    role: "Linguistic Data Contributor",
    period: "Jan 2026 – Jun 2026",
    type: "Remote · Contract",
    points: [
      "Contributed to Pangasinan, Filipino, and Philippine English NLP projects.",
      "Reviewed and validated text for accuracy, consistency, and compliance.",
      "Performed QA to ensure datasets met AI model development standards.",
    ],
  },
  {
    company: "Pixel8 Web Solutions & Consultancy Inc",
    role: "Front-End Web Developer Intern",
    period: "May 2024 – Jun 2024",
    type: "Remote · Legazpi City, Albay",
    points: [
      "Built dynamic UI components using Vue.js and Quasar for client applications.",
      "Integrated Quasar with Axios for efficient API communication.",
      "Collaborated via GitLab in a cross-functional team environment.",
    ],
  },
];

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }}
      className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-200"
    >
      {children}
    </a>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-12">
      <span className="w-8 h-px bg-accent" />
      <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent">{children}</span>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", message: "" });
  }

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); document.querySelector("#hero")?.scrollIntoView({ behavior: "smooth" }); }}
            className="font-mono text-xs tracking-[0.25em] uppercase text-foreground hover:text-accent transition-colors"
          >
            APB
          </a>
          <div className="hidden md:flex items-center gap-10">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#experience">Experience</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </div>
          <button
            className="md:hidden text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-background border-b border-border px-6 py-4 flex flex-col gap-4">
            {["#about", "#experience", "#projects", "#contact"].map((href) => (
              <a
                key={href}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-sm tracking-widest uppercase text-muted-foreground"
              >
                {href.replace("#", "")}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="hero" className="min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1fr_auto] gap-8 items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent mb-6">
              Front-End Web Developer
            </p>
            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] tracking-tight mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Arnel Patrick
              <br />
              <em className="not-italic text-muted-foreground">Bernardo</em>
            </h1>
            <p className="max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed font-light mb-10">
              Computer Engineering graduate building responsive, user-centric web applications.
              Based in Mandaluyong City, Philippines.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm tracking-wider uppercase hover:bg-accent transition-colors duration-200"
              >
                View Projects <ExternalLink size={14} />
              </button>
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 border border-border px-6 py-3 text-sm tracking-wider uppercase hover:border-foreground transition-colors duration-200"
              >
                Get in Touch
              </button>
            </div>
          </div>
          <div className="hidden lg:block text-right pb-2">
            <div className="inline-flex flex-col gap-1 text-right">
              <span className="font-mono text-xs text-muted-foreground tracking-wider">BS Computer Engineering</span>
              <span className="font-mono text-xs text-muted-foreground tracking-wider">PHINMA-University of Pangasinan</span>
              <span className="font-mono text-xs text-muted-foreground tracking-wider">Graduated April 2025</span>
            </div>
          </div>
        </div>
        <div className="mt-20 flex items-center gap-3 text-muted-foreground">
          <ChevronDown size={16} className="animate-bounce" />
          <span className="font-mono text-xs tracking-widest uppercase">Scroll to explore</span>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 bg-card">
        <div className="max-w-6xl mx-auto">
          <SectionLabel>About Me</SectionLabel>
          <div className="grid md:grid-cols-[2fr_1fr] gap-16 items-start">
            <div>
              <h2
                className="text-3xl md:text-4xl font-semibold mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Building things for the web,<br />
                <em style={{ fontFamily: "'Playfair Display', serif" }}>with care.</em>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed font-light">
                <p>
                  I am a Front-End Web Developer and Computer Engineering graduate with hands-on experience
                  building responsive, user-centric web applications. My work spans from crafting polished
                  interfaces to leading full-stack academic projects.
                </p>
                <p>
                  As the lead researcher for our thesis project — Campus Eats, a Progressive Web App for campus food
                  ordering — I managed planning, documentation, testing, and team coordination, delivering
                  a production-ready system using the MERN stack.
                </p>
                <p>
                  I thrive in collaborative, version-controlled environments and bring strong communication,
                  methodological problem-solving, and creative thinking to every project.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Filipino", "English"].map((lang) => (
                  <span key={lang} className="font-mono text-xs px-3 py-1.5 bg-secondary border border-border text-secondary-foreground tracking-wider">
                    {lang}
                  </span>
                ))}
                <span className="font-mono text-xs px-3 py-1.5 bg-secondary border border-border text-secondary-foreground tracking-wider">
                  Civil Service Professional
                </span>
              </div>
            </div>
            <div className="space-y-6">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <h4 className="font-mono text-xs tracking-widest uppercase text-accent mb-3">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono text-xs px-2.5 py-1 bg-background border border-border text-foreground hover:border-accent hover:text-accent transition-colors duration-150"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionLabel>Experience</SectionLabel>
          <div className="space-y-0">
            {experience.map((job, i) => (
              <div
                key={i}
                className="grid md:grid-cols-[200px_1fr] gap-6 py-10 border-b border-border last:border-0 group"
              >
                <div>
                  <p className="font-mono text-xs text-muted-foreground tracking-wider leading-relaxed">{job.period}</p>
                  <p className="font-mono text-xs text-muted-foreground tracking-wider mt-1">{job.type}</p>
                </div>
                <div>
                  <div className="flex items-start justify-between mb-1">
                    <h3
                      className="text-xl font-semibold group-hover:text-accent transition-colors duration-200"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {job.role}
                    </h3>
                  </div>
                  <p className="font-mono text-xs tracking-widest uppercase text-accent mb-4">{job.company}</p>
                  <ul className="space-y-1.5">
                    {job.points.map((pt, j) => (
                      <li key={j} className="text-muted-foreground text-sm font-light leading-relaxed flex gap-2">
                        <span className="text-accent mt-1.5 shrink-0">—</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="mt-16">
            <SectionLabel>Education</SectionLabel>
            <div className="grid md:grid-cols-[200px_1fr] gap-6 py-10 border-t border-border">
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-wider">April 2025</p>
                <p className="font-mono text-xs text-muted-foreground tracking-wider mt-1">Dagupan City, Pangasinan</p>
              </div>
              <div>
                <h3
                  className="text-xl font-semibold mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Bachelor of Science in Computer Engineering
                </h3>
                <p className="font-mono text-xs tracking-widest uppercase text-accent mb-4">
                  PHINMA — University of Pangasinan
                </p>
                <p className="text-muted-foreground text-sm font-light leading-relaxed mb-4">
                  Major in Embedded Systems. Specialized in Progressive Web Application development.
                  Recognized as Best On-The-Job Trainee and led the Thesis research for Campus Eats.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Best Software Design — PWA Specialization", "Best On-The-Job Trainee", "Thesis Lead Researcher"].map((award) => (
                    <span key={award} className="font-mono text-xs px-2.5 py-1 bg-card border border-border text-muted-foreground">
                      {award}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 bg-card">
        <div className="max-w-6xl mx-auto">
          <SectionLabel>Projects</SectionLabel>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {projects.map((project, i) => {
              const cardContent = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-mono text-xs tracking-widest uppercase text-accent mb-1">{project.year}</p>
                      <h3
                        className="text-xl font-semibold leading-tight group-hover:text-accent transition-colors duration-200"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">{project.subtitle}</p>
                    </div>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors shrink-0 mt-1" />
                  </div>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed flex-1">{project.description}</p>
                  <div>
                    <p className="font-mono text-xs text-muted-foreground tracking-wider mb-2">{project.role}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="font-mono text-xs px-2 py-0.5 bg-secondary/70 border border-border text-secondary-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              );

              return project.link ? (
                <a
                  key={i}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-card p-8 flex flex-col gap-4 group hover:bg-background transition-colors duration-200 shadow-sm hover:shadow-md ${project.highlight ? "md:col-span-2 lg:col-span-2" : ""}`}
                >
                  {cardContent}
                </a>
              ) : (
                <div
                  key={i}
                  className={`bg-card p-8 flex flex-col gap-4 group hover:bg-background transition-colors duration-200 shadow-sm hover:shadow-md ${project.highlight ? "md:col-span-2 lg:col-span-2" : ""}`}
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionLabel>Contact</SectionLabel>
          <div className="grid md:grid-cols-[1fr_1.2fr] gap-16 items-start">
            <div>
              <h2
                className="text-3xl md:text-4xl font-semibold mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {"Let's work"}<br />
                <em style={{ fontFamily: "'Playfair Display', serif" }}>together.</em>
              </h2>
              <p className="text-muted-foreground font-light leading-relaxed mb-10">
                I am open to front-end developer roles, freelance projects, and collaborations.
                Feel free to reach out — I respond promptly.
              </p>
              <div className="space-y-4">
                <a
                  href="mailto:arnelbernardo00@gmail.com"
                  className="flex items-center gap-3 text-sm group"
                >
                  <span className="w-8 h-8 bg-secondary border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-colors">
                    <Mail size={14} className="group-hover:text-accent-foreground transition-colors" />
                  </span>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors">arnelbernardo00@gmail.com</span>
                </a>
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-8 h-8 bg-secondary border border-border flex items-center justify-center">
                    <Phone size={14} />
                  </span>
                  <span className="text-muted-foreground">+63 995 551 3462</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-8 h-8 bg-secondary border border-border flex items-center justify-center">
                    <MapPin size={14} />
                  </span>
                  <span className="text-muted-foreground">Mandaluyong City, Philippines</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {submitted && (
                <div className="bg-accent/10 border border-accent/30 text-accent font-mono text-xs tracking-wider px-4 py-3">
                  Message sent — I will be in touch soon.
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-xs tracking-widest uppercase text-muted-foreground block mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-input-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs tracking-widest uppercase text-muted-foreground block mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-input-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="font-mono text-xs tracking-widest uppercase text-muted-foreground block mb-2">Message</label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-input-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 text-sm tracking-wider uppercase hover:bg-accent transition-colors duration-200"
              >
                Send Message <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted-foreground tracking-wider">
            © 2025 Arnel Patrick D. Bernardo
          </p>
          <p className="font-mono text-xs text-muted-foreground tracking-wider">
            Front-End Web Developer · Mandaluyong City, Philippines
          </p>
        </div>
      </footer>
    </div>
  );
}
