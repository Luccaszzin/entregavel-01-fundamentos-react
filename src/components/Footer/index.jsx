function Footer({ texto, ano = new Date().getFullYear() }) {
  return (
    <footer className="footer">
      <div className="layout footer__conteudo">
        <p className="footer__texto">{texto}</p>
        <p className="footer__ano">© {ano} · Trilha React</p>
      </div>
    </footer>
  )
}

export default Footer
