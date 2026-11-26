/* =========================================================
   PA-SPORTS · SCRIPT DAS ESTATÍSTICAS
   Lê os dados, desenha os gráficos (SVG/CSS puros, sem
   bibliotecas) e controla as animações.
========================================================= */

(function () {
    "use strict";

    var SVG_NS = "http://www.w3.org/2000/svg";
    var reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var formatoInteiro = new Intl.NumberFormat("pt-BR");
    function tr(key) { return window.PA_I18N ? window.PA_I18N.tr(key) : key; }
    function nomeModalidade(m) {
        var mapa = { futebol: ["Futebol", "Football", "Fútbol"], volei: ["Vôlei", "Volleyball", "Voleibol"], basquete: ["Basquete", "Basketball", "Baloncesto"], futsal: ["Futsal", "Futsal", "Fútbol sala"], outros: ["Outros", "Other", "Otros"] };
        var x = mapa[m.id] || [m.nome, m.nome, m.nome];
        var l = window.PA_I18N ? window.PA_I18N.getLang() : "pt-BR";
        return x[l === "en" ? 1 : l === "es" ? 2 : 0];
    }


    /* =========================================================
       1. FONTE DOS DADOS
       Hoje: lê window.PA_ESTATISTICAS (js/dados-estatisticas.js).
       Para usar uma API/banco, troque o corpo desta função por:

           return fetch("/api/estatisticas").then(function (r) {
               return r.json();
           });

       O JSON só precisa ter o mesmo formato do arquivo de dados.
    ========================================================= */
    function obterDados() {
        return Promise.resolve(window.PA_ESTATISTICAS);
    }


    /* =========================================================
       2. UTILITÁRIOS
    ========================================================= */

    function el(tag, classe, html) {
        var e = document.createElement(tag);
        if (classe) e.className = classe;
        if (html !== undefined) e.innerHTML = html;
        return e;
    }

    function svg(tag, attrs) {
        var e = document.createElementNS(SVG_NS, tag);
        Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
        return e;
    }

    function $(id) { return document.getElementById(id); }

    function formatarPct(n) {
        return (Math.round(n * 10) / 10).toString().replace(".", ",") + "%";
    }

    function porId(lista, id) {
        for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i];
        return null;
    }

    // Texto do número que cresce: guarda o alvo em data-* e anima depois
    function numeroAnimado(valor, sufixo, decimais) {
        return '<span data-count="' + valor + '" data-suffix="' + (sufixo || "") +
               '" data-decimals="' + (decimais || 0) + '">0' + (sufixo || "") + "</span>";
    }

    function textoFinal(valor, sufixo, decimais) {
        var txt = decimais
            ? valor.toFixed(decimais).replace(".", ",")
            : formatoInteiro.format(Math.round(valor));
        return txt + (sufixo || "");
    }

    function animarNumero(span) {
        var alvo = parseFloat(span.dataset.count);
        var sufixo = span.dataset.suffix;
        var decimais = parseInt(span.dataset.decimals, 10);

        if (reduzirMovimento) {
            span.textContent = textoFinal(alvo, sufixo, decimais);
            return;
        }
        var duracao = 1400;
        var inicio = null;
        function passo(t) {
            if (inicio === null) inicio = t;
            var p = Math.min((t - inicio) / duracao, 1);
            var suave = 1 - Math.pow(1 - p, 3);              // ease-out
            span.textContent = textoFinal(alvo * suave, sufixo, decimais);
            if (p < 1) requestAnimationFrame(passo);
        }
        requestAnimationFrame(passo);
    }


    /* =========================================================
       3. CARDS DE PARTICIPAÇÃO
    ========================================================= */

    function renderCardsParticipacao(dados) {
        var box = $("cardsParticipacao");
        var total = dados.participantes.totalInscritos;

        // Card principal
        var principal = el("article", "est-card principal");
        principal.innerHTML =
            '<div class="est-card-icone" aria-hidden="true">👥</div>' +
            '<div class="est-card-texto">' +
                '<div class="est-card-valor">' + numeroAnimado(total) + "</div>" +
                '<div class="est-card-rotulo">' + tr('stats.registered') + '</div>' +
            "</div>";
        box.appendChild(principal);

        // Um card por modalidade
        dados.participantes.porModalidade.forEach(function (m) {
            var parte = total ? (m.interessados / total) * 100 : 0;
            var card = el("article", "est-card");
            card.style.setProperty("--c", m.cor);
            card.innerHTML =
                '<div class="est-card-icone" aria-hidden="true">' + m.emoji + "</div>" +
                '<div class="est-card-valor">' + numeroAnimado(m.interessados) + "</div>" +
                '<div class="est-card-rotulo">' + tr('stats.interestedIn') + ' ' + nomeModalidade(m).toLowerCase() + '</div>' +
                '<div class="est-card-barra"><i data-largura="' + parte + '"></i></div>' +
                '<div class="est-card-parte">' + formatarPct(parte) + " do total de inscritos</div>";
            box.appendChild(card);
        });
    }


    /* =========================================================
       4. GRÁFICO DE ROSCA + LEGENDA
    ========================================================= */

    function renderRosca(dados) {
        var area = $("graficoRosca");
        var legenda = $("legendaRosca");
        var itens = dados.modalidades;

        var grafico = svg("svg", { viewBox: "0 0 200 200", "aria-hidden": "true" });
        grafico.appendChild(svg("circle", { "class": "est-rosca-trilho", cx: 100, cy: 100, r: 76 }));

        // Texto central
        var centro = el("div", "est-rosca-centro");
        area.appendChild(grafico);
        area.appendChild(centro);

        function centroPadrao() {
            centro.innerHTML =
                '<span class="est-rosca-emoji" aria-hidden="true">🏆</span>' +
                '<span class="est-rosca-pct">100%</span>' +
                '<span class="est-rosca-nome">' + tr('stats.all') + '</span>';
        }
        centroPadrao();

        var segmentos = {};
        var linhas = {};
        var acumulado = 0;

        itens.forEach(function (m, i) {
            var inicio = acumulado;
            acumulado += m.percentual;

            // pathLength=100 faz o traço ser medido em "porcentagem"
            var seg = svg("circle", {
                "class": "est-segmento", cx: 100, cy: 100, r: 76,
                pathLength: 100,
                transform: "rotate(-90 100 100)",
                "stroke-dashoffset": -inicio,
                tabindex: 0,
                "aria-label": nomeModalidade(m) + ": " + formatarPct(m.percentual)
            });
            seg.style.setProperty("--c", m.cor);
            seg.style.transitionDelay = (i * 120) + "ms";
            seg.dataset.alvo = Math.max(m.percentual - 0.6, 0) + " " + (100 - Math.max(m.percentual - 0.6, 0));
            grafico.appendChild(seg);
            segmentos[m.id] = seg;

            // Item da legenda
            var li = el("li");
            li.style.setProperty("--c", m.cor);
            li.tabIndex = 0;
            var detalhe = (m.quantidade !== null && m.quantidade !== undefined)
                ? "<small>" + formatoInteiro.format(m.quantidade) + " peneiras</small>" : "";
            li.innerHTML =
                '<span class="est-legenda-emoji" aria-hidden="true">' + m.emoji + "</span>" +
                '<span class="est-legenda-nome">' + nomeModalidade(m) + detalhe + "</span>" +
                '<span class="est-legenda-pct">' + formatarPct(m.percentual) + "</span>";
            legenda.appendChild(li);
            linhas[m.id] = li;

            [seg, li].forEach(function (alvo) {
                alvo.addEventListener("mouseenter", function () { ativar(m); });
                alvo.addEventListener("focus", function () { ativar(m); });
                alvo.addEventListener("mouseleave", desativar);
                alvo.addEventListener("blur", desativar);
            });
        });

        function ativar(m) {
            area.classList.add("ativo");
            Object.keys(segmentos).forEach(function (id) {
                segmentos[id].classList.toggle("ativo", id === m.id);
                linhas[id].classList.toggle("ativo", id === m.id);
            });
            centro.innerHTML =
                '<span class="est-rosca-emoji" aria-hidden="true">' + m.emoji + "</span>" +
                '<span class="est-rosca-pct" style="color:' + m.cor + '">' + formatarPct(m.percentual) + "</span>" +
                '<span class="est-rosca-nome">' + nomeModalidade(m) + "</span>";
        }

        function desativar() {
            area.classList.remove("ativo");
            Object.keys(segmentos).forEach(function (id) {
                segmentos[id].classList.remove("ativo");
                linhas[id].classList.remove("ativo");
            });
            centroPadrao();
        }
    }


    /* =========================================================
       5. INFOGRÁFICO COMPARATIVO
       Barras proporcionais à maior modalidade.
    ========================================================= */

    function renderComparativo(dados) {
        var box = $("infograficoComparativo");
        var maior = Math.max.apply(null, dados.modalidades.map(function (m) { return m.percentual; }));

        dados.modalidades.forEach(function (m, i) {
            var largura = maior ? (m.percentual / maior) * 100 : 0;
            var linha = el("div", "est-linha");
            linha.style.setProperty("--c", m.cor);
            linha.innerHTML =
                '<div class="est-linha-nome"><span aria-hidden="true">' + m.emoji + "</span>" + nomeModalidade(m) + "</div>" +
                '<div class="est-linha-trilho" role="img" aria-label="' + nomeModalidade(m) + ": " + formatarPct(m.percentual) + '">' +
                    '<span class="est-linha-fill" data-largura="' + largura + '" style="transition-delay:' + (i * 100) + 'ms"></span>' +
                "</div>" +
                '<div class="est-linha-pct">' + numeroAnimado(m.percentual, "%") + "</div>";
            box.appendChild(linha);
        });
    }


    /* =========================================================
       6. GRÁFICO DE BARRAS (PARTICIPANTES)
    ========================================================= */

    function renderBarras(dados) {
        var box = $("graficoBarras");
        var itens = dados.participantes.porModalidade;
        var total = dados.participantes.totalInscritos;
        var maior = Math.max.apply(null, itens.map(function (m) { return m.interessados; }));

        // Escala "redonda" (ex.: 780 -> 800) com 4 divisões
        var passo = Math.pow(10, Math.floor(Math.log(maior / 4) / Math.LN10));
        var unidades = [1, 2, 2.5, 5, 10];
        for (var u = 0; u < unidades.length; u++) {
            if (unidades[u] * passo * 4 >= maior) { passo = unidades[u] * passo; break; }
        }
        var teto = passo * 4;

        var area = el("div", "est-barras-area");
        box.style.setProperty("--n", itens.length);

        for (var g = 0; g <= 4; g++) {
            var grade = el("div", "est-grade", "<span>" + formatoInteiro.format(passo * g) + "</span>");
            grade.style.bottom = (g * 25) + "%";
            area.appendChild(grade);
        }

        var colunas = el("div", "est-colunas");
        colunas.style.setProperty("--n", itens.length);
        itens.forEach(function (m, i) {
            var parte = total ? (m.interessados / total) * 100 : 0;
            var col = el("div", "est-coluna");
            col.style.setProperty("--c", m.cor);
            col.tabIndex = 0;
            col.title = nomeModalidade(m) + ": " + formatoInteiro.format(m.interessados) +
                        " " + tr('stats.interestedIn') + " (" + formatarPct(parte) + " " + tr('stats.total') + ")";
            col.innerHTML =
                '<span class="est-coluna-valor">' + numeroAnimado(m.interessados) + "</span>" +
                '<div class="est-coluna-barra" data-altura="' + (m.interessados / teto * 100) +
                '" style="transition-delay:' + (i * 120) + 'ms"></div>';
            colunas.appendChild(col);
        });
        area.appendChild(colunas);
        box.appendChild(area);

        var eixo = el("div", "est-eixo");
        eixo.style.setProperty("--n", itens.length);
        itens.forEach(function (m) {
            var parte = total ? (m.interessados / total) * 100 : 0;
            eixo.appendChild(el("div", "",
                '<b aria-hidden="true">' + m.emoji + "</b>" + nomeModalidade(m) +
                "<small>" + formatarPct(parte) + "</small>"));
        });
        box.appendChild(eixo);
    }


    /* =========================================================
       7. DESTAQUES (gerados a partir dos dados)
    ========================================================= */

    function renderDestaques(dados) {
        var box = $("listaDestaques");
        var futebolPeneiras = porId(dados.modalidades, "futebol");
        var voleiPeneiras = porId(dados.modalidades, "volei");
        var futebolInteresse = porId(dados.participantes.porModalidade, "futebol");
        var total = dados.participantes.totalInscritos;

        var lista = [];
        if (futebolPeneiras) lista.push({
            emoji: "⚽", cor: futebolPeneiras.cor, valor: futebolPeneiras.percentual, sufixo: "%",
            texto: tr("stats.all") + " " + tr("stats.interestedIn") + " futebol.", progresso: futebolPeneiras.percentual
        });
        lista.push({
            emoji: "👥", cor: "#0a7ea4", valor: total, sufixo: "",
            texto: tr("stats.registered") + " na plataforma.", progresso: 100
        });
        if (futebolInteresse) lista.push({
            emoji: "🔥", cor: futebolInteresse.cor, valor: futebolInteresse.interessados, sufixo: "",
            texto: tr("stats.interestedIn") + " futebol.",
            progresso: total ? (futebolInteresse.interessados / total) * 100 : 0
        });
        if (voleiPeneiras) lista.push({
            emoji: "🏐", cor: voleiPeneiras.cor, valor: voleiPeneiras.percentual, sufixo: "%",
            texto: tr("stats.all") + " " + tr("stats.interestedIn") + " vôlei.", progresso: voleiPeneiras.percentual
        });

        lista.forEach(function (d) {
            var card = el("article", "est-destaque");
            card.style.setProperty("--c", d.cor);
            card.innerHTML =
                '<span class="est-destaque-emoji" aria-hidden="true">' + d.emoji + "</span>" +
                '<div class="est-destaque-valor">' + numeroAnimado(d.valor, d.sufixo) + "</div>" +
                "<p>" + d.texto + "</p>" +
                '<div class="est-card-barra"><i data-largura="' + d.progresso + '"></i></div>';
            box.appendChild(card);
        });
    }


    /* =========================================================
       8. OBSERVAÇÃO / AVISO DE DADOS DEMONSTRATIVOS
    ========================================================= */

    function renderObservacao(dados) {
        var texto = $("textoObservacao");
        if (dados.demonstrativo) {
            $("demoBadge").hidden = false;
            texto.innerHTML = tr("stats.demoText");
        } else if (dados.atualizadoEm) {
            texto.textContent = tr("stats.updated") + " " + dados.atualizadoEm + ".";
        }
    }


    /* =========================================================
       9. ANIMAÇÃO AO ROLAR A PÁGINA
       Quando uma seção aparece na tela: números crescem, barras
       e a rosca se preenchem.
    ========================================================= */

    function preencher(secao) {
        secao.classList.add("in");

        secao.querySelectorAll("[data-count]").forEach(animarNumero);

        secao.querySelectorAll("[data-largura]").forEach(function (b) {
            b.style.width = b.dataset.largura + "%";
        });
        secao.querySelectorAll("[data-altura]").forEach(function (b) {
            b.style.height = b.dataset.altura + "%";
        });
        secao.querySelectorAll(".est-segmento").forEach(function (s) {
            s.setAttribute("stroke-dasharray", s.dataset.alvo);
            s.style.strokeDasharray = s.dataset.alvo;
        });
    }

    function observarSecoes() {
        var secoes = document.querySelectorAll(".reveal");

        if (reduzirMovimento || !("IntersectionObserver" in window)) {
            secoes.forEach(preencher);
            return;
        }
        var obs = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (e) {
                if (e.isIntersecting) {
                    preencher(e.target);
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.2 });
        secoes.forEach(function (s) { obs.observe(s); });
    }


    /* =========================================================
       10. INÍCIO
    ========================================================= */

    function renderTudo() {
        obterDados().then(function (dados) {
            ["cardsParticipacao","graficoRosca","legendaRosca","infograficoComparativo","graficoBarras","listaDestaques"].forEach(function(id){ var box=$(id); if(box) box.innerHTML=""; });
            var soma = dados.modalidades.reduce(function (t, m) { return t + m.percentual; }, 0);
            if (Math.round(soma) !== 100) console.warn("[Estatísticas] Os percentuais de modalidades somam " + soma + "%, e não 100%.");
            var somaAtletas = dados.participantes.porModalidade.reduce(function (t, m) { return t + m.interessados; }, 0);
            if (somaAtletas !== dados.participantes.totalInscritos) console.warn("[Estatísticas] Interessados por modalidade (" + somaAtletas + ") não bate com o total de inscritos (" + dados.participantes.totalInscritos + ").");
            renderCardsParticipacao(dados); renderRosca(dados); renderComparativo(dados); renderBarras(dados); renderDestaques(dados); renderObservacao(dados); observarSecoes();
        }).catch(function (erro) {
            console.error("[Estatísticas] Não foi possível carregar os dados.", erro);
            var aviso = el("p", "est-aviso", tr("stats.error"));
            var main = $("main"); main.insertBefore(aviso, main.children[1] || null);
        });
    }
    window.PA_STATS_RENDER = renderTudo;
    renderTudo();
})();
