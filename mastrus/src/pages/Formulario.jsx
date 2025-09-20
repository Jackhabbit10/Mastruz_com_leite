import { useState } from 'react'

export default function FormularioFeedback() {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    avaliacao: '5',
    comentarios: '',
    aceitaTermos: false,
  })
  const [erros, setErros] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [enviado, setEnviado] = useState(null)

  function validar(data) {
    const e = {}
    if (!data.nome.trim()) e.nome = 'Informe seu nome.'
    if (!data.email.trim()) e.email = 'Informe seu email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) e.email = 'Email inválido.'
    if (!data.comentarios.trim() || data.comentarios.trim().length < 10) e.comentarios = 'O comentário deve ter pelo menos 10 caracteres.'
    if (!data.aceitaTermos) e.aceitaTermos = 'É necessário aceitar os termos.'
    return e
  }

  function handleChange(ev) {
    const { name, value, type, checked } = ev.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    const e = validar(form)
    setErros(e)
    if (Object.keys(e).length > 0) return

    setEnviando(true)
    // simulação de POST
    await new Promise(r => setTimeout(r, 400))
    setEnviando(false)
    setEnviado({ ...form, data: new Date().toLocaleString() })
    setForm({ nome: '', email: '', avaliacao: '5', comentarios: '', aceitaTermos: false })
  }

  return (
    <section>
      <h1>Formulário de Feedback</h1>
      <p style={{ marginTop: 8 }}>
        Por favor, nos dê seu feedback. Campos com * são obrigatórios.
      </p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="nome">Nome *</label>
          <input
            id="nome"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            placeholder="Seu nome completo"
          />
          {erros.nome && <small className="error">{erros.nome}</small>}
        </div>

        <div className="field">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="seu@email.com"
          />
          {erros.email && <small className="error">{erros.email}</small>}
        </div>

        <div className="field">
          <label htmlFor="avaliacao">Avaliação *</label>
          <select
            id="avaliacao"
            name="avaliacao"
            value={form.avaliacao}
            onChange={handleChange}
          >
            <option value="5">Excelente</option>
            <option value="4">Bom</option>
            <option value="3">Regular</option>
            <option value="2">Ruim</option>
            <option value="1">Péssimo</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="comentarios">Comentários *</label>
          <textarea
            id="comentarios"
            name="comentarios"
            value={form.comentarios}
            onChange={handleChange}
            rows={6}
            placeholder="Escreva seu feedback aqui..."
          ></textarea>
          {erros.comentarios && <small className="error">{erros.comentarios}</small>}
        </div>

        <div className="field checkbox">
          <label>
            <input
              type="checkbox"
              name="aceitaTermos"
              checked={form.aceitaTermos}
              onChange={handleChange}
            />
            Aceito os termos *
          </label>
          {erros.aceitaTermos && <small className="error">{erros.aceitaTermos}</small>}
        </div>

        <button className="btn" type="submit" disabled={enviando}>
          {enviando ? 'Enviando...' : 'Enviar Feedback'}
        </button>
      </form>

      {enviado && (
        <div className="success">
          <h3>Feedback enviado com sucesso!</h3>
          <p>
            <strong>Data:</strong> {enviado.data}
          </p>
          <pre>{JSON.stringify(enviado, null, 2)}</pre>
        </div>
      )}
    </section>
  )
}
