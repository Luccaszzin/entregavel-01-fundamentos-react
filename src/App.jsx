import Header from './components/Header'
import Card from './components/Card'
import Lista from './components/Lista'
import Footer from './components/Footer'

// Os dados ficam fora do componente: App apenas os distribui via props.
const objetivos = [
  'Entender o que é JSX e como expressões aparecem dentro das chaves',
  'Criar componentes funcionais em arquivos e pastas próprios',
  'Passar dados de um componente pai para um filho via props',
  'Compor a interface a partir de blocos pequenos e reutilizáveis',
  'Renderizar listas com .map() e uma key estável para cada item',
]

function App() {
  return (
    <>
      <Header
        titulo="Fundamentos de React e Componentes"
        subtitulo="Uma página montada com componentes funcionais, JSX e props — sem bibliotecas de estilo, apenas CSS puro."
      />

      <main className="layout conteudo">
        <section className="apresentacao">
          <h2 className="apresentacao__titulo">O que é esta aplicação?</h2>
          <p>
            É a primeira página da trilha React: um único <code>App</code> que compõe
            quatro componentes funcionais — <code>Header</code>, <code>Card</code>,{' '}
            <code>Lista</code> e <code>Footer</code> — para apresentar os conceitos da
            semana. Ainda não há estado nem eventos: tudo o que aparece na tela vem das
            props definidas aqui no topo.
          </p>
          <p>
            A ideia é enxergar a interface como composição. Cada bloco tem uma
            responsabilidade pequena, recebe apenas os dados de que precisa e devolve
            JSX; o React se encarrega de transformar essa descrição em DOM.
          </p>
        </section>

        <div className="cards">
          <Card
            titulo="JSX"
            tag="Sintaxe"
            descricao="Uma sintaxe que mistura marcação e JavaScript: cada expressão entre chaves é avaliada e o resultado entra na árvore de elementos que o React monta."
          />
          <Card
            titulo="Componentização"
            tag="Arquitetura"
            destaque
            descricao="A interface é dividida em funções pequenas que retornam JSX. Cada uma cuida de uma parte da tela e pode ser reaproveitada sem copiar código."
          />
          <Card
            titulo="Props"
            tag="Dados"
            descricao="São o canal de entrada do componente: um objeto somente leitura que o pai envia e o filho usa para se renderizar, sem alterá-lo."
          />
        </div>

        <Lista titulo="Objetivos deste entregável" itens={objetivos} />
      </main>

      <Footer texto="Entregável 1 · Fundamentos de React — Desenvolvimento de Interfaces Dinâmicas e Reativas" />
    </>
  )
}

export default App
