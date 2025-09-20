import { Link } from 'react-router-dom'

const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

// Exemplo de eventos fictícios (dia do mês -> evento)
const eventos = {
  3: "Show em Fortaleza",
  7: "Lançamento do novo álbum",
  12: "Festival de Forró",
  18: "Gravação ao vivo",
  25: "Ensaio aberto para fãs",
}

export default function Agenda() {
  // Vamos criar o calendário para o mês de setembro de 2025, por exemplo
  const ano = 2025
  const mes = 8 // setembro (0-based index: janeiro = 0)

  // Primeiro dia do mês
  const primeiroDia = new Date(ano, mes, 1).getDay()
  // Quantos dias tem o mês
  const totalDias = new Date(ano, mes + 1, 0).getDate()

  // Montar o calendário em semanas (linhas)
  const semanas = []
  let diaAtual = 1 - primeiroDia

  while (diaAtual <= totalDias) {
    const diasSemanaAtual = []
    for (let i = 0; i < 7; i++) {
      if (diaAtual > 0 && diaAtual <= totalDias) {
        diasSemanaAtual.push(diaAtual)
      } else {
        diasSemanaAtual.push(null)
      }
      diaAtual++
    }
    semanas.push(diasSemanaAtual)
  }

  return (
    <section className="container my-4">
      <header className="mb-4">
        <h1>Agenda - Setembro 2025</h1>
        <Link to="/" className="btn btn-secondary mt-2">Voltar para Home</Link>
      </header>

      <table className="table table-bordered text-center">
        <thead className="table-light">
          <tr>
            {diasSemana.map((dia) => (
              <th key={dia}>{dia}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {semanas.map((semana, i) => (
            <tr key={i}>
              {semana.map((dia, idx) => (
                <td
                  key={idx}
                  style={{
                    verticalAlign: 'top',
                    height: '100px',
                    backgroundColor: eventos[dia] ? '#d1e7dd' : undefined,
                    cursor: eventos[dia] ? 'pointer' : undefined,
                  }}
                  title={eventos[dia] || ''}
                >
                  {dia && (
                    <>
                      <div className="fw-bold">{dia}</div>
                      {eventos[dia] && (
                        <small className="text-success">{eventos[dia]}</small>
                      )}
                    </>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
