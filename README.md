# Manual de Criação de Galinhas Poedeiras e Produção de Ovos

Página de vendas oficial do produto digital em PDF **Manual de Criação de Galinhas Poedeiras e Produção de Ovos** (edição **AgroManuais**, 62 páginas, adaptado à realidade de Moçambique).

## Características principais

- **Preço único:** `197 MT`
- **Checkout oficial:** `https://checkout.escalepay.com/2281193`
- **Meta Pixel:** `1517184270443666` (`PageView`, `ViewContent` e `InitiateCheckout` sem duplicação; `Purchase` configurado externamente na EscalePay)
- **Optimização mobile-first:** imagens WebP responsivas (`srcSet` + `sizes`), carregamento preguiçoso da galeria interactiva, `<details>` e `<dialog>` nativos, `content-visibility: auto` e fontes do sistema em dispositivos com baixa memória ou redes lentas (2G/3G/Save-Data).
- **Apoio oficial:** `manuaisdeavicultura@gmail.com`

## Stack

- React 19 + TypeScript (modo estrito)
- TanStack Start / TanStack Router
- Vite 8 + Tailwind CSS v4
- Vitest + Testing Library

## Desenvolvimento local

Necessita de Node.js (v20+) e npm.

```sh
git clone https://github.com/bartolomeucavadimajojo-star/guia-de-galinhas-poedeiras.git
cd guia-de-galinhas-poedeiras
npm install
npm run dev
```

## Scripts úteis

- `npm run dev` — inicia o servidor de desenvolvimento na porta `3000`
- `npm run build` — gera o build de produção
- `npm run lint` — verifica ESLint e Prettier
- `npm test` — executa os testes unitários
- `npx tsc --noEmit` — valida tipagem TypeScript estrita

## Lovable

Este repositório está ligado ao [Lovable](https://lovable.dev/projects/2ce90381-135f-497d-b657-0d149e2a1405). Ao enviar commits para o ramo principal no GitHub (sem `force push`), as alterações sincronizam automaticamente.
