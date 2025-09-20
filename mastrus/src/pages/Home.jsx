import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <header style={{marginBottom: 18}}>
        <h1>Mastruz com Leite</h1>
        <img 
          src="https://p2.trrsf.com/image/fget/cf/774/0/images.terra.com/2023/06/05/1810731693-mastruz-com-leite-divulgacao-onerpm.jpg" 
          alt="Foto da banda Mastruz com Leite" 
          style={{width:"50%", borderRadius:"16px", margin:"20px 0"}} 
        />
        <p>
          Mastruz com Leite é uma banda que mistura ritmos tradicionais brasileiros com influências contemporâneas, criando um som único e envolvente.
        </p>
        <div style={{display:'flex', gap:12, marginTop:12, flexWrap:'wrap'}}>
          <Link className="btn" to="/discografia">Discografia</Link>
          <Link className="btn" to="/agenda">Agenda</Link>
          <Link className="btn" to="/fotos">Fotos</Link>
            <Link className="btn" to="/premios">Prêmios</Link>
        </div>
      </header>

      <div className="cards">
        <article className="card">
          <h3>História</h3>
          <p>A banda foi formada em 2015 com o objetivo de valorizar a cultura nordestina através da música.</p>
        </article>
        <article className="card">
          <h3>Integrantes</h3>
          <p>João Mastrus (voz), Maria Leite (acordeon), Carlos Silva (bateria) e Ana Souza (baixo).</p>
        </article>
        <article className="card">
          <h3>Estilo Musical</h3>
          <p>Forró pé de serra, baião e toques contemporâneos com letras que falam do cotidiano e da tradição.</p>
        </article>
      </div>

      <section style={{marginTop:24}}>
        <h2>Depoimentos</h2>
        <ul style={{marginTop:8, lineHeight:1.8}}>
          <li>“Mastruz com Leite revive o forró com autenticidade e energia.”</li>
          <li>“Show emocionante, mistura perfeita entre o tradicional e o moderno.”</li>
          <li>“Uma banda que representa o coração do Nordeste brasileiro.”</li>
        </ul>
      </section>
    </section>
  )
}
