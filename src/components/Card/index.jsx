function Card({ titulo, descricao, tag, destaque = false }) {
  const classes = destaque ? 'card card--destaque' : 'card'

  return (
    <article className={classes}>
      {tag && <span className="card__tag">{tag}</span>}
      <h3 className="card__titulo">{titulo}</h3>
      <p className="card__descricao">{descricao}</p>
    </article>
  )
}

export default Card
