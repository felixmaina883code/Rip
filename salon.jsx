import { useState } from "react";

const services = [
  { name: "Hair Styling", desc: "Cuts, blowouts & styling for all hair types.", emoji: "✂️" },
  { name: "Hair Colouring", desc: "Highlights, balayage & full colour treatments.", emoji: "🎨" },
  { name: "Facial Treatment", desc: "Deep cleansing & rejuvenating facials.", emoji: "✨" },
  { name: "Manicure & Pedicure", desc: "Classic and gel nail care for hands & feet.", emoji: "💅" },
  { name: "Massage Therapy", desc: "Relaxing full body & deep tissue massages.", emoji: "🧖" },
  { name: "Waxing", desc: "Smooth, long-lasting hair removal services.", emoji: "🌸" },
];

const photos = [
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1571290274554-6a2eaa771e5f?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=800&auto=format&fit=crop&q=80",
];

const grad = "linear-gradient(135deg, #f43f8e, #a855f7)";

export default function App() {
  const [showServices, setShowServices] = useState(false);

  return (
    <div style={{ width: "100%", minHeight: "100vh", background: "#fafafa", fontFamily: "Georgia, serif", paddingBottom: 60 }}>

      {/* HERO IMAGE */}
      <div style={{ width: "90%", overflow: "hidden", borderRadius: 30, margin: "30px auto 0", boxShadow: "0 8px 30px rgba(0,0,0,0.15)" }}>
        <img
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&auto=format&fit=crop&q=80"
          alt="Salon service"
          style={{ width: "100%", height: 420, objectFit: "cover", display: "block" }}
        />
      </div>

      {/* TITLE */}
      <h1 style={{
        textAlign: "center", paddingTop: 36, fontSize: "2.6rem", fontWeight: 900,
        letterSpacing: 3, textTransform: "uppercase",
        background: grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        backgroundClip: "text", margin: "0 20px",
      }}>
        Kijani Spar and Beauty Salon
      </h1>
      <p style={{ textAlign: "center", color: "#999", fontSize: "1rem", marginTop: 8, letterSpacing: 1 }}>
        ✦ Beauty · Wellness · Confidence ✦
      </p>

      {/* VIEW OUR SERVICES BUTTON */}
      <div style={{ textAlign: "center", marginTop: 36 }}>
        <button onClick={() => setShowServices(!showServices)} style={{
          padding: "16px 40px", fontSize: "1rem", fontWeight: 700, letterSpacing: 2,
          textTransform: "uppercase", background: grad, color: "#fff", border: "none",
          borderRadius: 50, cursor: "pointer", boxShadow: "0 4px 15px rgba(168,85,247,0.35)",
        }}>
          {showServices ? "Hide Services" : "View Our Services"}
        </button>
      </div>

      {/* SERVICES DROPDOWN */}
      {showServices && (
        <div style={{ width: "90%", margin: "30px auto 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20 }}>
            {services.map((s, i) => (
              <div key={i} style={{
                background: "#fff", borderRadius: 20, padding: 24,
                boxShadow: "0 4px 15px rgba(0,0,0,0.07)", borderLeft: "5px solid #f43f8e",
              }}>
                <div style={{ fontSize: "1.8rem", marginBottom: 8 }}>{s.emoji}</div>
                <h3 style={{ margin: "0 0 8px", fontSize: "1.05rem", fontWeight: 700, color: "#a855f7" }}>{s.name}</h3>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#666", lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PHOTOS - stacked vertically */}
      <div style={{ width: "90%", margin: "50px auto 0" }}>
        <h2 style={{
          textAlign: "center", fontSize: "1.6rem", fontWeight: 800, marginBottom: 24,
          background: grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
        }}>
          Our Work
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {photos.map((url, i) => (
            <div key={i} style={{ borderRadius: 24, overflow: "hidden", boxShadow: "0 6px 20px rgba(0,0,0,0.1)" }}>
              <img src={url} alt={`Photo ${i + 1}`} style={{ width: "100%", height: 280, objectFit: "cover", display: "block" }} />
            </div>
          ))}
        </div>
      </div>

      {/* CONTACT - stacked vertically */}
      <div style={{ width: "90%", margin: "50px auto 0" }}>
        <h2 style={{
          textAlign: "center", fontSize: "1.6rem", fontWeight: 800, marginBottom: 24,
          background: grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
        }}>
          Contact Us
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* WhatsApp */}
          <a href="https://wa.me/254743657074" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
            <div style={{ background: "#fff", borderRadius: 20, padding: "20px 24px", boxShadow: "0 4px 15px rgba(0,0,0,0.07)", display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: "2rem" }}>💬</span>
              <div>
                <div style={{ fontWeight: 700, color: "#25D366", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: 1 }}>WhatsApp</div>
                <div style={{ color: "#333", fontWeight: 600, fontSize: "1rem" }}>0743 657 074</div>
              </div>
            </div>
          </a>

          {/* Phone */}
          <a href="tel:+254743657074" style={{ textDecoration: "none" }}>
            <div style={{ background: "#fff", borderRadius: 20, padding: "20px 24px", boxShadow: "0 4px 15px rgba(0,0,0,0.07)", display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: "2rem" }}>📞</span>
              <div>
                <div style={{ fontWeight: 700, color: "#a855f7", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: 1 }}>Phone</div>
                <div style={{ color: "#333", fontWeight: 600, fontSize: "1rem" }}>0743 657 074</div>
              </div>
            </div>
          </a>

          {/* Email */}
          <a href="mailto:felixmaina014@gmail.com" style={{ textDecoration: "none" }}>
            <div style={{ background: "#fff", borderRadius: 20, padding: "20px 24px", boxShadow: "0 4px 15px rgba(0,0,0,0.07)", display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: "2rem" }}>✉️</span>
              <div>
                <div style={{ fontWeight: 700, color: "#a855f7", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: 1 }}>Email</div>
                <div style={{ color: "#333", fontWeight: 600, fontSize: "0.95rem" }}>felixmaina014@gmail.com</div>
              </div>
            </div>
          </a>

          {/* Facebook */}
          <a href="https://facebook.com/felixmaina" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
            <div style={{ background: "#fff", borderRadius: 20, padding: "20px 24px", boxShadow: "0 4px 15px rgba(0,0,0,0.07)", display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: "2rem" }}>📘</span>
              <div>
                <div style={{ fontWeight: 700, color: "#a855f7", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: 1 }}>Facebook</div>
                <div style={{ color: "#333", fontWeight: 600, fontSize: "1rem" }}>Felix Maina</div>
              </div>
            </div>
          </a>

        </div>
      </div>

      {/* FOOTER */}
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <p style={{ color: "#ccc", fontSize: "0.85rem", letterSpacing: 1 }}>
          © 2025 Kijani Spar and Beauty Salon · All Rights Reserved
        </p>
      </div>

    </div>
  );
}
