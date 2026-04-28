/* 原神风系测试 · GitHub Pages 静态版 */
(function () {
  "use strict";

  let DATA = null;
  const answers = {};
  let qIndex = 0;

  const $ = (id) => document.getElementById(id);

  function show(el, on) {
    if (!el) return;
    el.classList.toggle("is-hidden", !on);
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function pickResult(total) {
    const r = DATA.results.find((x) => total >= x.min && total <= x.max);
    return r || DATA.results[0];
  }

  function sumScore() {
    return DATA.questions.reduce((s, q) => s + (answers[q.id] || 0), 0);
  }

  function renderStepDots() {
    const host = $("step-dots");
    if (!host || !DATA) return;
    host.innerHTML = "";
    DATA.questions.forEach((_, i) => {
      const d = document.createElement("span");
      d.className = "step-dot";
      if (i < qIndex) d.classList.add("is-done");
      if (i === qIndex) d.classList.add("is-current");
      host.appendChild(d);
    });
  }

  function renderQuestion() {
    if (!DATA) return;
    const q = DATA.questions[qIndex];
    const n = DATA.questions.length;
    $("question-text").textContent = q.text;
    $("quiz-index-label").textContent = "第 " + (qIndex + 1) + " 题";
    $("quiz-fraction").textContent = pad2(qIndex + 1) + " / " + n;
    const pct = ((qIndex + 1) / n) * 100;
    const fill = $("progress-fill");
    const bar = $("progressbar");
    if (fill) fill.style.width = pct + "%";
    if (bar) bar.setAttribute("aria-valuenow", String(Math.round(pct)));

    const list = $("options");
    list.innerHTML = "";
    q.options.forEach((opt) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-btn";
      if (answers[q.id] === opt.points) btn.classList.add("is-on");
      const key = document.createElement("span");
      key.className = "opt-key";
      key.textContent = opt.key + ".";
      btn.appendChild(key);
      btn.appendChild(document.createTextNode(" " + opt.text));
      btn.addEventListener("click", function () {
        onChoose(opt.points);
      });
      li.appendChild(btn);
      list.appendChild(li);
    });

    const prev = $("btn-prev");
    if (prev) prev.disabled = qIndex === 0;
    renderStepDots();
  }

  function onChoose(points) {
    if (!DATA) return;
    const q = DATA.questions[qIndex];
    answers[q.id] = points;
    if (qIndex < DATA.questions.length - 1) {
      qIndex += 1;
      renderQuestion();
    } else {
      showResult();
    }
  }

  function showResult() {
    if (!DATA) return;
    const total = sumScore();
    const r = pickResult(total);
    show($("screen-start"), false);
    show($("screen-quiz"), false);
    show($("screen-result"), true);
    $("result-brand").textContent = DATA.meta.title;
    $("result-name").textContent = "「" + r.name + "」";
    $("result-range").textContent = r.scoreText + " · 你的总分：" + total;
    $("result-tags").textContent = "核心标签：" + r.tags;
    $("result-body").textContent = r.body;
    $("share-output-wrap")?.classList.add("is-hidden");
    $("share-tip")?.classList.add("is-hidden");
  }

  function goStart() {
    show($("screen-start"), true);
    show($("screen-quiz"), false);
    show($("screen-result"), false);
  }

  function goQuizFromStart() {
    qIndex = 0;
    DATA.questions.forEach((q) => {
      delete answers[q.id];
    });
    show($("screen-start"), false);
    show($("screen-quiz"), true);
    show($("screen-result"), false);
    renderQuestion();
  }

  function initShare() {
    const btn = $("btn-share");
    if (!btn) return;
    btn.addEventListener("click", function () {
      const card = $("share-card");
      if (!card || typeof html2canvas === "undefined") {
        $("share-tip")?.classList.remove("is-hidden");
        return;
      }
      btn.disabled = true;
      const tip = $("share-tip");
      html2canvas(card, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#e8fbf7",
        logging: false,
      })
        .then(function (canvas) {
          const url = canvas.toDataURL("image/png");
          const img = $("share-img");
          const wrap = $("share-output-wrap");
          if (img) {
            img.src = url;
            img.classList.remove("is-hidden");
          }
          if (wrap) wrap.classList.remove("is-hidden");
        })
        .catch(function () {
          if (tip) tip.classList.remove("is-hidden");
        })
        .finally(function () {
          btn.disabled = false;
        });
    });
  }

  function bind() {
    $("btn-start")?.addEventListener("click", goQuizFromStart);
    $("btn-prev")?.addEventListener("click", function () {
      if (qIndex > 0) {
        qIndex -= 1;
        renderQuestion();
      }
    });
    $("btn-retry")?.addEventListener("click", goStart);
    initShare();
  }

  async function boot() {
    bind();
    try {
      const res = await fetch("./quiz-data.json", { cache: "no-store" });
      if (!res.ok) throw new Error("load json");
      DATA = await res.json();
    } catch (e) {
      const lede = document.querySelector(".lede");
      if (lede) {
        lede.textContent =
          "无法加载本地题目数据。若你是直接双击打开本页，请用 GitHub Pages 或本地简单服务器（见 README）再试。";
      }
      return;
    }
    $("meta-title").textContent = DATA.meta.title;
    $("meta-en").textContent = DATA.meta.titleEn || "ANEMO";
    $("meta-welcome").textContent = DATA.meta.welcome;
    $("meta-disclaimer").textContent = DATA.meta.disclaimer;
    document.title = DATA.meta.title;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    void boot();
  }
})();
