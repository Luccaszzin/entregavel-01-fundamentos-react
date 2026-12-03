# Entregável 01 · Fundamentos de React e Componentes

Primeira aplicação da **Trilha React** — curso *Desenvolvimento de Interfaces Dinâmicas e Reativas* (FRONTEND FAIXAS AZUIS), Semana 08.

![React](https://img.shields.io/badge/React-18.3.1-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4.21-646cff?logo=vite&logoColor=white)
![CSS puro](https://img.shields.io/badge/estilo-CSS%20puro-4f46e5)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-22c55e)

## Sobre o projeto

Este é o ponto de partida da trilha: uma página estática, montada com **componentes funcionais**, **JSX** e **props**, sem estado, sem eventos e sem bibliotecas de estilo. O objetivo do entregável não é entregar uma tela complexa, e sim mostrar que a interface pode ser descrita como uma composição de blocos pequenos e previsíveis.

São cinco componentes: `App` (a raiz que organiza tudo), `Header`, `Card`, `Lista` e `Footer`. Cada um vive em sua própria pasta dentro de `src/components/` e recebe os dados de que precisa por props — nada é buscado de fora, nada é mutado. A página apresenta os três conceitos centrais da semana (JSX, componentização e props) em cards, lista cinco objetivos do entregável e explica, em uma seção curta, o que está sendo mostrado.

**Sem Tailwind de propósito.** Este é o entregável anterior à introdução do framework de utilitários; todo o estilo foi escrito à mão em `src/index.css`, com variáveis CSS, grid responsivo e atenção a foco visível e `prefers-reduced-motion`.

## Como rodar localmente

Pré-requisito: **Node.js 18 ou superior** (o projeto foi validado com Node 24 e npm 11).

```bash
# 1. instalar as dependências
npm install

# 2. subir o servidor de desenvolvimento (http://localhost:5173)
npm run dev

# 3. gerar a versão de produção em dist/
npm run build

# 4. servir localmente o resultado do build
npm run preview
```

O build não depende de nenhuma variável de ambiente, chave de API ou serviço externo.

## Estrutura de pastas

```txt
01-fundamentos-react/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
├── README.md
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Header/
        │   └── index.jsx
        ├── Footer/
        │   └── index.jsx
        ├── Card/
        │   └── index.jsx
        └── Lista/
            └── index.jsx
```

O `Lista.css` opcional do enunciado não foi necessário: todos os estilos ficam em `src/index.css`, um único ponto de verdade, para não pulverizar CSS em arquivos minúsculos. `main.jsx` monta o React na `div#root` usando `createRoot` e `StrictMode`; `App.jsx` é o único lugar que conhece todos os componentes e distribui os dados.

## Componentes e props

| Componente | Props | O que renderiza |
| --- | --- | --- |
| `Header` | `titulo` (string, **obrigatória**)<br />`subtitulo` (string, opcional) | `<header>` com a marca **Trilha React** e a etiqueta do entregável, `<h1>` com o título e `<p>` com o subtítulo — este último só aparece se a prop for enviada. |
| `Footer` | `texto` (string, **obrigatória**)<br />`ano` (number, default `new Date().getFullYear()`) | `<footer>` com o texto institucional e o ano. Sem a prop `ano`, o ano corrente é calculado no momento da renderização. |
| `Card` | `titulo` (string)<br />`descricao` (string)<br />`tag` (string, opcional)<br />`destaque` (booleano, default `false`) | `<article>` com `<h3>`, um parágrafo de descrição e a etiqueta. Quando `destaque` é `true`, recebe a classe `card--destaque` (borda, fundo e faixa superior em degradê). |
| `Lista` | `itens` (array de strings, **obrigatório**)<br />`titulo` (string, opcional) | `<h3>` opcional + `<ul>` montada com `.map()` e `key={item}`. Com `itens.length === 0`, mostra a mensagem amigável **"Nenhum item para mostrar."** na classe `lista__vazia`. Se `itens` não for um array, é tratado como lista vazia em vez de quebrar a tela. |

`App` não recebe props: ele é a raiz, define os textos e o array de objetivos e passa tudo para os filhos.

## Conceitos praticados

- **JSX** — marcação dentro do JavaScript. Expressões ficam entre chaves (`{titulo}`, `{itens.length}`), atributos usam `className` em vez de `class` e tags sem conteúdo são autofechadas (`<input />`, `<img />`). O JSX não é uma string de HTML: é uma descrição de elementos que o React transforma em chamadas de `createElement`.
- **Componente funcional** — uma função JavaScript que começa com maiúscula e retorna JSX. Um componente por arquivo, sempre com `export default`, o que mantém os imports curtos e o arquivo fácil de localizar.
- **Props como objeto imutável** — o componente filho recebe um objeto e apenas o lê. Quem define o valor é o pai, e é isso que torna o fluxo de dados previsível: a mesma árvore de props produz sempre a mesma tela.
- **Valores padrão e renderização condicional** — `ano = new Date().getFullYear()` no `Footer` e `{subtitulo && <p>…</p>}` no `Header` mostram como lidar com props opcionais sem `if` espalhado pelo JSX.
- **Composição** — o `App` não desenha a tela inteira: ele encaixa componentes que já sabem se desenhar. Trocar o conteúdo de um card não exige tocar no `App`.
- **Raiz única e Fragment** — o retorno do `App` é envolto em `<>…</>`, porque um componente só pode devolver um elemento raiz e o Fragment evita criar uma `<div>` extra só para satisfazer essa regra.

## O que foi removido do boilerplate do Vite

O projeto foi criado com a estrutura mínima, sem passar pelo `npm create vite` (as versões estão fixadas no `package.json` justamente para o build ser reproduzível). Por isso, todo o resíduo do template padrão foi deixado de fora:

- `src/App.css` — o CSS do contador de exemplo não é usado por nenhum componente deste projeto; manter o arquivo só criaria uma segunda fonte de estilo concorrendo com `index.css`.
- `src/assets/react.svg` e `public/vite.svg` — logos que não fazem parte da identidade da trilha e que só adicionariam peso ao bundle.
- O contador, os links para `vitejs.dev` e o `console.log` de exemplo — código morto que distrai a leitura e sugere uma funcionalidade que não existe.

O critério foi simples: se um arquivo não é importado por ninguém, ele não deve estar no repositório. Isso deixa `src/` com exatamente três arquivos de aplicação (`main.jsx`, `App.jsx`, `index.css`) mais os componentes, facilita a revisão do professor e evita que um iniciante confunda o exemplo do template com o conteúdo do entregável.

## Parte 4 – Para Pensar

> Explique a diferença entre a abordagem imperativa (JavaScript puro/manipulação do DOM) e a declarativa (React). Por que o Virtual DOM otimiza a performance?

Quando escrevo JavaScript puro, eu digo ao navegador **como** chegar ao resultado: localizo o elemento com `querySelector`, limpo o que estava lá, crio cada nó com `document.createElement`, preencho o `textContent`, penduro o nó com `appendChild` e, se o array mudar depois, repito a sequência inteira. O DOM real é o meu único rascunho, e cada linha é um passo que eu preciso lembrar de desfazer ou refazer na ordem certa. Se eu esquecer o `innerHTML = ''`, os itens duplicam; se eu atualizar o contador em um lugar e esquecer o outro, a tela passa a mentir. O trabalho é meu, e o estado do programa fica espalhado entre o JavaScript e a árvore de elementos — quanto maior a tela, mais fácil é perder a sincronia entre os dois.

```js
// Imperativo: eu descrevo cada passo sobre o DOM real
const lista = document.querySelector('#objetivos')
lista.innerHTML = ''

objetivos.forEach((objetivo) => {
  const item = document.createElement('li')
  item.textContent = objetivo
  lista.appendChild(item)
})
```

```jsx
// Declarativo: eu descrevo o resultado desejado
<ul>
  {objetivos.map((objetivo) => (
    <li key={objetivo}>{objetivo}</li>
  ))}
</ul>
```

No React a lógica se inverte: eu descrevo **qual** interface deve existir para um determinado conjunto de dados e deixo o cálculo do caminho para a biblioteca. O `.map()` acima não altera nada — ele devolve uma nova descrição da lista. Quando `objetivos` muda, eu não executo passos de atualização; eu apenas renderizo de novo com o novo array, e é o React quem decide o que precisa ser tocado no DOM. A consequência prática é que a função que desenha a tela vira uma função quase pura das props e do estado: mesmo dado de entrada, mesma saída. Isso torna o código mais fácil de ler, de testar e de revisar, porque não existe uma sequência de mutações para acompanhar. O preço é que eu preciso aprender a pensar em estado e composição, e aceitar que o JSX não é uma string de HTML, mas uma descrição de elementos.

O Virtual DOM é a peça que torna essa inversão viável. Em vez de escrever direto no DOM, o React constrói uma árvore de objetos JavaScript que descreve a interface — leve, barata de criar e descartável. A cada renderização ele gera uma nova árvore e a compara com a anterior (a **reconciliação** ou *diff*), perguntando nó a nó o que mudou de fato. Só as diferenças reais são aplicadas ao DOM, e essas alterações são agrupadas (*batching*) em vez de disparadas uma a uma. Como cada escrita no DOM pode disparar `reflow` e `repaint`, e essas são operações caras, tocar o DOM uma vez com cinco mudanças custa bem menos do que cinco mutações separadas. A `key` entra exatamente aí: ela dá identidade estável a cada item, permitindo que o React saiba que o `<li>` de "Props" continua sendo o mesmo, apenas em outra posição, em vez de recriar a lista inteira.

Vale ser honesto sobre os limites: o Virtual DOM não é mágica. Comparar duas árvores também custa tempo e memória, e em páginas pequenas — como a deste entregável — a versão imperativa tem poucas linhas, roda perfeitamente bem e às vezes até tem menos overhead. O ganho aparece quando a interface cresce, quando o mesmo dado alimenta várias partes da tela e quando as atualizações ficam frequentes: aí a reconciliação com atualizações mínimas evita trabalho manual repetitivo e os bugs clássicos de sincronização. Também não adianta usar `key={index}` em listas que mudam de ordem, porque isso destrói a identidade dos itens e joga a otimização no lixo. Para mim, o valor maior do modelo declarativo nem é a performance bruta, e sim a previsibilidade: consigo olhar para o JSX e saber o que a tela mostra para cada estado possível, sem reconstruir mentalmente a sequência de mutações que levou até ali — e é isso que faz a diferença quando o projeto passa de uma página para um sistema.

## Checklist do enunciado

- [x] Primeira aplicação React criada com Vite, com as versões fixas do `package.json` (sem `npm create vite`)
- [x] No mínimo 4 componentes funcionais organizados em pastas (`Header`, `Footer`, `Card`, `Lista`), além do `App`
- [x] `Header` com `titulo` obrigatória e `subtitulo` opcional, incluindo a marca "Trilha React"
- [x] `Footer` com `texto` e `ano` com default `new Date().getFullYear()`
- [x] `Card` com `titulo`, `descricao`, `tag` opcional e `destaque` aplicando `card--destaque`
- [x] `Lista` recebendo um array de strings e renderizando `<ul>` com `.map()` e `key` única
- [x] Estado vazio com a mensagem "Nenhum item para mostrar." na classe `lista__vazia`
- [x] `Lista` não quebra a tela quando `itens` não é um array
- [x] `App` com elemento raiz único (Fragment), `<main>` em grid com 3 cards (JSX, Componentização, Props), `<section>` explicativa, lista de 5 objetivos e `Footer`
- [x] JSX aplicado: expressões `{}`, atributos `className` e tags autofechadas
- [x] CSS puro com variáveis em `:root`, `.layout`, grid `auto-fit` + `minmax(240px, 1fr)`, hover nos cards, `prefers-reduced-motion` e foco visível
- [x] Boilerplate do Vite removido (`App.css`, `src/assets/react.svg`, logos e contador)
- [x] Textos da interface em português do Brasil
- [x] README com descrição, instruções, estrutura, tabela de props, conceitos e a Parte 4
- [x] Dependências instaladas com `npm install` e scripts `dev`, `build` e `preview` configurados

## Trilha de entregáveis

| Entregável | Repositório |
| --- | --- |
| 01 · Fundamentos de React | https://github.com/Luccaszzin/entregavel-01-fundamentos-react |
| 02 · Design System com Tailwind | https://github.com/Luccaszzin/entregavel-02-design-system-tailwind |
| 03 · Interatividade e useState | https://github.com/Luccaszzin/entregavel-03-interatividade-usestate |
| 04 · Lifting State Up e useEffect | https://github.com/Luccaszzin/entregavel-04-lifting-state-useeffect |
| 05 · React Router e SPA | https://github.com/Luccaszzin/entregavel-05-react-router-spa |
| 06 · Consumo de API Pública | https://github.com/Luccaszzin/entregavel-06-consumo-api-publica |
| 07 e 08 · Projeto Final | https://github.com/Luccaszzin/projeto-final-pokedex |

Deploy do projeto final: https://luccaszzin.github.io/projeto-final-pokedex/

## Licença

Código disponibilizado sob a licença MIT, para fins de estudo.
