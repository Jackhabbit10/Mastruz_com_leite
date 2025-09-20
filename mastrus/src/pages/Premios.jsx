import { Link } from "react-router-dom";

const premios = [
  {
    id: 1,
    titulo: "Melhor Banda de Forró",
    ano: 2019,
    descricao: "Recebemos o prêmio de Melhor Banda de Forró no Prêmio da Música Brasileira.",
    imagem: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    titulo: "Disco de Ouro",
    ano: 2021,
    descricao: "Certificado Disco de Ouro pelo álbum 'Forró É Massa'.",
    imagem: "https://images.unsplash.com/photo-1515165562835-c3a1beed00ae?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    titulo: "Prêmio do Público",
    ano: 2023,
    descricao: "Premiação concedida pelo público durante o Festival Nacional de Forró.",
    imagem: "https://images.unsplash.com/photo-1526403223604-88bdfd4dcd98?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Premios() {
  return (
    <section className="container my-4" style={{ maxWidth: 900, margin: "0 auto" }}>
      <header className="mb-4" style={{ textAlign: "center" }}>
        <h1 style={{ color: "#b02e0c", fontFamily: "'Impact', Arial Black, sans-serif", marginBottom: 12 }}>
          Prêmios e Reconhecimentos
        </h1>
        <p style={{ fontStyle: "italic", color: "#555" }}>
          Celebrando as conquistas da banda Mastruz com Leite ao longo dos anos.
        </p>
        <Link to="/" className="btn btn-secondary mt-3">
          Voltar para Home
        </Link>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {premios.map(({ id, titulo, ano, descricao, imagem }) => (
          <article
            key={id}
            style={{
              boxShadow: "0 4px 10px rgba(176, 46, 12, 0.4)",
              borderRadius: 8,
              overflow: "hidden",
              backgroundColor: "#fff3e0",
              cursor: "default",
            }}
          >
            <img
              src={imagem}
              alt={titulo}
              style={{ width: "100%", height: "180px", objectFit: "cover" }}
              loading="lazy"
            />
            <div style={{ padding: 16 }}>
              <h3 style={{ color: "#b02e0c", marginBottom: 6 }}>
                {titulo} <small style={{ fontWeight: "normal", fontSize: "0.85rem", color: "#666" }}>({ano})</small>
              </h3>
              <p style={{ color: "#333", fontSize: "0.95rem", lineHeight: 1.4 }}>
                {descricao}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
