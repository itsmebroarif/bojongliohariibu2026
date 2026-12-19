/* 06 — Animasi GSAP + ScrollTrigger (fallback IntersectionObserver bila CDN gagal) */
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var data = window.GALLERY_DATA || [];
  var photos = data.filter(function (i) { return i.type === "photo"; }).length;
  var videos = data.filter(function (i) { return i.type === "video"; }).length;
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var key = el.getAttribute("data-count");
    el.textContent = key === "photo" ? photos : key === "video" ? videos : el.textContent;
  });

  if (reduced) return;

  /* Kelopak bunga jatuh di hero */
  var hero = document.querySelector(".hero");
  if (hero && window.gsap) {
    for (var i = 0; i < 16; i++) {
      var p = document.createElement("span");
      p.className = "petal";
      p.style.left = (Math.random() * 96) + "%";
      hero.appendChild(p);
      gsap.to(p, {
        y: hero.offsetHeight + 80, x: "+=" + (Math.random() * 120 - 60),
        rotation: 360, opacity: 0, duration: 7 + Math.random() * 6,
        repeat: -1, delay: Math.random() * 6, ease: "none"
      });
    }
  }

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".hero-animate", { y: 36, opacity: 0, duration: .9, stagger: .12, ease: "power3.out" });
    gsap.utils.toArray(".reveal").forEach(function (el) {
      gsap.from(el, {
        y: 34, opacity: 0, duration: .7, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 92%", once: true }
      });
    });
    var heroImg = document.querySelector(".hero-parallax");
    if (heroImg) gsap.to(heroImg, {
      yPercent: 6, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
    /* Angka statistik naik */
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.textContent, 10) || 0;
      if (!target) return;
      var obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 1.4, ease: "power1.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: function () { el.textContent = Math.round(obj.v); }
      });
    });
  } else if ("IntersectionObserver" in window) {
    /* Fallback: tampilkan elemen tanpa mengandalkan GSAP */
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.style.opacity = "1"; e.target.style.transform = "none"; io.unobserve(e.target); }
      });
    }, { threshold: .08 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  }
})();
