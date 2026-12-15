# ⚔️ Classificador de Nível de Herói
 
Programa em JavaScript que recebe uma lista de heróis, cada um com nome e pontos de experiência (XP), e classifica cada um em um nível de acordo com o XP acumulado.
 
Este projeto foi desenvolvido como desafio de um curso de programação, com o objetivo de praticar os fundamentos da linguagem: **variáveis, operadores, laços de repetição e estruturas de decisão**.
 
---
 
## 📋 Sumário
 
- [Sobre o desafio](#-sobre-o-desafio)
- [Como executar](#-como-executar)
- [O código](#-o-código)
- [Saída esperada](#-saída-esperada)
- [O que foi utilizado, como e por quê](#-o-que-foi-utilizado-como-e-por-quê)
- [Decisões de lógica](#-decisões-de-lógica)
- [Diferenças em relação ao enunciado](#-diferenças-em-relação-ao-enunciado)

---
 
## 🎯 Sobre o desafio
 
O enunciado original pedia:
 
> Criar uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói e, com uma estrutura de decisão, exibir o nível dele.
 
**Tabela de níveis do enunciado:**
 
| XP                | Nível       |
| ----------------- | ----------- |
| menor que 1.000   | Ferro       |
| 1.001 a 2.000     | Bronze      |
| 2.001 a 5.000     | Prata       |
| 5.001 a 7.000     | Ouro        |
| 7.001 a 8.000     | Platina     |
| 8.001 a 9.000     | Ascendente  |
| 9.001 a 10.000    | Imortal     |
| 10.001 ou mais    | Radiante    |
 
**Mensagem de saída exigida:**
 
```
O Herói de nome {nome} está no nível de {nivel}
```
 
---
 
## ▶️ Como executar
 
É necessário ter o [Node.js](https://nodejs.org/) instalado.
 
```bash
# 1. Clone o repositório
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
 
# 2. Entre na pasta do projeto
cd NOME-DO-REPOSITORIO
 
# 3. Execute o arquivo
node index.js
```
 
> Também é possível colar o código no console do navegador (F12 → aba Console).
 
---
 
## 💻 O código
 
```javascript
let herois = [
    { nome: "Frodo", xp: 7500 },
    { nome: "Sam", xp: 950 },
    { nome: "Aragorn", xp: 9000 },
    { nome: "Gandalf o Cinzento", xp: 12000 },
    { nome: "Legolas", xp: 8000 },
    { nome: "Gimli", xp: 3000 },
    { nome: "Boromir", xp: 6000 },
    { nome: "Gollum", xp: 500 },
    { nome: "Saruman O Branco", xp: 11000 },
    { nome: "Sauron", xp: 35000 }
];
 
for (let heroi of herois) {
    let nivel;
 
    if (heroi.xp <= 1000) nivel = "Ferro";
    else if (heroi.xp <= 2000) nivel = "Bronze";
    else if (heroi.xp <= 5000) nivel = "Prata";
    else if (heroi.xp <= 7000) nivel = "Ouro";
    else if (heroi.xp <= 8000) nivel = "Platina";
    else if (heroi.xp <= 9000) nivel = "Ascendente";
    else if (heroi.xp <= 10000) nivel = "Imortal";
    else if (heroi.xp <= 20000) nivel = "Istari";
    else nivel = "Semi-Deus";
 
    console.log(`O Herói de nome ${heroi.nome} está no nível de ${nivel}`);
}
```
 
---
 
## 🖥️ Saída esperada
 
```
O Herói de nome Frodo está no nível de Platina
O Herói de nome Sam está no nível de Ferro
O Herói de nome Aragorn está no nível de Ascendente
O Herói de nome Gandalf o Cinzento está no nível de Istari
O Herói de nome Legolas está no nível de Platina
O Herói de nome Gimli está no nível de Prata
O Herói de nome Boromir está no nível de Ouro
O Herói de nome Gollum está no nível de Ferro
O Herói de nome Saruman O Branco está no nível de Istari
O Herói de nome Sauron está no nível de Semi-Deus
```
 
---
 
## 🧠 O que foi utilizado, como e por quê
 
### 1. Variáveis
 
**O que são:** espaços nomeados na memória para guardar valores.
 
**Como foi usado:**
 
- `herois`: guarda a lista de todos os heróis.
- `heroi`: guarda o herói da vez dentro do laço.
- `nivel`: guarda o nível calculado para o herói atual.
 
```javascript
let herois = [ ... ];
let nivel;
```
 
**Por que:** sem variáveis, nome, XP e nível teriam de ser escritos diretamente nas mensagens, e o código só funcionaria para um herói. Com variáveis, os dados ficam separados da lógica, e trocar um valor não exige mexer no resto do programa.
 
A variável `nivel` é declarada **dentro** do laço, e não fora dele. Assim, cada herói começa com um `nivel` novo, sem risco de herdar o valor do herói anterior.
 
---
 
### 2. Estruturas de dados: array de objetos
 
**O que são:** um *array* é uma lista ordenada de itens, e um *objeto* agrupa informações relacionadas em pares `chave: valor`.
 
**Como foi usado:** cada herói é um objeto com as propriedades `nome` e `xp`, e todos ficam dentro de um array.
 
```javascript
{ nome: "Frodo", xp: 7500 }
```
 
**Por que:** nome e XP pertencem ao mesmo herói. Agrupá-los em um objeto evita manter dois arrays paralelos (um de nomes e outro de XPs), que poderiam sair de sincronia. O array permite processar vários heróis com o mesmo código.
 
---
 
### 3. Operadores
 
| Operador | Tipo        | Uso no código                               |
| -------- | ----------- | ------------------------------------------- |
| `<=`     | Comparação  | Verifica se o XP está dentro do limite da faixa |
| `=`      | Atribuição  | Guarda o nível encontrado em `nivel`        |
| `.`      | Acesso      | Lê as propriedades do objeto (`heroi.xp`)   |
 
**Por que `<=` (menor ou igual):** o enunciado define faixas com limites como 2.000, 5.000 e 7.000. Usar `<=` torna esses valores inclusivos, ou seja, um herói com exatamente 2.000 XP é Bronze.
 
---
 
### 4. Laço de repetição: `for...of`
 
**O que é:** estrutura que repete um bloco de código para cada item de uma coleção.
 
**Como foi usado:**
 
```javascript
for (let heroi of herois) {
    // este bloco roda uma vez para cada herói
}
```
 
A cada volta, `heroi` recebe o próximo objeto do array, do primeiro ao último.
 
**Por que `for...of`:** é a forma mais direta de percorrer todos os itens de um array sem controlar índices manualmente. Comparado ao `for` clássico (`for (let i = 0; i < herois.length; i++)`), é mais curto, mais legível e evita erros comuns, como errar o limite do contador.
 
**Por que usar um laço:** sem ele, seria preciso repetir a lógica de classificação uma vez para cada herói. Com o laço, adicionar um herói novo é só incluir uma linha no array.
 
---
 
### 5. Estrutura de decisão: `if / else if / else`
 
**O que é:** permite que o programa escolha um caminho de acordo com uma condição.
 
**Como foi usado:** uma cadeia de condições, verificadas de cima para baixo. A primeira que for verdadeira define o nível, e as demais são ignoradas.
 
```javascript
if (heroi.xp <= 1000) nivel = "Ferro";
else if (heroi.xp <= 2000) nivel = "Bronze";
// ...
else nivel = "Semi-Deus";
```
 
**Por que `else if` em cadeia:** como as faixas são mutuamente exclusivas e ordenadas, a cadeia garante que **exatamente um** nível seja atribuído. O `else` final funciona como "rede de segurança": qualquer valor que não se encaixe nas faixas anteriores cai nele.
 
---
 
### 6. Template literals
 
**O que são:** strings delimitadas por crases (`` ` ``) que permitem inserir variáveis com `${}`.
 
**Como foi usado:**
 
```javascript
console.log(`O Herói de nome ${heroi.nome} está no nível de ${nivel}`);
```
 
**Por que:** é mais legível do que concatenar com `+` (`"O Herói de nome " + heroi.nome + " está no nível de " + nivel`) e reproduz exatamente o formato de mensagem pedido no desafio.
 
---
 
### 7. `console.log`
 
**O que é:** função que exibe informações no terminal (ou no console do navegador).
 
**Por que:** é a forma mais simples de ver o resultado do programa sem precisar de interface gráfica.
 
---
 
## 🔍 Decisões de lógica
 
### Só o limite superior em cada condição
 
A primeira versão do código usava faixas completas, como `xp >= 1001 && xp <= 2000`. Isso deixava **lacunas**: um herói com exatamente `1000` XP não era `< 1000` nem `>= 1001`, então `nivel` ficava `undefined`.
 
A solução foi usar apenas o limite superior:
 
```javascript
// Antes (com lacunas)
else if (xp >= 1001 && xp <= 2000) { ... }
 
// Depois (sem lacunas)
else if (xp <= 2000) { ... }
```
 
Como o `else if` só é avaliado quando a condição anterior foi falsa, o limite inferior já está implícito. Isso torna o código mais curto e garante que **todo** valor de XP receba um nível.
 
### Ambiguidade do enunciado em 1.000 XP
 
O enunciado diz "menor do que 1.000" para Ferro e "entre 1.001 e 2.000" para Bronze, e o valor exato **1.000** não pertence a nenhuma faixa. Foi adotado `<= 1000` para Ferro, a interpretação mais natural.
 
### Valores-limite testados
 
| XP     | Herói   | Nível       | Motivo                          |
| ------ | ------- | ----------- | ------------------------------- |
| 500    | Gollum  | Ferro       | Abaixo do primeiro limite       |
| 8000   | Legolas | Platina     | Limite superior inclusivo       |
| 9000   | Aragorn | Ascendente  | Limite superior inclusivo       |
| 35000  | Sauron  | Semi-Deus   | Cai no `else` final             |
 
---
 
## 🎨 Diferenças em relação ao enunciado
 
Para deixar o exercício mais criativo, foi aplicado o tema de **O Senhor dos Anéis** e os dois últimos níveis foram adaptados:
 
| Enunciado                 | Esta versão                        |
| ------------------------- | ---------------------------------- |
| 10.001 ou mais → Radiante | 10.001 a 20.000 → **Istari**       |
|                           | acima de 20.000 → **Semi-Deus**    |
 
Para seguir exatamente o enunciado, basta substituir as duas últimas linhas da cadeia por:
 
```javascript
else nivel = "Radiante";
```
 
---
 
 
## 👤 Autor
 
**Rafael de Oliveira Marins**
 
- GitHub: [@rafaelmarins_dev](https://github.com/rafaelmarins-dev)
 
