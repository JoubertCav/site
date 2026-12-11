(function () {
  "use strict";

  var storageKey = "jc-lang";
  var root = document.documentElement;
  var supported = ["en", "pt"];

  // English is the source of truth and lives in the HTML. Only the Portuguese
  // strings are stored here; switching back to English restores the cached
  // original markup, so there is no duplicate English dictionary to maintain.
  var pt = {
    // Shared chrome
    "skip": "Ir para o conteúdo",
    "nav.presentation": "Apresentação",
    "nav.works": "Trabalhos",
    "nav.lecture": "Notas de Aula",
    "nav.contact": "Contato",
    "footer.email": "E-mail",

    // Home
    "title.index": "Joubert Cavalcante | Economia Política",
    "idx.kicker": "Economia &middot; UFPE, Recife",
    "idx.subtitle": "Sou mestrando em economia na Universidade Federal de Pernambuco. Economia política é o que mais me interessa: o que leva os agentes a decidir como decidem e quanto disso conseguimos explicar com modelos formais e, quando há bons dados, com inferência causal.",

    // Works
    "title.works": "Trabalhos | Joubert Cavalcante",
    "wk.h1": "Trabalhos",
    "wk.motto": "As perguntas que segui longe o bastante para escrever algo sobre elas.",
    "wk.label": "Artigos em elaboração",
    "wk.meta1": "Artigo em elaboração &middot; Em avaliação",
    "wk.p1": "Choques institucionais raramente ficam registrados, e por isso a estacionariedade espacial é difícil de testar. Em vez de supor uma forma funcional para choques que ninguém observa, o teste é construído a partir de comparações contrafactuais.",

    // Lecture Notes
    "title.teaching": "Notas de Aula | Joubert Cavalcante",
    "tc.h1": "Notas de aula",
    "tc.label": "Notas em andamento",
    "tc.lead": "Escrevo cada título desde o início e procuro mantê-lo autocontido, de modo que não é preciso nenhum curso nem professor específico para ler. Nenhum está terminado: publico cada parte quando fico satisfeito com ela.",
    "tc.status.prep": "Em preparação",
    "tc.ma": "Análise Matemática para Teoria Econômica",
    "tc.ma.p": "Começa pela lógica e pelos métodos de demonstração e constrói os números reais do zero. Daí segue para análise em &#8477;<sup>n</sup> e otimização, espaços métricos e o Teorema do Máximo, espaços de Banach e de Hilbert com teoria do ponto fixo, análise convexa e dualidade, e medida e integral de Lebesgue, terminando em programação dinâmica, controle ótimo, equilíbrio geral e teoria dos jogos.",
    // Not on the page yet: kept for the titles still to be published.
    "tc.prob": "Probabilidade e Inferência Estatística",
    "tc.prob.p": "Distribuições e estimação, testes de hipóteses e os argumentos assintóticos por trás dos resultados econométricos usuais, demonstrados em vez de apenas citados.",
    "tc.ts": "Séries Temporais",
    "tc.ts.p": "Dependência ao longo do tempo, estacionariedade e modelos dinâmicos, com estimação e previsão de séries temporais econômicas.",
    "tc.econometrics": "Econometria",
    "tc.econometrics.p": "Regressão e inferência com dados econômicos, com cada hipótese enunciada de forma explícita e suas consequências desenvolvidas.",
    "tc.causal": "Inferência Causal",
    "tc.causal.p": "Resultados potenciais e identificação, experimentos e o que fazer quando o experimento que você queria é impossível.",
    "tc.micro": "Teoria Microeconômica",
    "tc.micro.p": "Da escolha de uma pessoa até um mercado inteiro: teoria do consumidor e do produtor, equilíbrio e bem-estar e, depois, jogos, informação e estrutura de mercado.",
    "tc.gt": "Teoria dos Jogos",
    "tc.gt.p": "Conceitos de equilíbrio para jogos estáticos e dinâmicos, o que muda quando o jogo se repete ou a informação é privada, e as aplicações econômicas de cada caso.",
    "tc.pe": "Economia Política",
    "tc.pe.p": "Como decisões políticas se tornam política pública: escolha coletiva e instituições, votação, redistribuição e se os eleitores conseguem de fato cobrar de quem ganha.",

    // Contact
    "title.contact": "Contato | Joubert Cavalcante",
    "ct.h1": "Contato",
    "ct.lead": "E-mail é o jeito mais certeiro de me encontrar, seja sobre algo que escrevi, uma dúvida no material daqui ou um erro que você encontrou nele.",
    "ct.label": "Links",
    "ct.email": "E-mail",

    // 404
    "title.404": "Página não encontrada | Joubert Cavalcante",
    "nf.kicker": "Erro 404",
    "nf.h1": "Página não encontrada",
    "nf.subtitle": "Esta página foi movida ou nunca existiu.",
    "nf.act.home": "Voltar ao início",
    "nf.act.lecture": "Notas de aula"
  };

  var dict = { pt: pt };

  function preferredLang() {
    var saved = localStorage.getItem(storageKey);
    if (supported.indexOf(saved) !== -1) return saved;
    var browser = (navigator.language || "en").toLowerCase();
    return browser.indexOf("pt") === 0 ? "pt" : "en";
  }

  function currentLang() {
    return root.getAttribute("lang") === "pt" ? "pt" : "en";
  }

  function cacheOriginals() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el.dataset.i18nOriginal === undefined) el.dataset.i18nOriginal = el.innerHTML;
    });
  }

  // Theme-toggle label, localized. Mirrors theme.js semantics: the button
  // advertises the theme it will switch TO.
  var themeLabels = {
    en: { dark: "Light", light: "Dark" },
    pt: { dark: "Claro", light: "Escuro" }
  };

  // Exposed so theme.js can localize its label the moment the theme changes.
  window.jcThemeLabel = function (theme) {
    return themeLabels[currentLang()][theme === "dark" ? "dark" : "light"];
  };

  // Spoken name for the theme button; it starts with the visible label.
  var themeActions = {
    en: { dark: "switch to light mode", light: "switch to dark mode" },
    pt: { dark: "mudar para o tema claro", light: "mudar para o tema escuro" }
  };

  function applyThemeLabel() {
    var theme = root.dataset.theme === "dark" ? "dark" : "light";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      var label = window.jcThemeLabel(theme);
      button.textContent = label;
      button.setAttribute("aria-label", label + ", " + themeActions[currentLang()][theme]);
    });
  }

  function applyLang(lang) {
    root.setAttribute("lang", lang);
    var t = dict[lang];

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.dataset.i18n;
      if (t && t[key] !== undefined) {
        el.innerHTML = t[key];
      } else if (el.dataset.i18nOriginal !== undefined) {
        el.innerHTML = el.dataset.i18nOriginal;
      }
    });

    document.querySelectorAll("[data-lang-toggle]").forEach(function (button) {
      button.textContent = lang === "pt" ? "EN" : "PT";
      // The accessible name starts with the visible text so voice control ("click PT") works.
      button.setAttribute("aria-label", lang === "pt" ? "EN, switch to English" : "PT, mudar para português");
      button.setAttribute("lang", lang === "pt" ? "en" : "pt");
    });

    applyThemeLabel();
  }

  cacheOriginals();
  applyLang(preferredLang());

  document.addEventListener("DOMContentLoaded", function () {
    cacheOriginals();
    applyLang(preferredLang());
    document.querySelectorAll("[data-lang-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        var next = currentLang() === "pt" ? "en" : "pt";
        localStorage.setItem(storageKey, next);
        applyLang(next);
      });
    });
  });

  // Keep the theme label localized when the theme is toggled.
  document.addEventListener("jc:themechange", applyThemeLabel);
})();
