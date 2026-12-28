(function () {
  var STORE = "gs-site-lang";
  var TITLES = {
    ko: "Graph Styler — 옵시디언 그래프, 클릭 한 번으로",
    en: "Graph Styler — Your Obsidian graph, one click away"
  };
  var DESCRIPTIONS = {
    ko: "Graph Styler 0.6.1 사용 가이드. 테마 적용, 내 색상 그룹 유지, 3D 그래프, 프리셋 공유와 이미지 저장까지.",
    en: "Graph Styler 0.6.1 guide: themes, color group preservation, the 3D graph, sharing and image export."
  };

  function setLang(lang) {
    document.documentElement.lang = lang;
    document.title = TITLES[lang] || TITLES.ko;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", DESCRIPTIONS[lang] || DESCRIPTIONS.ko);
    document.querySelectorAll("[data-" + lang + "]").forEach(function (el) {
      var val = el.getAttribute("data-" + lang);
      if (val !== null) el.innerHTML = val;
    });
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    ["src", "href", "height"].forEach(function (attr) {
      document.querySelectorAll("[data-" + lang + "-" + attr + "]").forEach(function (el) {
        el.setAttribute(attr, el.getAttribute("data-" + lang + "-" + attr));
      });
    });
    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { setLang(btn.dataset.lang); });
  });

  document.querySelectorAll(".copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (!text) {
        var wrap = btn.closest(".snippet") || btn.closest(".prompt") || btn.parentElement;
        var el = wrap && (wrap.querySelector(".prompt-text") || wrap.querySelector("code"));
        text = el ? el.textContent : "";
      }
      navigator.clipboard.writeText(text).then(function () {
        var lang = document.documentElement.lang;
        var label = btn.textContent;
        btn.textContent = lang === "en" ? "Copied ✓" : "복사됨 ✓";
        btn.classList.add("done");
        setTimeout(function () {
          btn.textContent = btn.getAttribute("data-" + lang) || label;
          btn.classList.remove("done");
        }, 1400);
      });
    });
  });

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("video[autoplay]").forEach(function (video) {
      video.removeAttribute("autoplay");
      video.pause();
    });
  }

  var urlLang = "";
  try {
    var params = new URLSearchParams(window.location.search);
    urlLang = params.get("lang") || "";
  } catch (e) {}

  var pathLang = window.location.pathname.indexOf("/en") === 0 ? "en" : "";
  var saved = pathLang || urlLang || "ko";
  try { saved = localStorage.getItem(STORE) || "ko"; } catch (e) {}
  if (pathLang || urlLang) saved = pathLang || urlLang;
  if (saved === "en") setLang("en");
})();
