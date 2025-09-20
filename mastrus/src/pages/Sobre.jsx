import React from 'react';

export default function App() {
  return (
    <div style={styles.appContainer}>
      <nav style={styles.navbar}>
        Mastrus com Leite
      </nav>

      <main style={styles.mainContent}>
        <h1 style={styles.title}>Mastrus com Leite</h1>

        <p style={styles.paragraph}>
          A <strong>Mastrus com Leite</strong> é uma banda formada em 2017 que traz uma mistura única de ritmos brasileiros com uma pegada moderna e experimental.
          Nosso som atravessa fronteiras, combinando a força do rock com elementos do jazz, samba e música eletrônica.
        </p>

        <Section title="Nossa História">
          <p style={styles.paragraph}>
            Começamos como um grupo de amigos que se reuniam para jam sessions nas noites cariocas, e logo conquistamos um público fiel com shows energéticos e letras que falam de amor, cidade e resistência.
            Já lançamos três álbuns independentes e tocamos em festivais pelo Brasil.
          </p>
        </Section>

        <Section title="Integrantes">
          <ul style={styles.list}>
            <li>João Mastrus — vocal e guitarra</li>
            <li>Maria Leite — baixo e backing vocals</li>
            <li>Pedro Drum — bateria e percussão</li>
            <li>Ana Keys — teclados e samples</li>
          </ul>
        </Section>
      </main>

      <footer style={styles.footer}>
        © 2025 Mastrus com Leite - Todos os direitos reservados.
      </footer>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section style={{ marginBottom: 28 }}>
      <h2 style={styles.sectionTitle}>{title}</h2>
      {children}
    </section>
  );
}

const styles = {
  appContainer: {
    backgroundColor: '#0A1F2E',
    minHeight: '100vh',
    color: '#E0F2F1',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    display: 'flex',
    flexDirection: 'column',
  },
  navbar: {
    backgroundColor: '#064A3B',
    padding: '14px 32px',
    fontWeight: '700',
    fontSize: '1.75rem',
    color: '#FFD54F',
    boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
  },
  mainContent: {
    flex: 1,
    maxWidth: 900,
    margin: '32px auto',
    padding: 24,
    borderRadius: 16,
    boxShadow: '0 0 25px rgba(0, 150, 136, 0.6)',
    backgroundColor: 'rgba(10, 31, 46, 0.85)',
    lineHeight: 1.6,
    display: 'flex',
    flexDirection: 'column',
  },
  title: {
    color: '#FFD54F',
    fontWeight: '900',
    fontSize: '3rem',
    marginBottom: 24,
  },
  paragraph: {
    fontSize: '1.1rem',
    marginBottom: 24,
    color: '#B2DFDB',
  },
  sectionTitle: {
    color: '#FFD54F',
    marginBottom: 12,
    borderBottom: '2px solid #FFD54F',
    paddingBottom: 6,
    fontSize: '1.75rem',
  },
  list: {
    marginLeft: 24,
    color: '#B2DFDB',
    fontWeight: 600,
    fontSize: '1.1rem',
    lineHeight: 1.6,
  },
  footer: {
    backgroundColor: '#0A1F2E',
    color: '#B2DFDB',
    padding: '14px 24px',
    textAlign: 'center',
    borderTop: '1px solid #34d399',
    fontWeight: 600,
  },
};
