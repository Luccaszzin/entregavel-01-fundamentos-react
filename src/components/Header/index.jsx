function Header({ titulo, subtitulo }) {
  return (
    <header className="header">
      <div className="layout header__conteudo">
        <div className="header__marca">
          <span className="header__logo" aria-hidden="true">
            R
          </span>
          <span className="header__nome">Trilha React</span>
          <span className="header__etiqueta">Entregável 1 · Semana 08</span>
        </div>

        <h1 className="header__titulo">{titulo}</h1>

        {subtitulo && <p className="header__subtitulo">{subtitulo}</p>}
      </div>
    </header>
  )
}

export default Header
