/* ============================================================
   إعدادات الإعلانات — الملف الوحيد اللي بتلمسه.
   لما تيجي شبكة إعلانات وتديك كود، الزقه في الخانة بتاعته
   وغيّر enabled لـ true. كل الصفحات هتشيل إعلانات في نفس اللحظة.
   ============================================================ */
window.SHEET_ADS = {
  enabled: true,

  /* كود شبكة الإعلانات نفسها (Monetag — In-Page Push، zone 12612770).
     بيتحمّل مرة واحدة في الصفحة. */
  network: "<script>(function(s){s.dataset.zone='12612770',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))<\/script>",

  slots: {
    // أعلى الصفحة الرئيسية
    home: "",

    // آخر الصفحة الرئيسية
    "home-bottom": "",

    // أعلى المقال (تحت العنوان)
    top: "",

    // آخر المقال (تحت النص)
    bottom: ""
  }
};

/* ---------- من هنا لتحت مفيش حاجة محتاجة تتغير ---------- */
(function () {
  var cfg = window.SHEET_ADS;
  if (!cfg || !cfg.enabled) return;

  function mount(box, html) {
    if (!html) return;
    var tpl = document.createElement("template");
    tpl.innerHTML = html;
    var nodes = tpl.content.childNodes;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.tagName === "SCRIPT") {
        var s = document.createElement("script");
        for (var j = 0; j < n.attributes.length; j++) {
          s.setAttribute(n.attributes[j].name, n.attributes[j].value);
        }
        s.text = n.text;
        box.appendChild(s);
      } else {
        box.appendChild(n.cloneNode(true));
      }
    }
  }

  function run() {
    if (cfg.network) {
      mount(document.body, cfg.network);
    }
    var boxes = document.querySelectorAll(".ad-slot[data-slot]");
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      var key = box.getAttribute("data-slot");
      mount(box, cfg.slots[key]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
