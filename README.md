# LUX — Linux Cloud Gaming Landing Page

Landing page moderna para o projeto **LUX**, com visual terminal/cyberpunk, animações com GSAP e foco em apresentar uma proposta de cloud gaming baseada em Linux.

## Preview

- Tema escuro/claro com alternância em tempo real
- Hero com efeito de boot/typing
- Seções animadas no scroll
- Grid de jogos com capas
- Formulário de acesso antecipado

## Tecnologias

- HTML5
- CSS3 (arquitetura modular por seções e componentes)
- JavaScript vanilla
- [GSAP](https://greensock.com/gsap/) + ScrollTrigger

## Estrutura do projeto

```txt
LUX/
├─ index.html
├─ imgs/
│  ├─ Cyberpunk_2077_capa.png
│  ├─ gaming-gta5-cover.png
│  ├─ red_dead.png
│  ├─ Elden_Ring_capa.jpg
│  ├─ baldursgate.png
│  └─ god-of-war-ps2-game-cover-green-georgia.jpg
├─ css/
│  ├─ variables.css
│  ├─ reset.css
│  ├─ base.css
│  ├─ components/
│  │  ├─ navbar.css
│  │  ├─ button.css
│  │  └─ footer.css
│  └─ sections/
│     ├─ hero.css
│     ├─ how-it-works.css
│     ├─ linux-power.css
│     ├─ devices.css
│     ├─ games.css
│     └─ early-access.css
└─ js/
   ├─ main.js
   ├─ theme.js
   ├─ typing.js
   └─ animations.js
```

## Como executar localmente

Como o projeto é estático, existem duas opções:

1. Abrir o `index.html` diretamente no navegador.
2. Rodar com servidor local (recomendado), por exemplo com VS Code Live Server.

## Seções da landing page

- **Hero:** animação de inicialização com efeito de digitação.
- **Como Funciona:** cards com passos de uso e estilo terminal.
- **O Poder do Linux:** métricas e animações de destaque.
- **Dispositivos:** compatibilidade em múltiplas telas.
- **Jogos:** cards com capas e ordem de destaque.
- **Acesso Antecipado:** formulário com feedback ao usuário.

## Acessibilidade e UX

- `aria-label`, `aria-expanded`, `aria-controls` e `aria-pressed` em elementos interativos.
- Estados de foco visíveis com `:focus-visible`.
- Ajustes para `prefers-reduced-motion`.
- Menu mobile com controle de estado e fechamento ao clicar em links.

## Personalização rápida

### Trocar capas dos jogos

1. Coloque a imagem na pasta `imgs/`.
2. Atualize o `src` da tag `<img>` correspondente em `index.html`.
3. Se precisar reposicionar a capa no card, ajuste `object-position` em `css/sections/games.css`.

### Ajustar velocidade do boot (digitação)

No arquivo `js/typing.js`, altere:

- `charSpeed`: velocidade por caractere.
- `lineDelay`: pausa entre linhas.
- Delays da tagline e do CTA.

## Próximos passos sugeridos

- Integrar o formulário com backend/API real.
- Adicionar compressão/otimização de imagens (WebP/AVIF).
- Incluir favicon, Open Graph e Twitter Cards.
- Criar versão multilíngue (PT/EN).

## Licença

Projeto para fins de estudo/portfólio.  
Sinta-se à vontade para adaptar.

