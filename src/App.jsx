import { useState, useEffect, useRef } from "react";
import profileImg from "./assets/profile.jpg";

const skills = [
  { name: "HTML", icon: "🌐", color: "#e34c26" },
  { name: "CSS", icon: "🎨", color: "#264de4" },
  { name: "JavaScript", icon: "⚡", color: "#f7df1e" },
  { name: "React", icon: "⚛️", color: "#61dafb" },
  { name: "PHP", icon: "🐘", color: "#8892be" },
  { name: "Python", icon: "🐍", color: "#3776ab" },
  { name: "Java", icon: "☕", color: "#f89820" },
  { name: "SQL", icon: "🗄️", color: "#00758f" },
  { name: "Linux", icon: "🐧", color: "#fcc624" },
  { name: "Git", icon: "🔀", color: "#f05032" },
];

const sections = ["Home", "About", "Skills", "Interests", "Contact"];

export default function Portfolio() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0d0f14;
          --surface: #151820;
          --border: rgba(255,255,255,0.07);
          --accent: #7cffd4;
          --accent2: #5b8fff;
          --text: #e8eaf0;
          --muted: #7a7f94;
          --card: #1a1e28;
        }

        body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; }

        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.65s ease, transform 0.65s ease;
        }
        .reveal.in-view {
          opacity: 1;
          transform: none;
        }

        /* NAV */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 5vw;
          height: 62px;
          background: rgba(13,15,20,0.85);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--border);
        }
        .logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800; font-size: 1.15rem;
          letter-spacing: -0.5px;
          color: var(--accent);
        }
        .nav-links { display: flex; gap: 2rem; }
        .nav-links button {
          background: none; border: none; cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem; color: var(--muted);
          transition: color 0.2s;
          padding: 4px 0;
          position: relative;
        }
        .nav-links button::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 0; height: 1.5px;
          background: var(--accent);
          transition: width 0.25s ease;
        }
        .nav-links button:hover, .nav-links button.active { color: var(--text); }
        .nav-links button.active::after, .nav-links button:hover::after { width: 100%; }

        .hamburger { display: none; background: none; border: none; cursor: pointer; padding: 6px; }
        .hamburger span { display: block; width: 22px; height: 2px; background: var(--text); margin: 5px 0; transition: 0.3s; }

        @media (max-width: 640px) {
          .nav-links { display: none; }
          .hamburger { display: block; }
          .mobile-menu {
            position: fixed; top: 62px; left: 0; right: 0; z-index: 99;
            background: var(--surface);
            border-bottom: 1px solid var(--border);
            padding: 1rem 5vw;
            display: flex; flex-direction: column; gap: 1rem;
          }
          .mobile-menu button {
            background: none; border: none; cursor: pointer;
            font-family: 'DM Sans', sans-serif; font-size: 1rem;
            color: var(--text); text-align: left; padding: 6px 0;
          }
        }

        /* HERO */
        #Home {
          min-height: 100vh;
          display: flex; align-items: center;
          padding: 100px 5vw 60px;
          position: relative; overflow: hidden;
        }
        .hero-bg {
          position: absolute; inset: 0; z-index: 0;
          background: radial-gradient(ellipse 70% 60% at 80% 40%, rgba(92,143,255,0.1) 0%, transparent 70%),
                      radial-gradient(ellipse 50% 50% at 20% 70%, rgba(124,255,212,0.07) 0%, transparent 70%);
        }
        .hero-grid {
          position: absolute; inset: 0; z-index: 0; opacity: 0.03;
          background-image: linear-gradient(var(--accent) 1px, transparent 1px),
                            linear-gradient(90deg, var(--accent) 1px, transparent 1px);
          background-size: 60px 60px;
        }
        .hero-content { position: relative; z-index: 1; max-width: 680px; }

        .badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(124,255,212,0.08);
          border: 1px solid rgba(124,255,212,0.2);
          color: var(--accent); border-radius: 999px;
          padding: 4px 14px; font-size: 0.78rem;
          font-family: 'DM Sans', sans-serif;
          margin-bottom: 1.4rem;
          opacity: 0; animation: fadeUp 0.7s 0.2s forwards;
        }
        .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }

        h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.4rem, 7vw, 4.2rem);
          font-weight: 800;
          line-height: 1.07;
          letter-spacing: -1.5px;
          color: var(--text);
          opacity: 0; animation: fadeUp 0.7s 0.35s forwards;
        }
        h1 span { color: var(--accent); }

        .hero-sub {
          margin-top: 1.2rem;
          font-size: 1.05rem; color: var(--muted);
          line-height: 1.65;
          max-width: 480px;
          opacity: 0; animation: fadeUp 0.7s 0.5s forwards;
        }

        .hero-btns {
          display: flex; gap: 1rem; margin-top: 2rem; flex-wrap: wrap;
          opacity: 0; animation: fadeUp 0.7s 0.65s forwards;
        }
        .btn-primary {
          background: var(--accent); color: #0d0f14;
          border: none; border-radius: 8px;
          padding: 11px 26px; font-size: 0.9rem; font-weight: 500;
          font-family: 'DM Sans', sans-serif; cursor: pointer;
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(124,255,212,0.25); }
        .btn-ghost {
          background: transparent; color: var(--text);
          border: 1px solid var(--border); border-radius: 8px;
          padding: 11px 26px; font-size: 0.9rem;
          font-family: 'DM Sans', sans-serif; cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
        }
        .btn-ghost:hover { border-color: var(--accent); color: var(--accent); }

        /* PROFILE PHOTO */
        .photo-placeholder {
          position: absolute; right: 8vw; top: 50%; transform: translateY(-50%);
          width: 240px; height: 240px; border-radius: 50%;
          background: var(--card);
          border: 2px dashed rgba(124,255,212,0.3);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          color: var(--muted); font-size: 0.82rem; text-align: center; gap: 8px;
          z-index: 1;
          opacity: 0; animation: fadeUp 0.8s 0.5s forwards;
        }
        .photo-placeholder .icon { font-size: 2.4rem; }
        @media (max-width: 900px) { .photo-placeholder { display: none; } }

        @keyframes fadeUp { from { opacity:0; transform: translateY(20px); } to { opacity:1; transform: none; } }

        /* SECTIONS */
        section { padding: 90px 5vw; }
        .section-label {
          font-size: 0.75rem; font-weight: 600; letter-spacing: 2.5px;
          text-transform: uppercase; color: var(--accent);
          margin-bottom: 0.6rem;
        }
        h2 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          font-weight: 700; letter-spacing: -0.8px;
          color: var(--text); margin-bottom: 1rem;
        }
        .divider {
          width: 48px; height: 3px;
          background: linear-gradient(90deg, var(--accent), var(--accent2));
          border-radius: 2px; margin: 0 0 2.5rem;
        }

        /* ABOUT */
        #About { background: var(--surface); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
        .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
        @media (max-width: 700px) { .about-grid { grid-template-columns: 1fr; gap: 2rem; } }

        .about-text p {
          font-size: 1rem; color: var(--muted); line-height: 1.8;
          margin-bottom: 1rem;
        }
        .about-text p strong { color: var(--text); }

        .about-cards { display: flex; flex-direction: column; gap: 1rem; }
        .about-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 12px; padding: 1.2rem 1.4rem;
          display: flex; align-items: flex-start; gap: 1rem;
          transition: border-color 0.2s, transform 0.2s;
        }
        .about-card:hover { border-color: rgba(124,255,212,0.25); transform: translateX(4px); }
        .about-card-icon {
          font-size: 1.4rem; width: 40px; height: 40px;
          background: rgba(124,255,212,0.07); border-radius: 8px;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .about-card-body h4 {
          font-family: 'Syne', sans-serif; font-size: 0.95rem; font-weight: 600;
          color: var(--text); margin-bottom: 3px;
        }
        .about-card-body p { font-size: 0.83rem; color: var(--muted); }

        /* SKILLS */
        #Skills {}
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 1rem;
        }
        .skill-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 12px; padding: 1.2rem 1rem;
          text-align: center;
          cursor: default;
          transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
        }
        .skill-card:hover {
          transform: translateY(-4px);
          border-color: rgba(124,255,212,0.3);
          box-shadow: 0 12px 28px rgba(0,0,0,0.3);
        }
        .skill-icon { font-size: 1.8rem; margin-bottom: 0.5rem; display: block; }
        .skill-name { font-size: 0.85rem; color: var(--text); font-weight: 500; }
        .skill-dot {
          width: 6px; height: 6px; border-radius: 50%;
          margin: 6px auto 0;
        }

        /* INTERESTS / DEVOPS */
        .devops-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 2rem;
          align-items: start;
        }
        @media (max-width: 800px) { .devops-grid { grid-template-columns: 1fr; } }

        .devops-hero-card {
          background: linear-gradient(135deg, rgba(124,255,212,0.07), rgba(91,143,255,0.07));
          border: 1px solid rgba(124,255,212,0.2);
          border-radius: 16px; padding: 2rem;
        }
        .devops-badge {
          display: inline-block;
          background: rgba(124,255,212,0.1);
          color: var(--accent); border-radius: 999px;
          padding: 3px 12px; font-size: 0.76rem; margin-bottom: 1rem;
        }
        .devops-hero-card h3 {
          font-family: 'Syne', sans-serif;
          font-size: 2rem; font-weight: 800;
          color: var(--text); margin-bottom: 0.8rem;
          letter-spacing: -0.5px;
        }
        .devops-hero-card p {
          font-size: 0.92rem; color: var(--muted); line-height: 1.75;
          margin-bottom: 1.4rem;
        }
        .devops-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .devops-tags span {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 6px; padding: 4px 10px;
          font-size: 0.78rem; color: var(--text);
        }

        .devops-pillars { display: flex; flex-direction: column; gap: 0.9rem; }
        .devops-pillar {
          display: flex; align-items: flex-start; gap: 1rem;
          background: var(--card); border: 1px solid var(--border);
          border-radius: 12px; padding: 1rem 1.2rem;
          transition: border-color 0.2s, transform 0.2s;
        }
        .devops-pillar:hover { border-color: rgba(91,143,255,0.35); transform: translateX(4px); }
        .devops-pillar-icon {
          font-size: 1.3rem; width: 36px; height: 36px;
          background: rgba(91,143,255,0.08); border-radius: 8px;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .devops-pillar h4 {
          font-family: 'Syne', sans-serif; font-size: 0.9rem;
          font-weight: 600; color: var(--text); margin-bottom: 2px;
        }
        .devops-pillar p { font-size: 0.8rem; color: var(--muted); line-height: 1.5; }

        /* INTERESTS / DEVOPS */
        #Contact { background: var(--surface); border-top: 1px solid var(--border); }
        .contact-wrap { max-width: 560px; }
        .contact-items { display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem; }
        .contact-item {
          display: flex; align-items: center; gap: 1rem;
          background: var(--card); border: 1px solid var(--border);
          border-radius: 12px; padding: 1rem 1.4rem;
          transition: border-color 0.2s;
        }
        .contact-item:hover { border-color: rgba(124,255,212,0.3); }
        .contact-item-icon {
          width: 38px; height: 38px; border-radius: 8px;
          background: rgba(124,255,212,0.07);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.1rem; flex-shrink: 0;
        }
        .contact-item-info label { font-size: 0.74rem; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; }
        .contact-item-info a, .contact-item-info span {
          display: block; font-size: 0.95rem; color: var(--text); text-decoration: none;
          font-weight: 500;
        }
        .contact-item-info a:hover { color: var(--accent); }

        /* FOOTER */
        footer {
          text-align: center; padding: 2rem 5vw;
          border-top: 1px solid var(--border);
          color: var(--muted); font-size: 0.8rem;
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="logo">KG.</div>
        <div className="nav-links">
          {sections.map((s) => (
            <button key={s} className={active === s ? "active" : ""} onClick={() => scrollTo(s)}>{s}</button>
          ))}
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </nav>
      {menuOpen && (
        <div className="mobile-menu">
          {sections.map((s) => (
            <button key={s} onClick={() => scrollTo(s)}>{s}</button>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="Home" ref={heroRef}>
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="badge"><span className="dot" /> Available for Internships</div>
          <h1>Kubendra<br /><span>Guru.</span></h1>
          <p className="hero-sub">
            2nd Year B.Tech IT student at <strong style={{color:"#e8eaf0"}}>SRM Madurai Engineering College</strong> — building clean, functional software with a growing passion for <strong style={{color:"var(--accent)"}}>DevOps</strong> & infrastructure.
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => scrollTo("Contact")}>Get in touch</button>
            <button className="btn-ghost" onClick={() => scrollTo("Skills")}>View Skills</button>
          </div>
        </div>
        <div className="photo-placeholder" style={{ border: 'none', background: 'transparent' }}>
          <img 
            src={profileImg} 
            alt="Kubendra Guru" 
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '70%',
              objectFit:'-moz-initial'
,              border: '4px solid var(--accent)'
            }} 
          />
        </div>
      </section>

      {/* ABOUT */}
      <section id="About">
        <div className="about-grid">
          <div className="about-text reveal">
            <p className="section-label">About Me</p>
            <h2>Who I am</h2>
            <div className="divider" />
            <p>Hey! I'm <strong>Kubendra Guru</strong>, an IT student who loves turning ideas into working software. I enjoy exploring both frontend and backend technologies, and I'm always looking to learn something new.</p>
            <p>I completed my schooling at <strong>CEOA</strong> and I'm currently in my 2nd year at <strong>SRM Madurai Engineering College</strong>. I believe in building things that are simple, clean, and useful.</p>
            <p>When I'm not coding, I'm probably exploring open source projects or sharpening my skills in Linux and databases.</p>
          </div>
          <div className="about-cards reveal">
            <div className="about-card">
              <div className="about-card-icon">🎓</div>
              <div className="about-card-body">
                <h4>SRM Madurai Engineering College</h4>
                <p>B.Tech — Information Technology · 2nd Year · 2023–2027</p>
              </div>
            </div>
            <div className="about-card">
              <div className="about-card-icon">🏫</div>
              <div className="about-card-body">
                <h4>CEOA School</h4>
                <p>Completed Higher Secondary · Strong foundation in Science & Maths</p>
              </div>
            </div>
            <div className="about-card">
              <div className="about-card-icon">💻</div>
              <div className="about-card-body">
                <h4>Full Stack Enthusiast</h4>
                <p>Comfortable across frontend, backend, databases & Linux systems</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="Skills">
        <div className="reveal">
          <p className="section-label">What I know</p>
          <h2>Skills & Tools</h2>
          <div className="divider" />
        </div>
        <div className="skills-grid">
          {skills.map((sk, i) => (
            <div className="skill-card reveal" key={sk.name} style={{ transitionDelay: `${i * 0.05}s` }}>
              <span className="skill-icon">{sk.icon}</span>
              <div className="skill-name">{sk.name}</div>
              <div className="skill-dot" style={{ background: sk.color }} />
            </div>
          ))}
        </div>
      </section>

      {/* INTERESTS */}
      <section id="Interests" style={{background:"var(--surface)", borderTop:"1px solid var(--border)", borderBottom:"1px solid var(--border)"}}>
        <div className="reveal">
          <p className="section-label">What drives me</p>
          <h2>Interests</h2>
          <div className="divider" />
        </div>
        <div className="devops-grid reveal">
          <div className="devops-hero-card">
            <div className="devops-badge">⚙️ Currently Exploring</div>
            <h3>DevOps</h3>
            <p>I'm passionate about bridging the gap between development and operations. From automating deployments to managing infrastructure, DevOps excites me because it makes software delivery faster, reliable, and scalable.</p>
            <div className="devops-tags">
              <span>CI/CD Pipelines</span>
              <span>Docker</span>
              <span>Kubernetes</span>
              <span>Cloud Infrastructure</span>
              <span>Automation</span>
              <span>Monitoring</span>
            </div>
          </div>
          <div className="devops-pillars">
            {[
              { icon: "🐳", title: "Containerization", desc: "Learning Docker to package apps consistently across environments." },
              { icon: "🔁", title: "CI/CD", desc: "Interested in automating build, test & deploy pipelines." },
              { icon: "☁️", title: "Cloud", desc: "Exploring cloud platforms and infrastructure as code." },
              { icon: "📊", title: "Monitoring", desc: "Understanding system observability and log management." },
            ].map((item) => (
              <div className="devops-pillar" key={item.title}>
                <span className="devops-pillar-icon">{item.icon}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="Contact">
        <div className="contact-wrap reveal">
          <p className="section-label">Reach out</p>
          <h2>Contact Me</h2>
          <div className="divider" />
          <p style={{ color: "var(--muted)", marginBottom: "0.5rem", lineHeight: 1.7 }}>
            I'm open to internships, collaborations, or just a good tech conversation. Feel free to reach out!
          </p>
          <div className="contact-items">
            <div className="contact-item">
              <div className="contact-item-icon">📞</div>
              <div className="contact-item-info">
                <label>Phone</label>
                <a href="tel:7338790574">+91 7338790574</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon">✉️</div>
              <div className="contact-item-info">
                <label>Email</label>
                <a href="mailto:kubendraguru23@gmail.com">kubendraguru23@gmail.com</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon">📍</div>
              <div className="contact-item-info">
                <label>Location</label>
                <span>Madurai, Tamil Nadu, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        © 2025 Kubendra Guru · Built with React · All rights reserved
      </footer>
    </>
  );
}
