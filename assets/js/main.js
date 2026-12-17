// Madrie — interações leves do site institucional
(function () {
  var WHATSAPP = "5544998099864";
  var MSG_PADRAO = "Olá! Vim pelo site da Madrie e gostaria de solicitar um orçamento.";

  document.documentElement.classList.add("js");

  // Links do WhatsApp com mensagem pronta (geral ou do serviço escolhido)
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    var servico = a.getAttribute("data-wa");
    var msg = servico
      ? "Olá! Vim pelo site da Madrie e gostaria de saber mais sobre " + servico + "."
      : MSG_PADRAO;
    a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
  });

  // Menu no celular
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu");
  function fecharMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  }
  toggle.addEventListener("click", function () {
    var aberto = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(aberto));
    toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", fecharMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fecharMenu(); });

  // Sombra no cabeçalho ao rolar
  var header = document.querySelector(".header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Entrada suave dos blocos
  var alvos = document.querySelectorAll(".section__head, .svc, .proj, .step, .about__intro, .about__values, .pessoa, .quote, .contact__info, .contact__map");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    alvos.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  // Símbolo da Madrie: anima ao abrir e de novo sempre que a pessoa volta ao topo (ou à aba)
  var simbolo = document.querySelector(".hero__symbol");
  if (simbolo) {
    var simboloVisivel = true;
    var animarSimbolo = function () {
      simbolo.classList.remove("is-animando");
      void simbolo.getBoundingClientRect();
      simbolo.classList.add("is-animando");
    };
    animarSimbolo();
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && !simboloVisivel) animarSimbolo();
          simboloVisivel = en.isIntersecting;
        });
      }, { threshold: 0.35 }).observe(simbolo);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible" && simboloVisivel) animarSimbolo();
    });
  }

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
