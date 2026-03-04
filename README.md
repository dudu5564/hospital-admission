# Admissão de Emergência - Interação Humano-Computador

Este repositório contém o Trabalho Prático focado na aplicação dos conceitos de Cognição, Percepção, Atenção, Memória e Carga Cognitiva no Front-End. O fluxo foi pensado para um ambiente de Hospital, onde os recepcionistas lidam com altíssima pressão de tempo e estresse, priorizando agilidade.

## Pilares de IHC Implementados

- **Gestalt e Percepção**: O formulário é dividido claramente em `Dados Pessoais`, `Contato de Emergecia` e `Condição Médica Inicial` através de `<section>` que usam a lei da proximidade (dados próximos) e isolamento da área via borders e background suaves.
- **Uso Eficiente de Cores e Contraste**: Toda a interface usa tons neutros e suaves (cinza e branco) para redução de fadiga visual, exceto pelo botão principal ("Confirmar Admissão") que usa um azul muito forte e contrastante.
- **Redundância Visual de Erro**: Foi implementado um padrão `border-color` vermelho SOMADO a um ícone `⚠️` mais a `mensagem textual`. Assim, pessoas com daltonismo (Protanopia ou Deuteranopia) não dependerão apenas da cor.
- **Memória e Chunking**: Utilização do Javascript para formatar o CPF e o Telefone nos padrões com pontos e hifens dinamicamente. Isso minimiza erros ao dispensar o uso pesado da memória de curto prazo para contagem de dígitos soltos de uma só vez (Ex: `11988887777` vs `(11) 98888-7777`).
- **Foco e Atenção**: Evitei backgrounds ruidosos, imagens, logos excessivos e não usei barra de menu/navbar. O foco é estritamente de cima pra baixo (padrão em "F" levemente otimizado para mobile).
- **Progressive Disclosure (Carga Estranha)**: Retirada ou ocultação do campo de "Detalhes de Alergias". Só será exigida atenção do recepcionista ali caso ele marque a checkbox de que o paciente tem alergias diagnosticáveis, preservando a interface limpa ("Extraneous Load" mínimo).

## Desafio Prático

**Qual técnica foi mais desafiadora em aplicar?**

De todas as premissas, a implementação da **Redundância Visual para Tratamento de Erros e o Progressive Disclosure** foi a mais desafiadora na ótica do código Vanilla JS x UX. É sempre delicado manipular o HTML DOM forçando o estado visual de falha (border, icones) e ao mesmo tempo garantindo que assim que o recepcionista começar a consertar digitando um novo texto, a falha visual saia instantaneamente de vista (para não causar frustração passiva no usuário). Associar os atributos de Acessibilidade `aria-live="polite"` para os *screen readers* junto às transições CSS suaves formou uma experiência imersiva fantástica.

## Como Executar

1. Clone o repositório (`git clone`).
2. Abra o arquivo `index.html` em qualquer navegador (Chrome, Edge, Firefox).
3. Tente enviar os dados rapidamente sem preencher nada para testar os estados de IHC.

--- 
*Construído com HTML5, CSS3 Variáveis (Design System) e Vanilla JS*
