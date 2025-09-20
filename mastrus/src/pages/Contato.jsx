export default function Contato() {
  return (
    <section>
      <h1>Contato - Mastruz com Leite</h1>
      <p style={{ marginTop: 8 }}>
        Quer falar com a gente? Entre em contato pelos canais abaixo e vamos juntos nessa viagem musical!
      </p>

      <div className="cards" style={{ marginTop: 12 }}>
        <article className="card">
          <h3>Informações</h3>
          <ul style={{ marginTop: 8, lineHeight: 1.8 }}>
            <li><strong>Email:</strong> contato@mastruzcomleite.com</li>
            <li><strong>Telefone:</strong> (11) 98765-4321</li>
            <li><strong>Endereço:</strong> Rua da Música, 456 - São Paulo/SP</li>
          </ul>
        </article>

        <article className="card">
          <h3>Horário de Atendimento</h3>
          <ul style={{ marginTop: 8, lineHeight: 1.8 }}>
            <li>Segunda a Sexta: 10h às 20h</li>
            <li>Sábados: 10h às 14h</li>
            <li>Domingos e feriados: descanso para recarregar a energia!</li>
          </ul>
        </article>

        <article className="card">
          <h3>Redes Sociais</h3>
          <ul style={{ marginTop: 8, lineHeight: 1.8 }}>
            <li>
              Instagram:{" "}
              <a
                href="https://instagram.com/mastruzcomleite"
                target="_blank"
                rel="noreferrer"
                style={{ color: "#f4a261" }}
              >
                @mastruzcomleite
              </a>
            </li>
            <li>
              YouTube:{" "}
              <a
                href="https://youtube.com/mastruzcomleite"
                target="_blank"
                rel="noreferrer"
                style={{ color: "#f4a261" }}
              >
                youtube.com/mastruzcomleite
              </a>
            </li>
            <li>
              Facebook:{" "}
              <a
                href="https://facebook.com/mastruzcomleite"
                target="_blank"
                rel="noreferrer"
                style={{ color: "#f4a261" }}
              >
                facebook.com/mastruzcomleite
              </a>
            </li>
          </ul>
        </article>
      </div>

      <section style={{ marginTop: 24 }}>
        <h2>Perguntas Frequentes</h2>

        <details style={{ marginTop: 10 }}>
          <summary>Como contratar a banda para um evento?</summary>
          <div style={{ marginTop: 8 }}>
            Você pode enviar um email para <strong>contato@mastruzcomleite.com</strong> ou ligar no número acima para solicitar orçamento e disponibilidade.
          </div>
        </details>

        <details style={{ marginTop: 10 }}>
          <summary>Quais estilos musicais a banda toca?</summary>
          <div style={{ marginTop: 8 }}>
            Nosso repertório é focado em forró, sertanejo e música regional nordestina, com muita energia e animação!
          </div>
        </details>

        <details style={{ marginTop: 10 }}>
          <summary>Posso solicitar músicas específicas?</summary>
          <div style={{ marginTop: 8 }}>
            Claro! Durante os shows adoramos receber pedidos especiais para deixar a festa ainda mais personalizada.
          </div>
        </details>
      </section>
    </section>
  );
}
