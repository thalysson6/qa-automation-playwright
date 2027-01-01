# Cola de comandos

Você não precisa decorar. É só consultar aqui quando esquecer.

## Entrar na pasta do projeto

```
cd %USERPROFILE%\Documents\qa-automation-playwright
```

Leva o terminal pra dentro da pasta do projeto. Sempre o primeiro passo.

## Rodar os testes

```
npm run test:headed
```

Roda os testes mostrando o navegador abrindo e clicando.

```
npm test
```

Roda os testes sem mostrar o navegador. Mais rápido.

## Baixar código novo do GitHub

```
git pull
```

Baixa pra o seu PC o que foi publicado no GitHub.

## Guardar sua alteração no GitHub

São 4 comandos, nessa ordem:

```
git status
```
Mostra o que mudou. Não altera nada.

```
git add .
```
Coloca os arquivos alterados na caixa, prontos pra guardar.

```
git commit -m "frase contando o que mudou"
```
Fecha a caixa e escreve a etiqueta com a frase.

```
git push
```
Envia a caixa pro GitHub.

## Parar o que está rodando no terminal

```
Ctrl + C
```

Para o comando que está aberto no terminal. Por exemplo, quando o relatório dos testes fica aberto esperando.

## Só na primeira vez num PC novo

```
npm install
npx playwright install chromium
```

Instala o que o projeto precisa pra rodar. Depois disso, não precisa repetir.
