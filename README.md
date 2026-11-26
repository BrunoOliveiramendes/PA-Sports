# PA-Sports

Site estático (HTML, CSS e JavaScript puros), sem etapa de build.

## Estrutura
```
PA-Sports/
├── index.html        Início
├── sobre.html        Sobre + desenvolvedores
├── downloads.html    Download do aplicativo móvel
├── estatisticas.html Estatísticas das peneiras (dashboard)
├── css/
│   ├── comum.css     Compartilhado: tema, cabeçalho, menu, botões, rodapé
│   ├── inicio.css
│   ├── sobre.css
│   ├── downloads.css
│   └── estatisticas.css
├── js/
│   ├── comum.js      Compartilhado: menu mobile e tema claro/escuro
│   ├── sobre.js      Foto padrão enquanto faltar a imagem
│   ├── downloads.js  Aviso enquanto o link do app não existir
│   ├── dados-estatisticas.js  Dados (demonstrativos) das estatísticas
│   └── estatisticas.js        Gráficos e animações da página de estatísticas
└── img/
    └── placeholder.svg
```

## O que preencher
1. **Link do aplicativo:** em `downloads.html`, troque `LINK_DO_APLICATIVO` pelo endereço real.
2. **Desenvolvedores:** em `sobre.html`, preencha nome, idade e função (campos entre colchetes).
3. **Fotos:** adicione `img/desenvolvedor1.jpg` e `img/desenvolvedor2.jpg`. Para mais desenvolvedores, copie um bloco `<article class="dev">`.

4. **Estatísticas:** os números de `estatisticas.html` são **demonstrativos**. Edite apenas `js/dados-estatisticas.js` ou, para usar uma API, troque a função `obterDados()` em `js/estatisticas.js` por um `fetch` que devolva o mesmo formato. Com dados reais, defina `demonstrativo: false`.

## Publicar
Envie a pasta inteira para Vercel, Netlify ou qualquer hospedagem estática.

## Acessibilidade e personalização

O site agora possui funcionalidades compartilhadas em todas as páginas:
- Seletor de idioma PT-BR, EN e ES, sem recarregar a página.
- Preferência de idioma salva no navegador.
- Menu de acessibilidade com Modo padrão, Protanopia, Deuteranopia, Tritanopia e Escala de cinza.
- Preferência visual salva no navegador.
- Compatibilidade com navegação por teclado e dispositivos móveis.
- As preferências são aplicadas nas páginas Início, Sobre, Estatísticas e Downloads.
