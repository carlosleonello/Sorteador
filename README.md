# Sorteador de Números

Projeto desenvolvido como desafio da formação Full-Stack da Rocketseat, utilizando HTML, CSS e JavaScript.

A aplicação permite sortear números inteiros dentro de um intervalo definido pelo usuário, com opção de impedir repetições.

## Funcionalidades

- Definição da quantidade de números e dos valores mínimo e máximo.
- Sorteio com ou sem repetição, incluindo os extremos do intervalo.
- Validação dos dados com mensagens de erro.
- Revelação dos resultados em sequência, com animações em CSS.
- Bloqueio de novos sorteios durante as animações.
- Contador de sorteios realizados.
- Novo sorteio utilizando os mesmos parâmetros.
- Mensagem de sucesso ao finalizar o sorteio.
- Layout responsivo para desktop e mobile.
- Navegação por teclado e anúncios de mensagens com `aria-live`.

## Validações

A aplicação verifica se:

- Todos os campos contêm números inteiros válidos.
- A quantidade solicitada é maior que zero.
- O valor máximo é maior que o mínimo.
- A quantidade cabe no intervalo quando a opção de não repetir está marcada.

## Tecnologias

- HTML — estrutura semântica e formulário.
- CSS — estilos, Grid, Flexbox, variáveis, media queries e animações.
- JavaScript — eventos, validações, geração dos números e manipulação do DOM.

As medidas de layout e tipografia foram trabalhadas em `rem`. Os estilos estão separados em arquivos por responsabilidade.

## Como executar

1. Clone ou baixe este repositório.
2. Abra a pasta do projeto no seu editor.
3. Inicie um servidor local. Uma opção no VS Code é a extensão Live Server.
4. Acesse o endereço disponibilizado pelo servidor.

## Como utilizar

1. Informe a quantidade de números.
2. Defina o mínimo e o máximo do intervalo.
3. Escolha se deseja impedir números repetidos.
4. Clique em **Sortear** e acompanhe a animação.
5. Ao finalizar, clique em **Sortear novamente** para repetir o processo com os mesmos parâmetros.

## Aprendizados

Durante o desenvolvimento, pratiquei:

- Captura e validação dos dados de um formulário.
- Uso de arrays e geração de números com `Math.random()`.
- Criação e atualização de elementos com JavaScript.
- Controle de estado durante animações.
- Integração entre propriedades CSS e JavaScript.
- Organização dos estilos e adaptação do layout para diferentes telas.

## Créditos

Layout e proposta do desafio disponibilizados pela Rocketseat.

Desenvolvido por [Carlos Leonello](https://github.com/carlosleonello).
