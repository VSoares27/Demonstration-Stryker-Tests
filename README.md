# Demo - Testes de Mutação com StrykerJS

Demonstração prática de **Testes de Mutação** usando JavaScript + Jest + StrykerJS.

**Objetivo da demo:** Provar que **100% de cobertura NÃO significa 100% de qualidade nos testes**.
Vamos começar com testes fracos que têm 100% de cobertura, mas deixam ~50% dos mutantes sobreviverem. Depois vamos ativar os testes fortes e matar todos.

## 1. Pré-requisitos

Para rodar na sua máquina você precisa de:

* **Node.js 18 ou superior** + npm
  * Verifique com: `node -v` e `npm -v`
  * Baixe em: https://nodejs.org/
* Um terminal (PowerShell, CMD, Terminal, VS Code)
* Navegador para ver o relatório HTML

Nenhuma instalação global é necessária. O Stryker já está no `package.json`.

## 2. Instalação

1. Clone o repositório:
   ```bash
   git clone <URL-DO-SEU-REPOSITORIO>
   cd demo-mutacao

2. Instale as dependências:
   ```bash
   npm install
   ```

Isso vai instalar o `jest`, o `@stryker-mutator/core` e o `@stryker-mutator/jest-runner`.

## 3. Passo a passo da demonstração

### PASSO 1 - Rodar os testes normais
```bash
npm test
```
**O que esperar:** Todos os 5 testes em `test/pedido.test.js` passam. Parece que está tudo ótimo.

### PASSO 2 - Ver a cobertura de código
```bash
npm run cobertura
```
**O que esperar:** 100% de linhas, funções e branches em `src/pedido.js`.

### PASSO 3 - Rodar o teste de mutação (1ª vez - testes fracos)
```bash
npm run mutacao
```
Esse comando executa `stryker run`, que:
1. Copia o código para uma pasta temporária `.stryker-tmp/`
2. Roda o Jest uma vez para garantir que tudo passa
3. Cria dezenas de **mutantes** em `src/pedido.js` (ex: troca `>=` por `>`, `&&` por `||`, `+` por `-`)
4. Roda os testes para cada mutante:
   * **Killed (morto):** teste falhou = bom, detectou o bug
   * **Survived (sobreviveu):** teste passou = ruim, falha nos testes

**O que esperar:** Mutation Score baixo (~40-60%). Vários mutantes sobrevivem.

### PASSO 4 - Ativar os testes fortes
1. Abra o arquivo `test/pedido.forte.test.js`
2. Troque a primeira linha:
   ```js
   // DE:
   describe.skip('Testes que matam os mutantes', () => {

   // PARA:
   describe('Testes que matam os mutantes', () => {
   ```
3. Rode os testes de novo para confirmar:
   ```bash
   npm test
   ```
   Agora são 13 testes passando.

### PASSO 5 - Rodar o teste de mutação (2ª vez - testes fortes)
```bash
npm run mutacao
```
**O que esperar:** Mutation Score perto de 100%. Todos (ou quase todos) os mutantes morrem. Abra o `mutation.html` de novo para mostrar a diferença.

> Ponto da apresentação: Cobertura mede *qual código foi executado*. Mutação mede *se o teste realmente verifica o comportamento*.

## 4. Estrutura do projeto

```
demo-mutacao/
├── README.md                    <- este arquivo
├── package.json                 <- scripts npm + dependências
├── stryker.config.json          <- configuração do Stryker
├── src/
│   └── pedido.js                <- código testado (desconto + frete)
└── test/
    ├── pedido.test.js           <- testes fracos (100% cobertura, fracos)
    └── pedido.forte.test.js     <- testes fortes (começa com describe.skip)
```

## 5. Scripts disponíveis

| Comando | O que faz |
|---|---|
| `npm test` | Roda o Jest |
| `npm run cobertura` | Roda o Jest com relatório de cobertura |
| `npm run mutacao` | Roda o Stryker (`stryker run`) |

Configuração do Stryker (`stryker.config.json`):
```json
{
  "testRunner": "jest",
  "coverageAnalysis": "perTest",
  "mutate": ["src/**/*.js"],
  "reporters": ["html", "clear-text", "progress"]
}
```

## 6. Solução de problemas

**1. `npm run mutacao` demora ou trava no compartilhamento de tela?**
Adicione no `stryker.config.json`:
```json
"concurrency": 2
```

**2. Quero rodar do zero?**
Apague as pastas temporárias:
```bash
# Windows
rmdir /s /q .stryker-tmp reports coverage
# Mac/Linux
rm -rf .stryker-tmp reports coverage
```

**3. `mutation.html` não abre?**
Vá manualmente na pasta `reports/mutation/` e dê duplo clique no arquivo.

## 7. Referências

* StrykerJS: https://stryker-mutator.io/
* Teste de Mutação (Wikipedia): https://pt.wikipedia.org/wiki/Teste_de_muta%C3%A7%C3%A3o
```

Depois de colar, é só subir para o GitHub:
```bash
git add .
git commit -m "demo testes de mutacao"
git push
```

Se quiser, no próximo passo eu já te deixo esse `mutation.html` pronto para hospedar no GitHub Pages e seus colegas verem sem instalar nada.