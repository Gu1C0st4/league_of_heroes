# Handoff

## Objetivo
App Next.js 16 (App Router) "League of Heroes" das fichas de React (IPV / DWDM). Fichas 6 (formulários) e 7 (comunicação cliente/servidor) feitas; a Ficha 8 fica de fora, a pedido.

## Estado atual
- Ficha 6: feita e verificada (contexto, link "Adicionar Super-Herói", formulário único `new`/id, Gravar → `/dashboard`, Voltar, edição com `useParams`).
- Ficha 7 A: `app/services/api.js` com `BASE_URL`, `PUBLIC_ID`, `PRIVATE_ID` e 5 funções exportadas (`getUsers`, `getHeroes`, `getTop`, `saveHeroes`, `saveTop`), headers Accept/Content-Type JSON. GET no `useEffect` do Provider; POST depois de gravar no formulário, eliminar e adicionar/remover favorito.
- Ficha 7 B (extra): select "Utilizador Selecionado" na página inicial (só aparece com a lista carregada; até lá, loader), valor por defeito = `PUBLIC_ID`; no dashboard os botões ficam desativados quando o utilizador não é o próprio; o formulário também não grava.
- IDs do professor em `.env.local` (fora do repositório): `NEXT_PUBLIC_PUBLIC_ID` e `PRIVATE_ID`. O ID privado só é usado no servidor (`app/services/gravar.js`, Server Functions); confirmado que não aparece em `.next/static` depois do build.
- API real: `NEXT_PUBLIC_API_URL=https://dwdm-psw-heroes-api.onrender.com/api` (sem `/users`: o código acrescenta-o). Testado com curl: GET de utilizadores/heróis/top, POST de heróis e POST do top com ids → 200. ID privado confirmado (6.º carácter `l`).
- Testado ponta a ponta contra um servidor falso local (Playwright + Chrome): carregar, adicionar, editar, eliminar, favoritos, recarregar (persistiu), ver colega (botões desativados). Build e eslint sem erros.
- `app/shared/heroes.js` já não é usado; fica até a lista inicial ser enviada para o servidor (passo 11 da ficha manda apagá-lo).
- Não é repositório git; nada publicado.

## Ficheiros em que estou a trabalhar
- `app/services/api.js` — leituras (`getUsers`, `getHeroes`, `getTop`); lê URL e ID público do ambiente; reexporta as gravações.
- `app/services/gravar.js` — `"use server"`: `saveHeroes` e `saveTop` com o `PRIVATE_ID`.
- `.env.local` — valores reais (não partilhar); `.env.example` — modelo vazio (exceção no `.gitignore`).
- `app/context/HeroesContext.jsx` — utilizadores, utilizador selecionado, heróis e top-3 do servidor; gravação otimista com reposição se o POST falhar; top limitado a 3.
- `app/components/Content.jsx` — select de utilizador, Top-3, loader enquanto carrega.
- `app/dashboard/page.jsx` — tabela; ações desativadas para outros utilizadores.
- `app/components/HeroForm.jsx` — espera pelos dados antes de montar o formulário; campos `name`/`image`/`superpower`.
- `app/components/HeroInfo.jsx` — `imagemValida` e `semOtimizacao` (imagens http ou de outros sites).
- `app/globals.css` — estilos do select, botões desativados e mensagens.

## O que mudou
- Pasta `graphify-out/` apagada (o utilizador não quer o graphify neste projeto) e comentários que só repetiam o código removidos.
- IDs passaram de constantes no código para variáveis de ambiente; as gravações (POST) passaram para Server Functions para o ID privado não ir para o browser.
- Campos passaram a `name`/`image`/`superpower` (como no enunciado), para a lista ser compatível com as dos colegas no servidor; ao ler, `nome`/`imagem` também são aceites.
- Top-3 gravado em `/users/:PRIVATE_ID/top` como array de ids (a API dá 500 com objetos); ao ler aceita ids ou objetos.
- Select de utilizadores mostra o `numero` de aluno.
- Loader deixou de ser um temporizador de 3 s: aparece enquanto os pedidos estão a decorrer.

## O que já tentei e não resultou
- `npm run lint`/`npx eslint` através do wrapper do terminal dá "could not determine executable"; usar `./node_modules/.bin/eslint app`.
- Formato exato das respostas do servidor não é conhecido (só testado com um servidor falso): o código aceita arrays, arrays em texto JSON e utilizadores como `{public_id, name}` ou texto. Confirmar com o servidor real.

## Próximos passos
1. Confirmar no browser, com o servidor real, adicionar/remover favoritos.
2. Enviar a lista inicial (`app/shared/heroes.js`) para o servidor, se a lista lá estiver vazia, e depois apagar o ficheiro.
4. Ficha 8.
