# QA Automation — Playwright + TypeScript

Portfólio de automação de testes de **Thalysson Augusto de Miranda**, analista de QA com experiência em testes manuais e suporte a sistemas de gestão (ERP).

Este repositório faz parte de um plano de 90 dias para voltar a atuar como QA, construindo automação com Playwright + TypeScript, testes de API, SQL e CI com GitHub Actions — uma entrega publicada por semana.

## O que tem aqui

Testes E2E no [Sauce Demo](https://www.saucedemo.com), site público feito para treino de automação:

| Teste | O que valida |
|---|---|
| Login válido | Usuário padrão entra e vê a lista de produtos |
| Login inválido | Senha errada mostra erro e não entra |
| Adicionar ao carrinho | Item adicionado atualiza o contador do carrinho para 1 |
| Logout | Sair da conta volta para a tela de login |
| Remover do carrinho | Item removido faz o contador sumir |
| Ordenar por preço | Menor preço mostra o item mais barato primeiro |
| Usuário bloqueado | Usuário bloqueado não entra, mesmo com a senha certa |

## Como rodar

Pré-requisito: [Node.js LTS](https://nodejs.org).

```bash
npm install
npx playwright install chromium
npm test
```

Para ver o navegador rodando os testes:

```bash
npm run test:headed
```

Para abrir o relatório HTML da última execução:

```bash
npm run report
```

## Estrutura

```
tests/
  saucedemo.spec.ts    # testes de login e carrinho
  data/usuarios.ts     # dados de teste (usuários) separados do código
  helpers/login.ts     # função reutilizável de login
playwright.config.ts   # configuração (baseURL, navegador, relatório)
```

## Roadmap

- [x] Semana 1 — ambiente, repositório e 3 primeiros testes
- [x] Semana 2 — TypeScript essencial e refatoração
- [x] Semana 3 — seletores e asserções (+4 testes)
- [ ] Semana 4 — Page Objects e relatório
- [ ] Semanas 5–8 — API (Postman + Playwright), SQL e CI no GitHub Actions
- [ ] Semanas 9–12 — projeto de portfólio com cara de ERP, currículo e candidaturas
