import React, { useEffect, useRef, useState } from "react";
import {
  Instagram,
  Mail,
  MessageCircle,
  ArrowUpRight,
  ArrowDown,
  GraduationCap,
  Phone,
  RotateCcw,
  Laptop2,
  Users,
  FileSpreadsheet,
  Video,
  Palette,
} from "lucide-react";
import "./index.css";;
import Profile from './assets/pfp.png';
import Profile2 from './assets/pfp2.png';

/* ============================================================
   EDIT YOUR CONTENT HERE — everything on the page pulls from
   this single object, so you never have to touch the layout
   code below to update your info.
   ============================================================ */
const CONTENT = {
  name: "Salina Siaboc",
  role: "Freelance Digital Marketing & Virtual Assistant",
  heroIntro:
    "I’m Salina, a dedicated and detail-oriented Virtual Assistant with a passion for helping businesses and individuals streamline their tasks and achieve their goals. With experience in administrative support, data entry, email management, and scheduling, I bring efficiency and organization to every project.",

  about: [
    "Hi, I'm Salina!",

    "I am a dedicated freelancer with experience in digital marketing, customer support, virtual assistance, social media management, lead generation, and administrative tasks.",

    "I enjoy helping entrepreneurs, startups, and businesses streamline their operations while creating meaningful experiences for their customers.",

    "My goal is to become a reliable long-term partner who delivers quality work, clear communication, and measurable results."
  ],

   
  aboutStats: [
    { label: "Years Experience", value: "2+" },
    { label: "Clients Served", value: "6+" },
   
  ],

  /* ---- MY JOURNEY -------------------------------------------------
     Each entry is one milestone in her career, shown in order on a
     timeline. Add/remove/reorder entries here — the layout handles
     the rest automatically.
  ------------------------------------------------------------------- */
  journey: [
    {
      icon: "grad",
      title: "Graduated with a National Certificate in Contact Center Services",
      bullets: [
        "Built foundational skills in communication, customer service, and professionalism",
      ],
    },
    {
      icon: "phone",
      title: "Customer Service Representative — Telco Account",
      bullets: [
        "Handled customer concerns, billing inquiries, and service issues",
        "Gained experience in CRM tools and call handling systems",
      ],
    },
    {
      icon: "chargeback",
      title: "Chargeback Analyst",
      bullets: [
        "Investigated and resolved transaction disputes",
        "Enhanced data accuracy, documentation, and analytical skills",
      ],
    },
    {
      icon: "va",
      title: "Started VA Skills Training & Freelance Projects",
      bullets: [
        "Developed proficiency in admin tools (Google Workspace, Microsoft Office, Canva, etc.)",
        "Learned task management, email handling, research, and basic social media support",
      ],
    },
    {
      icon: "sales",
      title: "Sales Representative",
      bullets: [
        "Assisted customers by providing product information and recommendations",
        "Communicated with clients to understand their needs and provide suitable solutions",
        "Promoted products/services and supported sales activities",
        "Built positive customer relationships through professional communication",
        "Handled customer inquiries and resolved concerns effectively",
      ],
    },
  ],

  services: [
    {
      title: "Virtual Assistance",
      desc: "Email Management, Calendar Management, Data Entry, Research, File Organization, CRM Mangement.",
    },
    {
      title: "Social Media Management",
      desc: "Content Planning, Content Scheduling, Community Management, Caption Writing, Engagement.",
    },
    {
      title: "Administrative Support",
      desc: "Microsoft Office, Google Workspace, Documentation, Reports, Presentation Creation.",
    },
    {
      title: "Customer Support",
      desc: "Live Chat, Email Support, Social Media Support, Customer Relationship Management, Ticket Handling.",
    },
     {
      title: "Digital Marketing",
      desc: "Lead Generation, Marketing Strategy, Facebook Marketing, Instagram Marketing, LinkedIn Outreach, Canva Designs.",
    },
  ],

  /* ---- TOOLS --------------------------------------------------------
     Grouped by what she uses them for, each with a short description.
     Rendered as cards inside a scrolling carousel (see Tools section).
  --------------------------------------------------------------------- */
  toolCategories: [
    {
      icon: "admin",
      title: "Admin Tasks",
      desc: "Providing administrative support, task management, and organization to enhance productivity.",
      tools: ["Google Workspace", "Microsoft Office"],
    },
    {
      icon: "video",
      title: "Video/Audio Editing",
      desc: "Editing and enhancing videos and audio for professional and creative projects.",
      tools: ["CapCut"],
    },
    {
      icon: "graphics",
      title: "Graphics Design",
      desc: "Creating visually appealing graphics and layouts using tools like Canva and Photoshop to support branding, marketing, and communication needs.",
      tools: ["Canva", "Photoshop"],
    },
  ],

  tagline: "Empowering productivity through precision, proactivity, and purpose.",
  whyChooseMe: [
    {
      title: "Client Oriented",
      desc: "I am a dedicated professional who priotizes customer satisfaction. I take pride in delivering hign-quality results while ensuring that my works align with my client's needs, wants, and specifications all while maintaining efficiency and attention to detail.",
    },
    {
      title: "Self Starter",
      desc: "I am committed to providing excellent service and ensuring customer satisfaction. I always take into consideration my client’s needs, wants, and specifications, delivering high-quality results with efficiency and attention to detail.",
    },
    {
      title: "Passionate Worker",
      desc: "I am a passionate and dedicated worker who takes pride in delivering high-quality results. I always ensure that my work meets my client’s needs, expectations, and specifications while maintaining efficiency and attention to detail.",
    },
  ],
  contact: {
    instagram: "SALINA SOCIALS",
    viber: "+63 969 003 9513",
    email: "salinasiaboc@gmail.com",
  },
  platforms: [{name: "Upwork",
                url:"https://www.upwork.com/freelancers/~0156b7f0febad0b8a1?referrer_url_path=%2Fnx%2Fsearch%2Ftalent%2Fdetails%2F~0156b7f0febad0b8a1%2Fprofile"
               }, 
                 {name:"LinkedIn",
                  url: "https://www.linkedin.com/in/salina-siaboc-26899125b/"
                 }
                    ],
};

/* Maps the short icon keys above to lucide-react components, so the
   CONTENT object above can stay plain data (no JSX) */
const JOURNEY_ICONS = {
  grad: GraduationCap,
  phone: Phone,
  chargeback: RotateCcw,
  va: Laptop2,
  sales: Users,
};

const TOOL_ICONS = {
  admin: FileSpreadsheet,
  video: Video,
  graphics: Palette,
};

/* ============================================================
   Fonts — Playfair Display (headlines) + Cormorant Garamond (body)
   ============================================================ */
function useGoogleFonts() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,900;1,500&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);
}

/* Remove default browser margins/spacing so the page and the
   intro overlay both sit truly edge-to-edge. */
function useFullBleed() {
  useEffect(() => {
    const prevHtmlMargin = document.documentElement.style.margin;
    const prevBodyMargin = document.body.style.margin;
    const prevHtmlHeight = document.documentElement.style.height;
    const prevBodyHeight = document.body.style.height;

    document.documentElement.style.margin = "0";
    document.documentElement.style.padding = "0";
    document.documentElement.style.height = "100%";
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.height = "100%";

    return () => {
      document.documentElement.style.margin = prevHtmlMargin;
      document.documentElement.style.height = prevHtmlHeight;
      document.body.style.margin = prevBodyMargin;
      document.body.style.height = prevBodyHeight;
    };
  }, []);
}

/* Reveal-on-scroll hook */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionMark({ n, label }) {
  return (
    <div className="section-mark">
      <span className="section-mark-n">N&deg;{n}</span>
      <span className="section-mark-line" />
      <span className="section-mark-label">{label}</span>
    </div>
  );
}

export default function Portfolio() {
  useGoogleFonts();
  useFullBleed();
  const [navSolid, setNavSolid] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [introExit, setIntroExit] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setShowIntro(false);
      return;
    }
    document.body.style.overflow = "hidden";
    const exitTimer = setTimeout(() => setIntroExit(true), 1700);
    const removeTimer = setTimeout(() => {
      setShowIntro(false);
      document.body.style.overflow = "";
    }, 2500);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = "";
    };
  }, []);

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const initials = CONTENT.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
     

    <div className="pf-root">
   
         <link rel="icon" type="image/png" href="/salina-logo.png" />
      {/* INTRO */}
      {showIntro && (
        <div className={`pf-intro ${introExit ? "pf-intro-exit" : ""}`}>
          <span className="pf-intro-text">SALINA</span>
          <span className="pf-intro-line" />
          <span className="eyebrow pf-intro-eyebrow">{CONTENT.role}</span>
        </div>
      )}

      {/* NAV */}
      <nav className={`pf-nav ${navSolid ? "solid" : ""}`}>
        <span className="pf-nav-mark">SALINA</span>
        <div className="pf-nav-links">
          <a href="#about" onClick={scrollTo("about")}>About</a>
          <a href="#journey" onClick={scrollTo("journey")}>Journey</a>
          <a href="#services" onClick={scrollTo("services")}>Services</a>
          <a href="#tools" onClick={scrollTo("tools")}>Tools</a>
          <a href="#why" onClick={scrollTo("why")}>Why Me</a>
          <a href="#contact" onClick={scrollTo("contact")}>Contact</a>
        </div>
      </nav>

      {/* HOME / HERO */}
      <section id="home" className="hero">
        <div className="hero-left">
          <span className="hero-spine">{CONTENT.role} &mdash; Portfolio</span>
          <span className="eyebrow">Welcome, I'm</span>
          <h1 className="display-xl hero-name">{CONTENT.name}</h1>
          <span className="hero-role">{CONTENT.role}</span>
          <p className="hero-intro">{CONTENT.heroIntro}</p>
          <a href="#contact" className="hero-cta" onClick={scrollTo("contact")}>
            Let&rsquo;s Work Together <ArrowDown size={14} />
          </a>
        </div>
        <div className="hero-right">
          <div className="photo-frame">
          <img
            src={Profile}
              alt="Profile"
             className="profile-photo"
              />
            </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="section-inner">
          <Reveal>
           
            <h2 className="display-xl section-title">About Me</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="about-grid">
              <div className="about-text">
                 {CONTENT.about.map((paragraph, index) => (
                 <p key={index}>{paragraph}</p>
                  ))}
</div>
              <div className="about-stats">
                {CONTENT.aboutStats.map((s) => (
                  <div className="about-stat" key={s.label}>
                    <span className="about-stat-value">{s.value}</span>
                    <span className="about-stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MY JOURNEY */}
      <section id="journey" className="section section-alt">
        <div className="section-inner">
          <Reveal>
      
            <h2 className="display-xl section-title">My Journey</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="journey-grid">
              <div className="journey-photo">
                <div className="photo-frame photo-frame-journey">
                   <div className="photo-frame">
          <img
            src={Profile2}
              alt="Profile"
             className="profile-photo"
              />
            </div>
                </div>
              </div>
              <ol className="journey-timeline">
                {CONTENT.journey.map((step,i) => {
                  const Icon = JOURNEY_ICONS[step.icon] || GraduationCap;
                  return (
                    <li className="journey-step" key={step.title}>
                      <span className="journey-step-marker">
                        <Icon size={16} />
                      </span>
                      <div className="journey-step-body">
                        <span className="journey-step-index"></span>
                        <h3 className="journey-step-title">{step.title}</h3>
                        <ul className="journey-step-bullets">
                          {step.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section">
        <div className="section-inner">
          <Reveal>
            <SectionMark label="What I Offer" />
            <h2 className="display-xl section-title">Services</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="services-grid">
              {CONTENT.services.map((s) => (
                <div className="service-card" key={s.title}>
                  <h3 className="service-title">{s.title}</h3>
                  <p className="service-desc">{s.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* TOOLS */}
      <section id="tools" className="section section-alt">
        <div className="section-inner">
          <Reveal>
            <SectionMark  label="Expertise" />
            <h2 className="display-xl section-title">Tools I Am Sufficient In</h2>
          </Reveal>
          <Reveal delay={500}>
            <div className="tools-carousel tools-carousel-cards">
              <div className="tools-track tools-track-cards">
                {[...CONTENT.toolCategories, ...CONTENT.toolCategories].map((cat, i) => {
                  const Icon = TOOL_ICONS[cat.icon] || FileSpreadsheet;
                  return (
                    <div className="tool-card" key={`${cat.title}-${i}`}>
                      <span className="tool-card-icon">
                        <Icon size={26} />
                      </span>
                      <h3 className="tool-card-title">{cat.title}</h3>
                      <p className="tool-card-desc">{cat.desc}</p>
                      <div className="tool-card-chips">
                        {cat.tools.map((t) => (
                          <span className="tool-chip tool-chip-small" key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* HIGHLIGHT BANNER */}
      <div className="banner">
        <Reveal>
          <p className="banner-quote">
            Empowering <span className="accent">productivity</span> through precision, proactivity, and purpose.
          </p>
        </Reveal>
      </div>

      {/* WHY CHOOSE ME */}
      <section id="why" className="section section-alt">
        <div className="section-inner">
          <Reveal>
            <SectionMark label="The Difference" />
            <h2 className="display-xl section-title">Why Choose Me</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="why-grid">
              {CONTENT.whyChooseMe.map((w, i) => (
                <div className="why-item" key={w.title}>
                  <span className="why-index">0{i + 1}</span>
                  <h3 className="why-title">{w.title}</h3>
                  <p className="why-desc">{w.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="section-inner">
          <Reveal>
            <SectionMark  label="Get In Touch" />
            <h2 className="display-xl section-title">Contact Me</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="contact-grid">
              <div className="contact-list">
                <a
                  className="contact-row"
                  href={CONTENT.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-row-icon" ><Instagram size={17} /></span>
                  <div>
                    <div className="contact-row-label">Instagram</div>
                    <div className="contact-row-value" >{CONTENT.contact.instagram}</div>
                  </div>
                  <a

                 href =" https://www.instagram.com/salisocials/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-row-link"
                >
                  <ArrowUpRight size={18} />
                </a>
                </a>
                <a className="contact-row" href={`viber://chat?number=${CONTENT.contact.viber}`}>
                  <span className="contact-row-icon"><MessageCircle size={17} /></span>
                  <div>
                    <div className="contact-row-label">Viber / Telegram</div>
                    <div className="contact-row-value">{CONTENT.contact.viber}</div>
                  </div>
                 
                </a>
                <a className="contact-row" href={`mailto:${CONTENT.contact.email}`}>
                  <span className="contact-row-icon"><Mail size={17} /></span>
                  <div>
                    <div className="contact-row-label">Email</div>
                    <div className="contact-row-value">{CONTENT.contact.email}</div>
                  </div>
                  
           </a>
              </div>
              <div className="contact-cta-box">
                <h3 className="contact-cta-title">Have a project in mind?</h3>
                <p className="contact-cta-text">
                  I usually reply within a couple of hours. Reach out and let&rsquo;s talk about how I can support your business.
                </p>
               <a 
          
                   href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONTENT.contact.email}&su=Hiring%20Inquiry&body=Hello%20Salina,%0A%0AI%20would%20like%20to%20discuss%20a%20project.`}
                     target="_blank"
                     rel="noopener noreferrer"
                      className="hero-cta" style={{ width: "fit-content" }}
>
  Send an Email <ArrowUpRight size={14} />
</a>
            
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <span className="footer-connect">Let&rsquo;s Connect</span>
         <div className="platform-badges">
          {CONTENT.platforms.map((platform) => (
                   <a
                   key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="platform-badge"
    >
      {platform.name}
    </a>
  ))}
</div>
        </div>
        <div className="footer-bottom">
          <span>{CONTENT.name}</span>
          <span>&copy; {new Date().getFullYear()} All Rights Reserved</span>
        </div>
      </footer>
    </div>
  );
}
