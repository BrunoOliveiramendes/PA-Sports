/* PA-Sports - funcionalidades compartilhadas: tema, idioma e acessibilidade */
(function () {
    "use strict";

    var root = document.documentElement;
    var body = document.body;
    var nav = document.getElementById("nav");
    var burger = document.getElementById("burger");
    var themeBtn = document.getElementById("theme");
    var language = document.getElementById("language");
    var accessibilityBtn = document.getElementById("accessibility");
    var accessibilityMenu = document.getElementById("accessibilityMenu");

    var T = {
        "pt-BR": {
            accessibility: { title: "Acessibilidade", standard: "Modo padrão", protanopia: "Protanopia", deuteranopia: "Deuteranopia", tritanopia: "Tritanopia", grayscale: "Escala de cinza" },
            nav: { home: "Início", about: "Sobre", stats: "Estatísticas", downloads: "⬇ Downloads" },
            footer: { sports: "Esportes", platform: "Plataforma", institutional: "Institucional", description: "A maior plataforma de peneiras esportivas do Brasil. Conectando talentos aos melhores clubes e equipes do país.", contact: "contato@scoutbr.com.br", phone: "(11) 9999-0000", copyright: "© PA-Sports · Todos os direitos reservados · Feito para o esporte brasileiro" },
            index: { tag: "Seletivas", title: "Peneiras <span>Abertas</span>", intro: "A maior plataforma de peneiras esportivas do Brasil. Notícias, dicas e o aplicativo móvel PA-Sports para atletas e clubes, tudo em um só lugar.", download: "⬇ Baixar o aplicativo", project: "Conheça o projeto", appTitle: "Aplicativo PA-Sports", appText: "Baixe o aplicativo móvel oficial e acompanhe as peneiras pelo celular.", goDownloads: "Ir para Downloads →", recent: "Publicações recentes", cards: [
                ["Dicas", "12 nov 2026", "Como se preparar para a sua primeira peneira", "Dicas práticas de alimentação, descanso e postura em campo."],
                ["Guias", "09 nov 2026", "Documentos essenciais para participar de seletivas", "Veja o que clubes costumam exigir e como se organizar com antecedência."],
                ["Esportes", "05 nov 2026", "Basquete e vôlei: o que os olheiros avaliam", "Fundamentos, leitura de jogo e atitude fazem diferença."],
                ["Famílias", "01 nov 2026", "Peneiras para menores: direitos e cuidados", "Orientações para famílias escolherem seletivas seguras."]
            ], readMore: "Ler mais" },
            about: { tag: "Sobre nós", title: "Conectando talentos ao esporte brasileiro", intro: "O PA-Sports nasceu para aproximar atletas, famílias e clubes. Reunimos informações confiáveis sobre peneiras abertas e oferecemos um aplicativo móvel para acompanhar as oportunidades.", findTitle: "O que você encontra aqui", findText: "Artigos sobre seletivas, preparação e documentação, além do acesso ao download do aplicativo móvel oficial do PA-Sports.", downloadsTitle: "Nossa central de downloads", downloadsText: "A página de Downloads reúne o link para baixar o aplicativo móvel PA-Sports, de forma simples e direta.", values: ["🎯<b>Oportunidade</b>Acesso aberto a seletivas em todo o país.", "🤝<b>Credibilidade</b>Conteúdo organizado e atualizado.", "⚡<b>Praticidade</b>Tudo em poucos cliques, no celular ou computador."], devTitle: "Sobre os desenvolvedores", devSub: "Conheça quem desenvolveu o PA-Sports.", sport: "Esporte", age: "Idade", role: "Função", developers: [["Futebol", "19 Anos", "Desenvolvedor"], ["Vôlei", "19 anos", "Desenvolvedor"], ["futebol", "53 Anos", "Designer"]] },
            downloads: { tag: "Download", title: "Download do PA-Sports", text: "Baixe o aplicativo móvel oficial do PA-Sports.", button: "⬇ Baixar aplicativo PA-Sports", unavailable: "O link do aplicativo ainda não foi disponibilizado. Volte em breve!" },
            stats: { tag: "Painel de dados", title: "Estatísticas das <span>Peneiras Esportivas</span>", intro: "Descubra de forma rápida quais modalidades concentram mais peneiras cadastradas na plataforma e quantos atletas já demonstraram interesse em participar.", demo: "🧪 Dados demonstrativos", participation: "Participação dos atletas", modalities: "Peneiras cadastradas por modalidade", donutAria: "Gráfico de rosca com a porcentagem de peneiras por modalidade", compare: "Comparativo entre modalidades", compareSub: "O comprimento de cada barra é proporcional à fatia de peneiras da modalidade.", interested: "Atletas interessados por modalidade", barsAria: "Gráfico de barras com a quantidade de atletas interessados por modalidade", highlights: "Destaques das estatísticas", observation: "Observação sobre os dados", demoText: "<strong>Dados demonstrativos.</strong> Os números desta página são exemplos e podem mudar conforme novas peneiras e inscrições forem registradas.", error: "Não foi possível carregar as estatísticas no momento. Tente novamente mais tarde.", registered: "atletas inscritos", interestedIn: "interessados em", total: "do total de inscritos", all: "das peneiras cadastradas", updated: "Dados atualizados em", noData: "Dados atualizados." }
        },
        "en": {
            accessibility: { title: "Accessibility", standard: "Default mode", protanopia: "Protanopia", deuteranopia: "Deuteranopia", tritanopia: "Tritanopia", grayscale: "Grayscale" },
            nav: { home: "Home", about: "About", stats: "Statistics", downloads: "⬇ Downloads" },
            footer: { sports: "Sports", platform: "Platform", institutional: "Institutional", description: "Brazil's largest sports tryout platform. Connecting talents with the best clubs and teams in the country.", contact: "contato@scoutbr.com.br", phone: "(11) 9999-0000", copyright: "© PA-Sports · All rights reserved · Made for Brazilian sports" },
            index: { tag: "Tryouts", title: "Open <span>Tryouts</span>", intro: "Brazil's largest sports tryout platform. News, tips and the PA-Sports mobile app for athletes and clubs, all in one place.", download: "⬇ Download the app", project: "Discover the project", appTitle: "PA-Sports App", appText: "Download the official mobile app and follow tryouts from your phone.", goDownloads: "Go to Downloads →", recent: "Recent posts", cards: [["Tips", "Nov 12, 2026", "How to prepare for your first tryout", "Practical tips on nutrition, rest and posture on the field."], ["Guides", "Nov 09, 2026", "Essential documents for tryouts", "See what clubs usually require and how to organize yourself in advance."], ["Sports", "Nov 05, 2026", "Basketball and volleyball: what scouts evaluate", "Fundamentals, game reading and attitude make a difference."], ["Families", "Nov 01, 2026", "Tryouts for minors: rights and care", "Guidance for families choosing safe tryouts."]], readMore: "Read more" },
            about: { tag: "About us", title: "Connecting talents to Brazilian sports", intro: "PA-Sports was created to bring athletes, families and clubs closer together. We gather reliable information about open tryouts and offer a mobile app to follow opportunities.", findTitle: "What you find here", findText: "Articles about tryouts, preparation and documentation, plus access to the official PA-Sports mobile app download.", downloadsTitle: "Our download center", downloadsText: "The Downloads page provides the link to download the PA-Sports mobile app in a simple and direct way.", values: ["🎯<b>Opportunity</b>Open access to tryouts across the country.", "🤝<b>Credibility</b>Organized and updated content.", "⚡<b>Practicality</b>Everything in a few clicks, on mobile or computer."], devTitle: "About the developers", devSub: "Meet the people who developed PA-Sports.", sport: "Sport", age: "Age", role: "Role", developers: [["Football", "19 years", "Developer"], ["Volleyball", "19 years", "Developer"], ["Football", "53 years", "Designer"]] },
            downloads: { tag: "Download", title: "PA-Sports Download", text: "Download the official PA-Sports mobile app.", button: "⬇ Download PA-Sports app", unavailable: "The app link has not been provided yet. Check back soon!" },
            stats: { tag: "Data dashboard", title: "Sports Tryout <span>Statistics</span>", intro: "Quickly discover which sports have the most tryouts registered on the platform and how many athletes have shown interest in participating.", demo: "🧪 Demonstration data", participation: "Athlete participation", modalities: "Tryouts registered by sport", donutAria: "Donut chart showing the percentage of tryouts by sport", compare: "Comparison between sports", compareSub: "Each bar's length is proportional to the share of tryouts for that sport.", interested: "Athletes interested by sport", barsAria: "Bar chart showing the number of athletes interested by sport", highlights: "Statistics highlights", observation: "Data note", demoText: "<strong>Demonstration data.</strong> The numbers on this page are examples and may change as new tryouts and registrations are recorded.", error: "The statistics could not be loaded right now. Please try again later.", registered: "registered athletes", interestedIn: "interested in", total: "of total registrations", all: "of registered tryouts", updated: "Data updated on", noData: "Updated data." }
        },
        "es": {
            accessibility: { title: "Accesibilidad", standard: "Modo estándar", protanopia: "Protanopia", deuteranopia: "Deuteranopia", tritanopia: "Tritanopia", grayscale: "Escala de grises" },
            nav: { home: "Inicio", about: "Sobre nosotros", stats: "Estadísticas", downloads: "⬇ Descargas" },
            footer: { sports: "Deportes", platform: "Plataforma", institutional: "Institucional", description: "La mayor plataforma de pruebas deportivas de Brasil. Conectando talentos con los mejores clubes y equipos del país.", contact: "contato@scoutbr.com.br", phone: "(11) 9999-0000", copyright: "© PA-Sports · Todos los derechos reservados · Hecho para el deporte brasileño" },
            index: { tag: "Pruebas", title: "Pruebas <span>Abiertas</span>", intro: "La mayor plataforma de pruebas deportivas de Brasil. Noticias, consejos y la aplicación móvil PA-Sports para atletas y clubes, todo en un solo lugar.", download: "⬇ Descargar la aplicación", project: "Conoce el proyecto", appTitle: "Aplicación PA-Sports", appText: "Descarga la aplicación móvil oficial y sigue las pruebas desde tu celular.", goDownloads: "Ir a Descargas →", recent: "Publicaciones recientes", cards: [["Consejos", "12 nov 2026", "Cómo prepararte para tu primera prueba", "Consejos prácticos de alimentación, descanso y postura en el campo."], ["Guías", "09 nov 2026", "Documentos esenciales para participar en pruebas", "Mira qué suelen exigir los clubes y cómo organizarte con anticipación."], ["Deportes", "05 nov 2026", "Baloncesto y voleibol: qué evalúan los ojeadores", "Los fundamentos, la lectura del juego y la actitud marcan la diferencia."], ["Familias", "01 nov 2026", "Pruebas para menores: derechos y cuidados", "Orientaciones para familias que eligen pruebas seguras."]], readMore: "Leer más" },
            about: { tag: "Sobre nosotros", title: "Conectando talentos con el deporte brasileño", intro: "PA-Sports nació para acercar a atletas, familias y clubes. Reunimos información confiable sobre pruebas abiertas y ofrecemos una aplicación móvil para seguir las oportunidades.", findTitle: "Qué encontrarás aquí", findText: "Artículos sobre pruebas, preparación y documentación, además del acceso a la descarga de la aplicación móvil oficial de PA-Sports.", downloadsTitle: "Nuestro centro de descargas", downloadsText: "La página de Descargas reúne el enlace para descargar la aplicación móvil PA-Sports de forma simple y directa.", values: ["🎯<b>Oportunidad</b>Acceso abierto a pruebas en todo el país.", "🤝<b>Credibilidad</b>Contenido organizado y actualizado.", "⚡<b>Practicidad</b>Todo en pocos clics, desde el celular o computadora."], devTitle: "Sobre los desarrolladores", devSub: "Conoce a quienes desarrollaron PA-Sports.", sport: "Deporte", age: "Edad", role: "Función", developers: [["Fútbol", "19 años", "Desarrollador"], ["Voleibol", "19 años", "Desarrollador"], ["fútbol", "53 años", "Diseñador"]] },
            downloads: { tag: "Descarga", title: "Descarga de PA-Sports", text: "Descarga la aplicación móvil oficial de PA-Sports.", button: "⬇ Descargar aplicación PA-Sports", unavailable: "El enlace de la aplicación aún no está disponible. ¡Vuelve pronto!" },
            stats: { tag: "Panel de datos", title: "Estadísticas de <span>Pruebas Deportivas</span>", intro: "Descubre rápidamente qué deportes concentran más pruebas registradas en la plataforma y cuántos atletas han mostrado interés en participar.", demo: "🧪 Datos demostrativos", participation: "Participación de los atletas", modalities: "Pruebas registradas por deporte", donutAria: "Gráfico de dona con el porcentaje de pruebas por deporte", compare: "Comparación entre deportes", compareSub: "La longitud de cada barra es proporcional a la parte de pruebas del deporte.", interested: "Atletas interesados por deporte", barsAria: "Gráfico de barras con la cantidad de atletas interesados por deporte", highlights: "Destacados de las estadísticas", observation: "Observación sobre los datos", demoText: "<strong>Datos demostrativos.</strong> Los números de esta página son ejemplos y pueden cambiar a medida que se registren nuevas pruebas e inscripciones.", error: "No fue posible cargar las estadísticas en este momento. Inténtalo de nuevo más tarde.", registered: "atletas inscritos", interestedIn: "interesados en", total: "del total de inscritos", all: "de las pruebas registradas", updated: "Datos actualizados el", noData: "Datos actualizados." }
        }
    };

    function getLang() {
        try { return localStorage.getItem("pa_language") || "pt-BR"; } catch (e) { return "pt-BR"; }
    }

    function setPath(obj, path) {
        return path.split(".").reduce(function (o, k) { return o && o[k]; }, obj);
    }

    function tr(key) {
        var lang = getLang();
        return setPath(T[lang], key) || setPath(T["pt-BR"], key) || key;
    }

    window.PA_I18N = { T: T, tr: tr, getLang: getLang };

    function setContent(selector, key) {
        var el = document.querySelector(selector);
        if (el) el.innerHTML = tr(key);
    }

    function applyStaticTranslations() {
        var lang = getLang();
        if (language) language.value = lang;

        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            el.innerHTML = tr(el.getAttribute("data-i18n"));
        });

        var navLinks = document.querySelectorAll("nav a");
        if (navLinks.length >= 4) {
            navLinks[0].textContent = tr("nav.home");
            navLinks[1].textContent = tr("nav.about");
            navLinks[2].textContent = tr("nav.stats");
            navLinks[3].textContent = tr("nav.downloads");
        }

        var page = location.pathname.split("/").pop() || "index.html";
        if (page === "index.html" || page === "") {
            setContent(".hero .tag", "index.tag"); setContent(".hero h1", "index.title"); setContent(".hero > .wrap > p", "index.intro");
            setContent(".hero .row .btn", "index.download"); setContent(".hero .row .btn.ghost", "index.project");
            setContent(".quick h2", "index.appTitle"); setContent(".quick p", "index.appText"); setContent(".quick .btn", "index.goDownloads");
            setContent(".sh h2", "index.recent");
            document.querySelectorAll(".card").forEach(function (card, i) { var d=T[lang].index.cards[i]; if (!d) return; card.querySelector(".pill").textContent=d[0]; card.querySelector(".meta span:nth-child(2)").textContent=d[1]; card.querySelector("h3").textContent=d[2]; card.querySelector("p").textContent=d[3]; card.querySelector(".btn").textContent=tr("index.readMore"); });
        }
        if (page === "sobre.html") {
            setContent(".page .tag", "about.tag"); setContent(".page h1", "about.title"); setContent(".page > p", "about.intro");
            var hs=document.querySelectorAll(".page h2"); if(hs[0]) hs[0].textContent=tr("about.findTitle"); if(hs[1]) hs[1].textContent=tr("about.downloadsTitle");
            var ps=document.querySelectorAll(".page > p"); if(ps[1]) ps[1].textContent=tr("about.findText"); if(ps[2]) ps[2].textContent=tr("about.downloadsText");
            document.querySelectorAll(".vals > div").forEach(function(e,i){ if(T[lang].about.values[i]) e.innerHTML=T[lang].about.values[i]; });
            setContent(".devs-title", "about.devTitle"); setContent(".devs-sub", "about.devSub");
            document.querySelectorAll(".dev").forEach(function(card,i){ var d=T[lang].about.developers[i]; if(!d)return; var dt=card.querySelectorAll("dt"); var dd=card.querySelectorAll("dd"); if(dt[0])dt[0].textContent=tr("about.sport"); if(dt[1])dt[1].textContent=tr("about.age"); if(dt[2])dt[2].textContent=tr("about.role"); if(dd[0])dd[0].textContent=d[0]; if(dd[1])dd[1].textContent=d[1]; if(dd[2])dd[2].textContent=d[2]; });
        }
        if (page === "downloads.html") { setContent(".app-card .tag", "downloads.tag"); setContent(".app-card h1", "downloads.title"); setContent(".app-card > p", "downloads.text"); setContent("#appLink", "downloads.button"); }
        if (page === "estatisticas.html") {
            setContent(".est-hero .tag", "stats.tag"); setContent(".est-hero h1", "stats.title"); setContent(".est-hero > .wrap > p", "stats.intro");
            setContent("#demoBadge", "stats.demo"); setContent("#tit-participacao", "stats.participation"); setContent("#tit-modalidades", "stats.modalities"); setContent("#tit-comparativo", "stats.compare"); setContent(".est-sub", "stats.compareSub"); setContent("#tit-grafico", "stats.interested"); setContent("#tit-destaques", "stats.highlights");
            var obs=document.querySelector("section[aria-label]"); if(obs) obs.setAttribute("aria-label", tr("stats.observation"));
            var g1=document.getElementById("graficoRosca"); if(g1) g1.setAttribute("aria-label",tr("stats.donutAria")); var g2=document.getElementById("graficoBarras"); if(g2) g2.setAttribute("aria-label",tr("stats.barsAria"));
            if(window.PA_STATS_RENDER) window.PA_STATS_RENDER();
        }
        document.querySelectorAll("footer h4").forEach(function(h, i){ var keys=["footer.sports","footer.platform","footer.institutional"]; if(keys[i]) h.textContent=tr(keys[i]); });
        var footerDesc=document.querySelector("footer .fg > div:first-child p"); if(footerDesc) footerDesc.textContent=tr("footer.description");
        var footerContact=document.querySelector("footer .fg > div:nth-child(4) li:first-child"); if(footerContact) footerContact.textContent=tr("footer.contact");
        var footerPhone=document.querySelector("footer .fg > div:nth-child(4) li:nth-child(2)"); if(footerPhone) footerPhone.textContent=tr("footer.phone");
        var cp=document.querySelector(".cp"); if(cp) cp.textContent=tr("footer.copyright");
        if(themeBtn) themeBtn.setAttribute("aria-label", lang === "en" ? "Toggle theme" : lang === "es" ? "Cambiar tema" : "Alternar tema");
        if(burger) burger.setAttribute("aria-label", lang === "en" ? "Open menu" : lang === "es" ? "Abrir menú" : "Abrir menu");
        if(language) language.setAttribute("aria-label", lang === "en" ? "Select language" : lang === "es" ? "Seleccionar idioma" : "Selecionar idioma");
        if(accessibilityBtn) accessibilityBtn.setAttribute("aria-label", lang === "en" ? "Open accessibility options" : lang === "es" ? "Abrir opciones de accesibilidad" : "Abrir opções de acessibilidade");
        var skip=document.querySelector(".skip"); if(skip) skip.textContent=lang === "en" ? "Skip to content" : lang === "es" ? "Saltar al contenido" : "Pular para o conteúdo";
        var mainNav=document.querySelector("nav[aria-label]"); if(mainNav) mainNav.setAttribute("aria-label", lang === "en" ? "Main navigation" : lang === "es" ? "Navegación principal" : "Principal");
        document.querySelectorAll(".logo").forEach(function(l){ l.setAttribute("aria-label", lang === "en" ? "PA-Sports, home" : lang === "es" ? "PA-Sports, inicio" : "PA-Sports, início"); });
        document.documentElement.lang = lang;
        var titles={"index.html":{pt:"PA-Sports · Peneiras Abertas",en:"PA-Sports · Open Tryouts",es:"PA-Sports · Pruebas Abiertas"},"sobre.html":{pt:"Sobre · PA-Sports",en:"About · PA-Sports",es:"Sobre · PA-Sports"},"estatisticas.html":{pt:"Estatísticas das Peneiras Esportivas · PA-Sports",en:"Sports Tryout Statistics · PA-Sports",es:"Estadísticas de Pruebas Deportivas · PA-Sports"},"downloads.html":{pt:"Downloads · PA-Sports",en:"Downloads · PA-Sports",es:"Descargas · PA-Sports"}};
        var titleSet=titles[page]; if(titleSet) document.title=titleSet[lang==='en'?'en':lang==='es'?'es':'pt'];
    }

    function setTheme() {
        try { var saved=localStorage.getItem("pa_theme"); if(saved) root.dataset.theme=saved; } catch(e){}
    }
    setTheme();

    if (burger && nav) {
        burger.addEventListener("click", function () { var aberto=nav.classList.toggle("open"); burger.setAttribute("aria-expanded", String(aberto)); });
        nav.addEventListener("click", function(e){ if(e.target.closest("a")){nav.classList.remove("open");burger.setAttribute("aria-expanded","false");} });
    }
    if (themeBtn) themeBtn.addEventListener("click", function(){ var escuro=getComputedStyle(root).colorScheme.indexOf("dark")===0; root.dataset.theme=escuro?"light":"dark"; try{localStorage.setItem("pa_theme",root.dataset.theme);}catch(e){} });

    function ensureColorFilters(){
        if(document.getElementById("paColorFilters")) return;
        var svg=document.createElementNS("http://www.w3.org/2000/svg","svg"); svg.id="paColorFilters"; svg.setAttribute("aria-hidden","true"); svg.style.position="absolute"; svg.style.width="0"; svg.style.height="0"; svg.style.display="none";
        svg.innerHTML='<defs><filter id="pa-protanopia"><feColorMatrix type="matrix" values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"/></filter><filter id="pa-deuteranopia"><feColorMatrix type="matrix" values="0.625 0.375 0 0 0  0.700 0.300 0 0 0  0 0.300 0.700 0 0  0 0 0 1 0"/></filter><filter id="pa-tritanopia"><feColorMatrix type="matrix" values="0.950 0.050 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"/></filter></defs>';
        document.documentElement.appendChild(svg);
    }
    function applyColorMode(mode){
        ensureColorFilters();
        body.classList.remove("cv-protanopia","cv-deuteranopia","cv-tritanopia","cv-grayscale");
        if(mode && mode !== "standard") body.classList.add("cv-"+mode);
        try{localStorage.setItem("pa_color_mode",mode||"standard");}catch(e){}
    }
    if(accessibilityBtn && accessibilityMenu){
        accessibilityBtn.addEventListener("click",function(){ var open=!accessibilityMenu.hasAttribute("hidden"); if(open){accessibilityMenu.setAttribute("hidden","");}else{accessibilityMenu.removeAttribute("hidden");} accessibilityBtn.setAttribute("aria-expanded",String(!open)); });
        accessibilityMenu.querySelectorAll("[data-color]").forEach(function(btn){btn.addEventListener("click",function(){applyColorMode(btn.dataset.color); accessibilityMenu.setAttribute("hidden",""); accessibilityBtn.setAttribute("aria-expanded","false");});});
    }
    if(language) language.addEventListener("change",function(){try{localStorage.setItem("pa_language",language.value);}catch(e){} applyStaticTranslations();});

    var initialColor="standard"; try{initialColor=localStorage.getItem("pa_color_mode")||"standard";}catch(e){}
    applyColorMode(initialColor);
    applyStaticTranslations();
})();
