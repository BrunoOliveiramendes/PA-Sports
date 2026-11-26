/* =========================================================
   PA-SPORTS · DADOS DAS ESTATÍSTICAS
   ---------------------------------------------------------
   ⚠ DADOS DEMONSTRATIVOS: não são estatísticas reais.

   Este é o ÚNICO arquivo que precisa ser editado para trocar
   os valores. Para usar dados reais de um banco/API, veja a
   função obterDados() em js/estatisticas.js (basta fazer um
   fetch que devolva este mesmo formato).

   Formato esperado:
   - demonstrativo: true enquanto os números forem de exemplo
   - atualizadoEm:  texto livre (ex.: "25/11/2026") ou null
   - modalidades:   peneiras cadastradas, por modalidade
        percentual (0-100), quantidade (nº de peneiras ou null)
   - participantes: totalInscritos + interessados por modalidade
========================================================= */

window.PA_ESTATISTICAS = {
    demonstrativo: true,
    atualizadoEm: null,

    /* ---------- Peneiras cadastradas por modalidade (%) ---------- */
    modalidades: [
        { id: "futebol",  nome: "Futebol",  emoji: "⚽", cor: "#16a34a", percentual: 65, quantidade: null },
        { id: "volei",    nome: "Vôlei",    emoji: "🏐", cor: "#0284c7", percentual: 15, quantidade: null },
        { id: "basquete", nome: "Basquete", emoji: "🏀", cor: "#ea580c", percentual: 10, quantidade: null },
        { id: "futsal",   nome: "Futsal",   emoji: "🥅", cor: "#7c3aed", percentual: 7,  quantidade: null },
        { id: "outros",   nome: "Outros",   emoji: "🏅", cor: "#f59e0b", percentual: 3,  quantidade: null }
    ],

    /* ---------- Participação dos atletas ---------- */
    participantes: {
        totalInscritos: 1250,
        porModalidade: [
            { id: "futebol",  nome: "Futebol",             emoji: "⚽", cor: "#16a34a", interessados: 780 },
            { id: "basquete", nome: "Basquete",            emoji: "🏀", cor: "#ea580c", interessados: 180 },
            { id: "volei",    nome: "Vôlei",               emoji: "🏐", cor: "#0284c7", interessados: 160 },
            { id: "outros",   nome: "Outras modalidades",  emoji: "🥅", cor: "#7c3aed", interessados: 130 }
        ]
    }
};
