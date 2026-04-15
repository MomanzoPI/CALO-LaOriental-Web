import { useState, useEffect, useRef } from "react";

const COLORS = {
  dark: "#1B3A1B",
  primary: "#2C5F2D",
  secondary: "#4A7C4B",
  accent: "#97BC62",
  accentLight: "#B8D48B",
  light: "#F4F7F0",
  cream: "#FAFCF7",
  white: "#FFFFFF",
  text: "#2D2D2D",
  textLight: "#5A5A5A",
  textMuted: "#8A8A8A",
  warmAccent: "#D4A055",
  warmLight: "#FFF8EE",
};
const LOGO_SRC = "/logo.png";


function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView(0.1);
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(30px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>{children}</div>
  );
}

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio" },
  { id: "historia", label: "Historia" },
  { id: "equipo", label: "Equipo" },
  { id: "negocio", label: "Negocio" },
  { id: "numeros", label: "En números" },
  { id: "ganado", label: "Ganado" },
  { id: "galeria", label: "Galería" },
  { id: "contacto", label: "Contacto" },
];

function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(27,58,27,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      transition: "all 0.4s ease",
      borderBottom: scrolled ? "1px solid rgba(151,188,98,0.2)" : "none",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: scrolled ? 64 : 80, transition: "height 0.4s ease" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("inicio")}>
          <img src={LOGO_SRC} alt="CALO La Oriental" style={{ height: scrolled ? 36 : 44, transition: "height 0.4s ease", objectFit: "contain", borderRadius: 4, background: "rgba(255,255,255,0.92)", padding: 2, lineHeight: 0, display: "block" }} />
        </div>
        
        {/* Desktop nav */}
        <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="desktop-nav">
          {NAV_ITEMS.map(item => (
            <button key={item.id} onClick={() => scrollTo(item.id)} style={{
              background: "none", border: "none", cursor: "pointer", padding: "8px 14px",
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, letterSpacing: 0.5,
              color: activeSection === item.id ? COLORS.accent : "rgba(255,255,255,0.7)",
              fontWeight: activeSection === item.id ? 600 : 400,
              transition: "color 0.3s",
            }}>{item.label}</button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} style={{
          background: "none", border: "none", cursor: "pointer", padding: 8, display: "none",
        }}>
          <div style={{ width: 24, height: 2, background: COLORS.white, marginBottom: 6, transition: "0.3s", transform: mobileOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
          <div style={{ width: 24, height: 2, background: COLORS.white, marginBottom: 6, opacity: mobileOpen ? 0 : 1, transition: "0.3s" }} />
          <div style={{ width: 24, height: 2, background: COLORS.white, transition: "0.3s", transform: mobileOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ background: "rgba(27,58,27,0.98)", padding: "16px 24px", display: "flex", flexDirection: "column", gap: 4 }} className="mobile-menu">
          {NAV_ITEMS.map(item => (
            <button key={item.id} onClick={() => scrollTo(item.id)} style={{
              background: "none", border: "none", cursor: "pointer", padding: "12px 0", textAlign: "left",
              fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: activeSection === item.id ? COLORS.accent : "rgba(255,255,255,0.8)",
              fontWeight: activeSection === item.id ? 600 : 400, borderBottom: "1px solid rgba(255,255,255,0.08)"
            }}>{item.label}</button>
          ))}
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section id="inicio" style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: `linear-gradient(135deg, ${COLORS.dark} 0%, ${COLORS.primary} 50%, ${COLORS.secondary} 100%)`,
      position: "relative", overflow: "hidden",
    }}>
      {/* Decorative circles */}
      <div style={{ position: "absolute", top: -200, right: -200, width: 600, height: 600, borderRadius: "50%", border: `1px solid rgba(151,188,98,0.08)` }} />
      <div style={{ position: "absolute", bottom: -300, left: -100, width: 800, height: 800, borderRadius: "50%", border: `1px solid rgba(151,188,98,0.05)` }} />
      <div style={{ position: "absolute", top: "20%", right: "15%", width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, rgba(151,188,98,0.06) 0%, transparent 70%)` }} />

      <div style={{ textAlign: "center", maxWidth: 800, padding: "0 24px", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "inline-block", background: "rgba(255,255,255,0.95)", borderRadius: 12, padding: 0, marginBottom: 32, boxShadow: "0 8px 40px rgba(0,0,0,0.15)", lineHeight: 0, overflow: "hidden" }}>
            <img src={LOGO_SRC} alt="CALO La Oriental" style={{ height: "clamp(160px, 28vw, 260px)", objectFit: "contain", display: "block", margin: 0 }} />
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div style={{ width: 60, height: 1, background: COLORS.accent, margin: "0 auto 24px", opacity: 0.6 }} />
        </FadeIn>
        <FadeIn delay={0.35}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(14px, 1.6vw, 17px)", color: "rgba(255,255,255,0.55)", maxWidth: 540, margin: "0 auto 40px", lineHeight: 1.7 }}>
            Seis generaciones transformando la tierra en alimentos. Producimos soja, maíz, trigo, leche y alimentos balanceados con certificación internacional.
          </p>
        </FadeIn>
        <FadeIn delay={0.6}>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => document.getElementById("negocio")?.scrollIntoView({ behavior: "smooth" })} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600,
              padding: "14px 32px", background: COLORS.accent, color: COLORS.dark,
              border: "none", borderRadius: 6, cursor: "pointer", letterSpacing: 0.5,
              transition: "transform 0.2s, box-shadow 0.2s",
            }} onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 24px rgba(151,188,98,0.3)"; }}
               onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = ""; }}>
              Conocer más
            </button>
            <button onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500,
              padding: "14px 32px", background: "transparent", color: COLORS.white,
              border: `1px solid rgba(255,255,255,0.3)`, borderRadius: 6, cursor: "pointer", letterSpacing: 0.5,
              transition: "border-color 0.3s",
            }} onMouseEnter={e => e.target.style.borderColor = COLORS.accent}
               onMouseLeave={e => e.target.style.borderColor = "rgba(255,255,255,0.3)"}>
              Contacto
            </button>
          </div>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: 2, textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: 1, height: 32, background: "linear-gradient(to bottom, rgba(151,188,98,0.5), transparent)", animation: "pulse 2s infinite" }} />
      </div>
    </section>
  );
}

function Historia() {
  const events = [
    { year: "1878", text: "Don Rómulo Chopitea funda La Oriental en el sudeste de Córdoba, recordando La Banda Oriental del Uruguay." },
    { year: "1900", text: "Alfredo Chopitea regresa del exterior y comienza como peón en los campos familiares." },
    { year: "1961", text: "Tras el fallecimiento de Alfredo, La Oriental se divide entre sus 6 hijos y su mujer Nelly." },
    { year: "1972", text: "Marcos Alfredo Martins Chopitea toma la administración de la fracción de su madre y abuela." },
    { year: "1991", text: "Se funda Compañía Agroindustrial La Oriental S.A. como sociedad entre primos." },
    { year: "Hoy", text: "Tercera generación empresarial al mando. 140 empleados, 4 módulos de negocio, certificaciones internacionales." },
  ];

  return (
    <section id="historia" style={{ padding: "120px 24px", background: COLORS.cream }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <FadeIn>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 4, color: COLORS.accent, textTransform: "uppercase", fontWeight: 600 }}>Nuestra historia</span>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(32px, 5vw, 48px)", color: COLORS.dark, margin: "12px 0 16px", fontWeight: 700, lineHeight: 1.15 }}>
            Seis generaciones<br />de visión transformadora
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: COLORS.textLight, maxWidth: 600, lineHeight: 1.7, margin: "0 0 56px" }}>
            Desde una estancia virgen en 1878 hasta una empresa agroindustrial con estándares internacionales de calidad.
          </p>
        </FadeIn>

        <div style={{ position: "relative", paddingLeft: 40 }}>
          <div style={{ position: "absolute", left: 15, top: 8, bottom: 8, width: 2, background: `linear-gradient(to bottom, ${COLORS.accent}, ${COLORS.primary})` }} />
          
          {events.map((ev, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div style={{ display: "flex", gap: 24, marginBottom: i < events.length - 1 ? 40 : 0, position: "relative" }}>
                <div style={{
                  position: "absolute", left: -40 + 7, top: 6, width: 18, height: 18, borderRadius: "50%",
                  background: i === events.length - 1 ? COLORS.primary : COLORS.accent,
                  border: `3px solid ${COLORS.cream}`, boxShadow: `0 0 0 2px ${COLORS.accent}`,
                }} />
                <div>
                  <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: COLORS.primary }}>{ev.year}</span>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: COLORS.textLight, margin: "6px 0 0", lineHeight: 1.65 }}>{ev.text}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Equipo() {
  const gteGeneral = {
    name: "Agustín Martins", role: "Gerente General", area: null,
  };

  const gerentes = [
    { name: "Iker Morales", role: "Gerente", area: "Ganadería" },
    { name: "Martín Arredondo", role: "Gerente", area: "Agricultura" },
    { name: "Laura Castro", role: "Gerente", area: "Administración" },
    { name: "Luciano Navarra", role: "Gerente", area: "Industria" },
    { name: "Hugo Marengo", role: "Gerente", area: "Finanzas & Estructura" },
  ];

  const PhotoPlaceholder = ({ size = 120, initials }) => (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: `linear-gradient(135deg, ${COLORS.light} 0%, ${COLORS.accent}33 100%)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      border: `2px solid ${COLORS.accent}44`, flexShrink: 0,
    }}>
      <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: size * 0.3, fontWeight: 700, color: COLORS.primary, opacity: 0.6 }}>
        {initials}
      </span>
    </div>
  );

  const getInitials = (name) => name.split(" ").map(n => n[0]).join("");

  return (
    <section id="equipo" style={{ padding: "120px 24px", background: COLORS.white }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <FadeIn>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 4, color: COLORS.accent, textTransform: "uppercase", fontWeight: 600 }}>Equipo</span>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(32px, 5vw, 48px)", color: COLORS.dark, margin: "12px 0 16px", fontWeight: 700 }}>
            Quiénes lideran CALO
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: COLORS.textLight, maxWidth: 550, lineHeight: 1.7, margin: "0 0 56px" }}>
            Un equipo gerencial comprometido con la excelencia operativa y la visión de largo plazo de la empresa.
          </p>
        </FadeIn>

        {/* Gerente General - destacado */}
        <FadeIn delay={0.1}>
          <div style={{
            display: "flex", alignItems: "center", gap: 32, padding: 40,
            background: COLORS.light, borderRadius: 16, marginBottom: 40,
            borderLeft: `4px solid ${COLORS.primary}`,
          }} className="equipo-gg">
            <PhotoPlaceholder size={130} initials={getInitials(gteGeneral.name)} />
            <div>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 3, color: COLORS.accent, textTransform: "uppercase", fontWeight: 600 }}>Gerente General</span>
              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, color: COLORS.dark, margin: "6px 0 0", fontWeight: 700 }}>{gteGeneral.name}</h3>
            </div>
          </div>
        </FadeIn>

        {/* Gerentes de área */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 20 }}>
          {gerentes.map((g, i) => (
            <FadeIn key={i} delay={0.15 + i * 0.07}>
              <div style={{
                textAlign: "center", padding: "32px 16px",
                borderRadius: 14, background: COLORS.cream,
                border: "1px solid rgba(0,0,0,0.04)",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.06)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
                  <PhotoPlaceholder size={90} initials={getInitials(g.name)} />
                </div>
                <h4 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 16, color: COLORS.dark, margin: "0 0 4px", fontWeight: 700 }}>{g.name}</h4>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.accent, fontWeight: 600, letterSpacing: 0.5 }}>{g.area}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Negocio() {
  const modules = [
    {
      icon: "🏭", title: "Agroindustria", color: COLORS.primary,
      desc: "Acopio de granos con capacidad de 37.000 toneladas, procesado de soja (extrusado y aceite), fábrica de alimento balanceado en pellets y taller de maquinaria con sistema de gestión digital.",
      highlights: ["37.000 tn de acopio", "Fábrica de balanceados", "Lab + Balanza SENASA"],
    },
    {
      icon: "🐄", title: "Tambo", color: COLORS.secondary,
      desc: "Cuatro tambos activos con 2.700 vacas Holando en ordeñe tres veces por día. Producción de 70.000 a 80.000 litros diarios destinados a distribuidoras lácteas de primera línea.",
      highlights: ["2.700 vacas en ordeñe", "80.000 lts/día", "4 tambos activos"],
    },
    {
      icon: "🌾", title: "Agronomía", color: COLORS.accent,
      desc: "Cultivo de soja, maíz, trigo, alfalfa, girasol y maní en aproximadamente 5.000 hectáreas. 100% siembra directa certificada bajo normas AC y RTRS.",
      highlights: ["5.000 hectáreas", "100% siembra directa", "Certificación RTRS"],
    },
    {
      icon: "🐂", title: "Ganadería", color: COLORS.warmAccent,
      desc: "Engorde de aproximadamente 1.200 vacas Brangus. Disponibilidad de alrededor de 50 cabezas por año para venta. Alimentación propia proveniente de los módulos de agronomía e industria.",
      highlights: ["~1.200 cabezas", "Raza Brangus", "Alimentación propia"],
    },
  ];

  const [active, setActive] = useState(0);

  return (
    <section id="negocio" style={{ padding: "120px 24px", background: COLORS.white }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 4, color: COLORS.accent, textTransform: "uppercase", fontWeight: 600 }}>Nuestro negocio</span>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(32px, 5vw, 48px)", color: COLORS.dark, margin: "12px 0 16px", fontWeight: 700 }}>
            4 módulos integrados
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: COLORS.textLight, maxWidth: 600, lineHeight: 1.7, margin: "0 0 48px" }}>
            La integración vertical es nuestra mayor fortaleza: cada módulo alimenta al siguiente, minimizando costos y maximizando control sobre la cadena de valor.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          {/* Tab buttons */}
          <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
            {modules.map((m, i) => (
              <button key={i} onClick={() => setActive(i)} style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: active === i ? 600 : 400,
                padding: "12px 24px", border: "none", borderRadius: 8, cursor: "pointer",
                background: active === i ? COLORS.primary : COLORS.light,
                color: active === i ? COLORS.white : COLORS.textLight,
                transition: "all 0.3s ease",
              }}>
                <span style={{ marginRight: 8 }}>{m.icon}</span>{m.title}
              </button>
            ))}
          </div>

          {/* Active module content */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32,
            background: COLORS.light, borderRadius: 16, padding: 40,
            borderLeft: `4px solid ${modules[active].color}`,
            transition: "border-color 0.3s",
          }} className="module-grid">
            <div>
              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, color: COLORS.dark, margin: "0 0 16px" }}>
                {modules[active].title}
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: COLORS.textLight, lineHeight: 1.75, margin: 0 }}>
                {modules[active].desc}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, justifyContent: "center" }}>
              {modules[active].highlights.map((h, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "14px 20px",
                  background: COLORS.white, borderRadius: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: modules[active].color, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: COLORS.text }}>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Numeros() {
  const stats = [
    { value: "140+", label: "Empleados", sub: "en La Cesira, Córdoba" },
    { value: "5.000", label: "Hectáreas", sub: "en producción agrícola" },
    { value: "80K", label: "Litros/día", sub: "de producción lechera" },
    { value: "37K", label: "Toneladas", sub: "capacidad de acopio" },
    { value: "2.700", label: "Vacas", sub: "Holando en ordeñe" },
    { value: "145+", label: "Años", sub: "de historia familiar" },
  ];

  return (
    <section id="numeros" style={{
      padding: "100px 24px",
      background: `linear-gradient(135deg, ${COLORS.dark} 0%, ${COLORS.primary} 100%)`,
      position: "relative",
    }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 80% 20%, rgba(151,188,98,0.08) 0%, transparent 50%)" }} />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 4, color: COLORS.accent, textTransform: "uppercase", fontWeight: 600 }}>CALO en números</span>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(32px, 5vw, 44px)", color: COLORS.white, margin: "12px 0 0", fontWeight: 700 }}>
              Datos que hablan por sí solos
            </h2>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 24 }}>
          {stats.map((s, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div style={{ textAlign: "center", padding: "32px 16px", borderRadius: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(151,188,98,0.12)", transition: "background 0.3s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}>
                <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 40, fontWeight: 700, color: COLORS.accent, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: COLORS.white, marginTop: 8 }}>{s.label}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 4 }}>{s.sub}</div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Certifications strip */}
        <FadeIn delay={0.5}>
          <div style={{ marginTop: 64, textAlign: "center", padding: "24px 32px", borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(151,188,98,0.1)" }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.5)", letterSpacing: 2, textTransform: "uppercase" }}>Certificaciones</span>
            <div style={{ display: "flex", justifyContent: "center", gap: 40, marginTop: 16, flexWrap: "wrap" }}>
              {["Agricultura Certificada (AC)", "RTRS (Soja Responsable)", "SENASA", "INTI", "ARCA"].map((cert, i) => (
                <span key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.accentLight, fontWeight: 500 }}>{cert}</span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function GanadoVenta() {
  const ganado = [
    { tipo: "Vaquillonas preñadas", raza: "Holando Argentino", cantidad: "~500 anuales", edad: "24-30 meses", desc: "Madres preñadas que exceden la capacidad de ordeñe. Alrededor de 500 disponibles por año para la venta.", estado: "Disponible" },
    { tipo: "Terneros machos", raza: "Holando Argentino", cantidad: "Disponibilidad semanal", edad: "6 semanas", desc: "Machos de parto alimentados las primeras 6 semanas de vida, duplicando su peso al nacer. Listos para recría.", estado: "Disponible" },
    { tipo: "Vacas Brangus - Engorde", raza: "Brangus", cantidad: "~50 anuales", edad: "Variable", desc: "De un rodeo de aproximadamente 1.200 cabezas en engorde con alimentación propia. Alrededor de 50 cabezas disponibles por año para la venta.", estado: "Consultar" },
  ];

  return (
    <section id="ganado" style={{ padding: "120px 24px", background: COLORS.warmLight }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 4, color: COLORS.warmAccent, textTransform: "uppercase", fontWeight: 600 }}>Ganado disponible</span>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(32px, 5vw, 48px)", color: COLORS.dark, margin: "12px 0 16px", fontWeight: 700 }}>
            Oportunidades de compra
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: COLORS.textLight, maxWidth: 600, lineHeight: 1.7, margin: "0 0 48px" }}>
            Disponemos de ganado de alta calidad genética proveniente de nuestros tambos y establecimientos de engorde. Consultá disponibilidad y precios.
          </p>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          {ganado.map((g, i) => (
            <FadeIn key={i} delay={i * 0.12}>
              <div style={{
                background: COLORS.white, borderRadius: 16, padding: 32,
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                border: "1px solid rgba(212,160,85,0.15)",
                transition: "transform 0.3s, box-shadow 0.3s",
                cursor: "default",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)"; }}>
                
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, color: COLORS.dark, margin: 0, lineHeight: 1.3 }}>{g.tipo}</h3>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600,
                    padding: "4px 12px", borderRadius: 20,
                    background: g.estado === "Disponible" ? "rgba(151,188,98,0.15)" : "rgba(212,160,85,0.15)",
                    color: g.estado === "Disponible" ? COLORS.primary : COLORS.warmAccent,
                    letterSpacing: 0.5, whiteSpace: "nowrap",
                  }}>{g.estado}</span>
                </div>

                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.textLight, lineHeight: 1.7, margin: "0 0 20px" }}>{g.desc}</p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 16, paddingTop: 16, borderTop: "1px solid rgba(0,0,0,0.06)" }}>
                  <div>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 1 }}>Raza</span>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: COLORS.text, marginTop: 2 }}>{g.raza}</div>
                  </div>
                  <div>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 1 }}>Edad</span>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: COLORS.text, marginTop: 2 }}>{g.edad}</div>
                  </div>
                  <div>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 1 }}>Disponibilidad</span>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: COLORS.text, marginTop: 2 }}>{g.cantidad}</div>
                  </div>
                </div>

                <button onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })} style={{
                  marginTop: 20, width: "100%", padding: "12px 0",
                  fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600,
                  background: "transparent", border: `1px solid ${COLORS.warmAccent}`,
                  color: COLORS.warmAccent, borderRadius: 8, cursor: "pointer",
                  transition: "all 0.3s",
                }}
                  onMouseEnter={e => { e.target.style.background = COLORS.warmAccent; e.target.style.color = COLORS.white; }}
                  onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = COLORS.warmAccent; }}>
                  Consultar disponibilidad
                </button>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Galeria() {
  const fotos = [
    { label: "Tambos", color: "#3A6B3A" },
    { label: "Planta de Acopio", color: "#4A7C4B" },
    { label: "Fábrica de Balanceados", color: "#5A8D5B" },
    { label: "Campos de Cultivo", color: "#6A9D6B" },
    { label: "Procesado de Soja", color: "#3A5B3A" },
    { label: "Laboratorio", color: "#4A6C4B" },
  ];

  return (
    <section id="galeria" style={{ padding: "120px 24px", background: COLORS.white }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 4, color: COLORS.accent, textTransform: "uppercase", fontWeight: 600 }}>Galería</span>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(32px, 5vw, 48px)", color: COLORS.dark, margin: "12px 0 48px", fontWeight: 700 }}>
            Nuestras instalaciones
          </h2>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, gridAutoRows: 200 }} className="gallery-grid">
          {fotos.map((f, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div style={{
                background: `linear-gradient(135deg, ${f.color}, ${f.color}CC)`,
                borderRadius: 12, height: "100%", display: "flex", alignItems: "flex-end",
                padding: 20, position: "relative", overflow: "hidden", cursor: "pointer",
                gridRow: i === 0 || i === 3 ? "span 2" : "span 1",
                transition: "transform 0.3s",
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
                onMouseLeave={e => e.currentTarget.style.transform = ""}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)" }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: COLORS.white, position: "relative", zIndex: 1 }}>{f.label}</span>
                <span style={{ position: "absolute", top: 16, right: 16, fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: 1 }}>FOTO</span>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.5}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.textMuted, textAlign: "center", marginTop: 24 }}>
            Km 343 Ruta Provincial N°3, La Cesira, Córdoba, Argentina
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function Contacto() {
  return (
    <section id="contacto" style={{ padding: "120px 24px", background: COLORS.light }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 4, color: COLORS.accent, textTransform: "uppercase", fontWeight: 600 }}>Contacto</span>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(32px, 5vw, 48px)", color: COLORS.dark, margin: "12px 0 16px", fontWeight: 700 }}>
              Trabajemos juntos
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: COLORS.textLight, maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
              Estamos a disposición para consultas sobre nuestros productos, servicios y disponibilidad de ganado.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
            {[
              { icon: "📍", title: "Ubicación", value: "Km 343 Ruta Provincial N°3\nLa Cesira, Córdoba, Argentina" },
              { icon: "📞", title: "Teléfono", value: "03382 491 316" },
              { icon: "✉️", title: "Email", value: "info@grupocalo.com.ar" },
            ].map((c, i) => (
              <div key={i} style={{
                background: COLORS.white, borderRadius: 16, padding: 32, textAlign: "center",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.04)",
              }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{c.icon}</div>
                <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: COLORS.primary, margin: "0 0 8px", letterSpacing: 1, textTransform: "uppercase" }}>{c.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.textLight, margin: 0, lineHeight: 1.6, whiteSpace: "pre-line" }}>{c.value}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div style={{ marginTop: 40, background: COLORS.white, borderRadius: 16, padding: 40, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: COLORS.dark, margin: "0 0 24px" }}>Envianos tu consulta</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="form-grid">
              {["Nombre", "Email", "Teléfono", "Asunto"].map((label, i) => (
                <div key={i}>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.textMuted, letterSpacing: 0.5, display: "block", marginBottom: 6 }}>{label}</label>
                  <input type="text" placeholder={label} style={{
                    width: "100%", padding: "12px 16px", borderRadius: 8,
                    border: "1px solid rgba(0,0,0,0.1)", fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                    outline: "none", transition: "border-color 0.3s", boxSizing: "border-box", background: COLORS.cream,
                  }}
                    onFocus={e => e.target.style.borderColor = COLORS.accent}
                    onBlur={e => e.target.style.borderColor = "rgba(0,0,0,0.1)"} />
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16 }}>
              <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.textMuted, letterSpacing: 0.5, display: "block", marginBottom: 6 }}>Mensaje</label>
              <textarea rows={4} placeholder="Tu consulta..." style={{
                width: "100%", padding: "12px 16px", borderRadius: 8,
                border: "1px solid rgba(0,0,0,0.1)", fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                outline: "none", resize: "vertical", boxSizing: "border-box", background: COLORS.cream,
              }}
                onFocus={e => e.target.style.borderColor = COLORS.accent}
                onBlur={e => e.target.style.borderColor = "rgba(0,0,0,0.1)"} />
            </div>
            <button style={{
              marginTop: 20, padding: "14px 40px",
              fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600,
              background: COLORS.primary, color: COLORS.white, border: "none",
              borderRadius: 8, cursor: "pointer", transition: "background 0.3s",
            }}
              onMouseEnter={e => e.target.style.background = COLORS.dark}
              onMouseLeave={e => e.target.style.background = COLORS.primary}>
              Enviar consulta
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      padding: "48px 24px 32px", background: COLORS.dark,
      borderTop: `3px solid ${COLORS.accent}`,
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
        <div>
          <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: COLORS.white, letterSpacing: 3 }}>CALO</span>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", margin: "6px 0 0" }}>Compañía Agroindustrial La Oriental S.A.</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)", margin: 0 }}>
            Km 343 Ruta Provincial N°3 · La Cesira, Córdoba
          </p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)", margin: "4px 0 0" }}>
            © {new Date().getFullYear()} CALO S.A. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const sections = NAV_ITEMS.map(n => n.id);
    const handler = () => {
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: COLORS.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        
        *, *::before, *::after { box-sizing: border-box; margin: 0; }
        html { scroll-behavior: smooth; }
        body { margin: 0; -webkit-font-smoothing: antialiased; }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
          .module-grid { grid-template-columns: 1fr !important; }
          .gallery-grid { grid-template-columns: 1fr 1fr !important; }
          .gallery-grid > div { grid-row: span 1 !important; }
          .form-grid { grid-template-columns: 1fr !important; }
        }
        
        @media (min-width: 769px) {
          .mobile-menu { display: none !important; }
        }

        ::selection { background: rgba(151,188,98,0.3); }
      `}</style>
      
      <Navbar activeSection={activeSection} />
      <Hero />
      <Historia />
      <Equipo />
      <Negocio />
      <Numeros />
      <GanadoVenta />
      <Galeria />
      <Contacto />
      <Footer />
    </div>
  );
}
