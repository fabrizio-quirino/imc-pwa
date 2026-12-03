# Faixa: acompanhe seu IMC

Progressive Web App que calcula o IMC em uma API, mostra em que faixa ele está e guarda a evolução.
Funciona sem internet e pode ser instalada como app.

Atividade "Modelos de Distribuição" da disciplina Intelligent Web Development (Faculdade Impacta).

- **App publicado:** https://imc-pwa-nu.vercel.app
- **Abordagem escolhida:** Progressive Web App (PWA)
- **Framework:** React com Vite

## A abordagem

Uma PWA é uma aplicação baseada em SPA que usa serviços do navegador para melhorar a experiência.
Neste projeto:

| Parte | O que faz | Onde está |
| --- | --- | --- |
| SPA | Uma única página. O React troca as telas sem recarregar e busca o cálculo em JSON. | `src/` |
| Service worker | Fica entre o app e a rede e responde com os arquivos guardados. | `public/sw.js` |
| Cache | Guarda HTML, CSS, JavaScript, fontes e ícones na primeira visita. | Cache API, em `public/sw.js` |
| Manifest | Informa nome, ícones e cores para o sistema instalar o site como app. | `public/manifest.webmanifest` |
| Card de instalação | Mostra o botão "Instalar" ou o passo a passo de cada navegador. | `src/componentes/CardInstalacao.jsx` |

```
            navegador                                servidor (Vercel)
 ┌──────────────────────────────────┐
 │  App React ──► Service worker ───┼──────────►  arquivos estáticos
 │     │               │            │             (só na instalação ou atualização)
 │     │             Cache          │
 │     └── POST /api/imc ───────────┼──────────►  função que calcula e classifica
 │     └── localStorage (histórico) │
 └──────────────────────────────────┘
```

### Por que PWA

- **Em relação à SPA pura:** abre sem internet e pode ser instalada.
- **Em relação a SSR:** as telas dependem de dados que só existem no aparelho, então não há o que renderizar no servidor.
- **Em relação a SSG:** o conteúdo muda a cada medida, e não a cada publicação.

### Limites

- A primeira visita precisa de internet.
- O histórico fica em um navegador só. Não há sincronização, e limpar os dados do site o apaga.
- No iPhone, o Safari não permite abrir a instalação por um botão. O card mostra o passo a passo.

## Cálculo

`IMC = peso / altura²`

| IMC (kg/m²) | Classificação |
| --- | --- |
| menor que 18,5 | Magreza |
| de 18,5 até 24,9 | Normal |
| acima de 24,9 até 30 | Sobrepeso |
| maior que 30 | Obesidade |

O enunciado repete 24,9 em duas faixas e não define o valor 30. Aqui, 24,9 é Normal e 30 é Sobrepeso.

Com internet, quem calcula é a API. Sem internet, o app usa a mesma regra (`shared/imc.js`) no aparelho
e marca a medida como offline.

### `POST /api/imc`

```json
{ "peso": 70, "altura": 1.75 }
```

Resposta `200`:

```json
{ "peso": 70, "altura": 1.75, "imc": 22.86, "classificacao": "Normal" }
```

Entrada inválida devolve `400` com `{ "erros": ["..."] }`.

## Como executar

Requisito: Node.js 22 ou superior.

```bash
npm install
npm run dev
```

O service worker só é registrado na versão de produção. Para testar o modo offline:

```bash
npm run build
npm run preview
```

Abra http://localhost:4173, encerre o servidor e recarregue a página.

Testes das regras, da API e do cálculo offline:

```bash
npm test
```
