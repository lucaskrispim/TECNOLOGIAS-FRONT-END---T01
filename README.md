# PluvIA — Sistema de Previsão de Chuva com IA

Página de apresentação do projeto de TCC, desenvolvida como **Tarefa 1** da disciplina de
Tecnologias Front-End, utilizando **HTML + Bootstrap 5 + TypeScript** (sem frameworks como
React, Angular ou Vue).

## 📖 Sobre o projeto de TCC

O **PluvIA** é um sistema de alertas de chuvas que combina dados de **modelos meteorológicos**
com algoritmos de **Machine Learning** para antecipar eventos de precipitação intensa e
notificar a população e os órgãos responsáveis, contribuindo para a prevenção de alagamentos
e deslizamentos.

## 🖥️ Estrutura da página (Bootstrap)

- **Navbar** fixa no topo com três seções: *Sobre o Projeto*, *Funcionalidades* e *Contato*.
- **Seção de apresentação** com título, subtítulo, descrição e imagem ilustrativa (SVG).
- **Seção de cards** com o sistema de **grid** do Bootstrap (9 cards), cobrindo
  funcionalidades, tecnologias e benefícios do projeto.
- **Rodapé** ocupando 100% da largura, com nome, curso, semestre, e-mail e redes profissionais.

## ⚡ Funcionalidades em TypeScript

O arquivo [`src/main.ts`](src/main.ts) implementa:

1. **Sistema de filtros e busca nos cards** *(funcionalidade principal)* — os cards são
   descritos por uma `interface CardInfo` tipada, renderizados dinamicamente e podem ser
   filtrados por categoria (`funcionalidade | tecnologia | beneficio`) ou por texto livre.
2. **Tema claro/escuro** *(bônus)* — botão na navbar que alterna o atributo
   `data-bs-theme` via TypeScript.
3. **Data atual formatada** *(bônus)* — exibe "Hoje é D de Mês de AAAA" na seção de
   apresentação.

Conceitos de TypeScript utilizados: `interface`, `type` (union types e literais),
`Record<K, V>`, tipagem de funções e parâmetros, generics em `querySelectorAll<T>`,
narrowing com checagem de `null` e operador `??`.

## 🚀 Como executar

```bash
# instalar dependências (apenas o compilador TypeScript)
npm install

# compilar o TypeScript (gera dist/main.js)
npm run build

# abrir a página — basta abrir o index.html no navegador, ou:
npx serve .
```

## 📂 Estrutura de arquivos

```
├── index.html        # Página única (Bootstrap via CDN)
├── img/logo.svg      # Imagem ilustrativa do projeto
├── src/main.ts       # Código-fonte TypeScript
├── dist/main.js      # JavaScript compilado (carregado pelo HTML)
├── tsconfig.json     # Configuração do compilador (strict mode)
└── package.json
```

## 👤 Autor

**Lucas Wilman da Silva Crispim**
Pós-Graduação em Desenvolvimento Web e Mobile
📧 lucaskrispim@hotmail.com
