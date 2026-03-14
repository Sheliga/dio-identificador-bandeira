# Identificador de Bandeira de Cartão

Projeto desenvolvido como solução para o desafio da DIO: criar uma aplicação simples capaz de identificar a bandeira de um cartão de crédito com base no número informado.

## Visão geral

A aplicação recebe um número de cartão, normaliza a entrada, identifica a bandeira com base em prefixos e quantidade de dígitos e, como melhoria, também informa se o número passa na validação de Luhn.

## Funcionalidades

- Identificação da bandeira do cartão
- Campo com formatação automática
- Remoção automática de espaços e caracteres não numéricos
- Validação básica de tamanho do cartão
- Validação pelo algoritmo de Luhn
- Interface web simples e responsiva

## Bandeiras suportadas

- Visa
- MasterCard
- American Express
- Elo
- Hipercard
- Diners Club
- Discover
- JCB
- Aura

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro

## Estrutura do projeto

```text
.
├── index.html
├── style.css
├── script.js
└── README.md
```

## Como executar

Como o projeto é estático, basta abrir o arquivo `index.html` no navegador.

### Opção 1: abrir diretamente

1. Baixe o projeto
2. Extraia o `.zip`
3. Abra o arquivo `index.html`

### Opção 2: usar o VS Code com Live Server

1. Abra a pasta no VS Code
2. Instale a extensão Live Server
3. Clique em `Open with Live Server`

## Exemplos de teste

Você pode testar com números amplamente usados em ambientes de demonstração:

- Visa: `4111 1111 1111 1111`
- MasterCard: `5555 5555 5555 4444`
- American Express: `3782 822463 10005`
- Discover: `6011 1111 1111 1117`

## Regras técnicas adotadas

### 1. Normalização da entrada

O sistema remove qualquer caractere que não seja número. Isso permite que o usuário digite o cartão com espaços ou hífens sem comprometer a validação.

### 2. Identificação por expressões regulares

Cada bandeira possui uma expressão regular própria, considerando:

- prefixos válidos
- faixas numéricas específicas
- quantidade de dígitos

### 3. Validação adicional com Luhn

A identificação da bandeira não garante que o número seja estruturalmente válido. Por isso, foi adicionada a validação de Luhn como melhoria do projeto.

## Melhorias implementadas em relação ao desafio base

- Interface mais amigável
- Tratamento de erros com mensagens claras
- Validação adicional com Luhn
- Suporte a múltiplas bandeiras
- Código organizado e fácil de evoluir

## Possíveis evoluções

- Criar testes automatizados
- Transformar em API REST
- Exibir logo visual da bandeira detectada
- Adicionar histórico das consultas
- Publicar com GitHub Pages

## Sugestão de entrega no GitHub

Ao subir esse projeto para o GitHub, vale incluir no repositório:

- este `README.md`
- o código-fonte
- uma pasta `images/` com capturas de tela, se desejar

## Autor

Você pode substituir esta seção pelos seus dados antes de publicar.
