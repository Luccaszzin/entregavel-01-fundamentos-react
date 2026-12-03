function Lista({ itens, titulo }) {
  // Blindagem simples: se a prop não vier como array, a tela não quebra.
  const itensSeguros = Array.isArray(itens) ? itens : []

  return (
    <section className="lista">
      {titulo && <h3 className="lista__titulo">{titulo}</h3>}

      {itensSeguros.length === 0 ? (
        <p className="lista__vazia">Nenhum item para mostrar.</p>
      ) : (
        <ul className="lista__itens">
          {itensSeguros.map((item) => (
            <li className="lista__item" key={item}>
              {item}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Lista
