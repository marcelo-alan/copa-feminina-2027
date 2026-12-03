# Copa do Mundo Feminina 2027

Site informativo sobre a Copa do Mundo Feminina de 2027, a primeira edição na América do Sul, que será realizada no Brasil de 24 de junho a 25 de julho de 2027, com 32 seleções em 8 cidades-sede.

Projeto escolar da disciplina de Desenvolvimento Web.

## Páginas

| Página | Arquivo | O que tem |
|--------|---------|-----------|
| Início | `index.html` | Apresentação, contagem regressiva para a abertura, informações de ingressos e atalhos |
| Seleções | `html/selecoes.html` | Seleções classificadas, com filtro por confederação e busca por nome |
| Sedes | `html/sedes.html` | As 8 cidades-sede e seus estádios |
| Jogos | `html/jogos.html` | Jogos do Brasil na fase de grupos e formulário de palpite |

## Estrutura do projeto

```
copa-feminina-2027/
├── index.html
├── README.md
├── css/
│   └── style.css
└── html/
    ├── selecoes.html
    ├── sedes.html
    └── jogos.html
```

## Como rodar

1. Clone o repositório:
   ```
   git clone [link do repositório]
   ```
2. Abra a pasta no VS Code.
3. Clique com o botão direito no `index.html` e escolha **Open with Live Server**.

Também dá para abrir o `index.html` direto no navegador.

## Tecnologias

- HTML5 semântico
- CSS3 (Flexbox e CSS Grid)
- JavaScript (próximas etapas)

## Características

- Layout responsivo, com ajustes para celular, tablet (a partir de 600px) e desktop (a partir de 900px)
- Cores e medidas definidas em variáveis CSS
- Menu com indicação da página atual
- Acessibilidade: link para pular ao conteúdo, foco visível nos elementos, campos de formulário com `label` e respeito à preferência de menos movimento

## Andamento

- [x] Estrutura base, cabeçalho, rodapé e hero
- [x] Contagem regressiva, ingressos e Explore a Copa (visual)
- [x] Página de sedes
- [x] Página de seleções (visual)
- [ ] Página de jogos do Brasil e formulário de palpite
- [ ] JavaScript da contagem regressiva
- [ ] JavaScript dos filtros e busca, com dados em `dados/selecoes.json`

## Padrão de commits

As mensagens seguem o formato `tipo: descrição`.

| Tipo | Quando usar | Exemplo |
|------|-------------|---------|
| `feat` | Nova parte ou funcionalidade | `feat: adiciona seção de ingressos` |
| `fix` | Correção de um erro | `fix: corrige link quebrado do menu` |
| `style` | Só formatação do código, sem mudar o resultado | `style: ajusta indentação do index.html` |
| `refactor` | Reorganiza sem mudar o que aparece | `refactor: troca div por section` |
| `docs` | Documentação | `docs: cria o README do projeto` |
| `chore` | Manutenção, pastas e configurações | `chore: cria a pasta img` |

## Fontes dos dados

- [Informe aqui os links das fontes: datas, sedes, seleções e ingressos]

## Autoria

- [Marcelo Alan] · [Desenvolvimento de sistemas] · [SENAC]