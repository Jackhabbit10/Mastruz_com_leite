import React from "react";

const fotos = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    alt: "Show ao vivo da banda Mastruz com Leite",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    alt: "Músicos tocando forró no palco",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80",
    alt: "Público animado em show",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=800&q=80",
    alt: "Bastidores da banda Mastruz com Leite",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1529257414774-5c7f5ec8a2fa?auto=format&fit=crop&w=800&q=80",
    alt: "Instrumentos musicais no palco",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80",
    alt: "Multidão curtindo show",
  },
];

export default function MuralFotos() {
  return (
    <section style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ color: "#b02e0c", fontFamily: "'Impact', Arial Black, sans-serif", marginBottom: 24, textTransform: "uppercase", letterSpacing: 2 }}>
        Mural de Fotos - Mastruz com Leite
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: 16,
        }}
      >
        {fotos.map(({ id, src, alt }) => (
          <figure
            key={id}
            style={{
              margin: 0,
              borderRadius: 8,
              overflow: "hidden",
              boxShadow: "0 4px 10px rgba(176, 46, 12, 0.5)",
              cursor: "pointer",
              transition: "transform 0.3s ease",
              backgroundColor: "#2c2c2c",
            }}
            tabIndex={0}
            aria-label={alt}
            onKeyDown={(e) => {
              if (e.key === "Enter") window.open(src, "_blank");
            }}
            onClick={() => window.open(src, "_blank")}
          >
            <img
              src={src}
              alt={alt}
              style={{ width: "100%", height: "auto", display: "block", transition: "transform 0.3s ease" }}
              loading="lazy"
            />
            <figcaption
              style={{
                padding: 8,
                color: "#f4a261",
                fontWeight: "bold",
                fontFamily: "'Georgia', serif",
                backgroundColor: "rgba(0,0,0,0.6)",
                textAlign: "center",
              }}
            >
              {alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
