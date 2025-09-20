import { Link } from 'react-router-dom'

export default function Discografia() {
  const albuns = [
    {
      titulo: "São João Mastruz com Leite",
      ano: 2005,
      descricao: "Álbum que celebra as festas tradicionais de São João com clássicos do forró."
    },
    {
      titulo: "São João na Roça Mastruz com Leite",
      ano: 2005,
      descricao: "Continuação do sucesso com músicas típicas do forró pé de serra."
    },
    {
      titulo: "Ao Vivo Mastruz com Leite",
      ano: 2005,
      descricao: "Registro ao vivo da energia contagiante dos shows da banda."
    },
    {
      titulo: "Fazendo Parte das Nossas Vidas, EP. 01",
      ano: 2022,
      descricao: "Projeto de regravações que traz novos arranjos para os maiores sucessos."
    },
  ]

  return (
    <section style={{padding: 20}}>
      <header style={{marginBottom: 20}}>
        <h1>Discografia - Mastruz com Leite</h1>
        <p>Conheça alguns dos álbuns e EPs lançados pela banda ao longo dos anos.</p>
        <Link to="/" className="btn" style={{marginTop: 12}}>Voltar para Home</Link>
      </header>

      <div className="cards">
        {albuns.map((album, index) => (
          <article key={index} className="card" style={{marginBottom: 16}}>
            <h3>{album.titulo} ({album.ano})</h3>
            <p>{album.descricao}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
