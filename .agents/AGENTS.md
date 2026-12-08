# Landing page do Coletivo Preta Velha

A landing page usa React com JavaScript e Vite. O aplicativo fica em `landing-coletivo-pv/`, dentro deste repositório.

## Estrutura

```text
landing-coletivo-pv/
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── assets/
│   ├── components/
│   │   └── Apresentacao/              # Exemplo de seção
│   │       ├── Apresentacao.jsx
│   │       └── Apresentacao.module.css
│   └── styles/
│       └── global.css
└── package.json
```

- `main.jsx` inicializa o React e importa `./styles/global.css` uma vez.
- `App.jsx` compõe a página na ordem de leitura. Use `header`, `main` e `footer` para estruturar o conteúdo. Para links internos, use âncoras como `#sobre` e IDs correspondentes nas seções.
- `components/` contém as seções da página e os componentes reutilizáveis. Use nomes em PascalCase e mantenha o JSX e o CSS Module do componente na mesma pasta.
- `assets/` contém fotos, ilustrações, logotipos e fontes importados pelo JSX ou pelo CSS. Crie subpastas, como `imagens/` ou `fontes/`, conforme o acervo crescer.
- `public/` contém arquivos que precisam de caminho fixo, como `robots.txt` ou um favicon referenciado pelo HTML.

## Estilos

- Use `styles/global.css` para os estilos base, como tipografia, margens do `body` e `box-sizing`. Declare em `:root` as variáveis CSS compartilhadas da identidade visual, como cores, fontes e espaçamentos.
- Use `NomeDoComponente.module.css` para layout, estados visuais e ajustes responsivos específicos do componente. Importe com `import styles from './NomeDoComponente.module.css'` e aplique as classes com `className={styles.nomeDaClasse}`.
- Comece o layout pela tela pequena e acrescente media queries quando o conteúdo precisar de outra disposição. Preserve o foco visível e dê texto alternativo às imagens informativas.

## Desenvolvimento

Na raiz do repositório, entre na pasta do aplicativo antes de rodar os comandos.

```sh
cd landing-coletivo-pv
npm ci
npm run dev
```

Para validar alterações no frontend, rode `npm run lint` e `npm run build` na mesma pasta.
