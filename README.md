# Portifolio
Portfólio pessoal feito com HTML, CSS e JavaScript puros

# Portfólio · Anne Naiub

Portfólio pessoal feito com HTML, CSS e JavaScript puros, sem frameworks, desenvolvido na aula de Front-End.

O site conta quem eu sou, minha trajetória da contabilidade até a tecnologia e a **Zdoub**, minha criação: uma marca nascida de um casal apaixonado por tecnologia, que reúne aplicações de rotina diária e automação residencial.

## Como ver

Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

## Seções

- **Início:** um terminal que digita a saudação letra por letra, uma chuva de código com as letras do meu nome e um crachá que balança quando é clicado.
- **Sobre mim:** formação, trabalho atual como Analista de Operações e interesses. Duas fotos empilhadas trocam de lugar quando o mouse passa por cima.
- **Minha criação:** a origem do nome Zdoub, a história da marca (com botão "Saiba mais" para não pesar a leitura), as aplicações em construção e o conceito inicial do DOUB house.
- **Contato:** links para GitHub, LinkedIn e e-mail, e um formulário que envia a mensagem direto para o meu e-mail (via FormSubmit).

## Decisões que tomei

- **Código simples de explicar:** sempre que havia um jeito "uau" e um jeito simples, escolhi o simples. Troquei, por exemplo, uma animação de constelação por efeitos que consigo explicar linha por linha.
- **O JavaScript só liga e desliga classes:** o crachá, as fotos e o "Saiba mais" funcionam assim; quem anima e esconde é o CSS.
- **Acessibilidade:** quem configura o sistema para ter menos movimento vê o site sem animações (`prefers-reduced-motion`); o crachá e o "Saiba mais" são botões de verdade, então funcionam pelo teclado; todas as imagens têm texto alternativo; se o JavaScript falhar, o texto da história aparece inteiro.
- **Desempenho:** a chuva de código pausa quando o Início sai da tela, e as imagens mais abaixo só carregam quando a pessoa rola até elas (`loading="lazy"`).
- **Identidade visual:** as cores seguem o guia da marca Zdoub, sobre um fundo quase preto. No meu nome usei a fonte Tan Pearl para dar um toque pessoal.

## Tecnologias

HTML · CSS (Flexbox, variáveis, animações, transform) · JavaScript (IntersectionObserver, Canvas, classList) · Git
