# Obrigado, Cleiton

## Escopo do Projeto

O projeto **Obrigado, Cleiton** é um aplicativo desenvolvido em **React Native** utilizando **Expo**, com o objetivo de apresentar uma homenagem ao professor Cleiton de forma simples, interativa e funcional.

A proposta do aplicativo é permitir que o usuário visualize uma mensagem de agradecimento, leia uma frase final especial da turma e compartilhe a homenagem por meio dos aplicativos disponíveis no dispositivo, como WhatsApp, e-mail ou outros meios de comunicação.

## Objetivo

Criar um aplicativo funcional de homenagem, demonstrando o uso de componentes básicos do React Native, gerenciamento de estado com `useState`, exibição condicional de conteúdo, botões interativos, alerta na tela e funcionalidade de compartilhamento.

## Tecnologias Utilizadas

- React Native
- Expo
- JavaScript

## Requisitos Funcionais

### RF01 — Exibir tela inicial do aplicativo

O aplicativo deve exibir uma tela inicial com o título **Obrigado, Cleiton** e uma breve descrição sobre a homenagem.

### RF02 — Revelar o texto da homenagem

O aplicativo deve possuir um botão que, ao ser pressionado, exibe o texto completo da homenagem ao professor Cleiton.

### RF03 — Exibir frase final especial

Ao final da homenagem, o aplicativo deve possuir um botão com a frase:

**E agora, falo por toda turma quando digo: te amamos, Cleiton!**

Ao clicar nesse botão, o aplicativo deve exibir uma mensagem de alerta com a frase final.

### RF04 — Confirmar leitura da mensagem final

Após o usuário clicar no botão da frase final, o aplicativo deve apresentar uma mensagem informando que a mensagem final foi lida com carinho pela turma.

### RF05 — Compartilhar homenagem

O aplicativo deve permitir que o usuário compartilhe o texto completo da homenagem utilizando os aplicativos disponíveis no dispositivo, como WhatsApp, e-mail ou outros meios de comunicação.

### RF06 — Voltar para a tela inicial

O aplicativo deve possuir uma opção para esconder a homenagem e retornar para a tela inicial.

## Funcionalidade Útil

A principal funcionalidade útil do aplicativo é o compartilhamento da homenagem. Com isso, a mensagem pode ser enviada para outras pessoas da turma, para o professor ou compartilhada em outros aplicativos.

## Como Executar o Projeto

1. Instale as dependências do projeto:

```bash
npm install
```

2. Execute o projeto com Expo:

```bash
npx expo start
```

3. Abra o aplicativo no celular utilizando o aplicativo Expo Go ou execute em um emulador.

## Explicação Resumida do Código

O aplicativo utiliza o `useState` para controlar se a homenagem deve ou não aparecer na tela.

Quando o usuário clica no botão **Ler homenagem**, a função `revelarHomenagem` altera o estado `mostrarHomenagem` para `true`, fazendo com que o texto apareça.

Quando o usuário clica na frase final, o aplicativo exibe um alerta usando `Alert.alert` e também mostra uma confirmação na própria tela.

A função `compartilharHomenagem` usa o recurso `Share` do React Native para compartilhar a mensagem completa com outros aplicativos instalados no dispositivo.

## Conclusão

O aplicativo cumpre o objetivo de ser uma homenagem simples, funcional e interativa, utilizando os principais conceitos básicos de desenvolvimento com React Native e Expo.
