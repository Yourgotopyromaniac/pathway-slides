/* Navigation, scaling and the rehearsal timer */
(function () {
  "use strict";

  var stage = document.getElementById("stage");
  var slides = Array.prototype.slice.call(stage.querySelectorAll(".slide"));
  var countCurrent = document.getElementById("count-current");
  var countTotal = document.getElementById("count-total");
  var progress = document.getElementById("progress");
  var timer = document.getElementById("timer");
  var timerTotal = document.getElementById("timer-total");
  var timerSlide = document.getElementById("timer-slide");
  var hint = document.getElementById("hint");

  var BUDGET_SECONDS = 120;
  var current = -1;

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function fit() {
    var scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.setProperty("--scale", scale);
  }
  window.addEventListener("resize", fit);
  fit();

  function go(index) {
    index = Math.max(0, Math.min(slides.length - 1, index));
    if (index === current) return;

    if (current >= 0) slides[current].classList.remove("is-active");
    var slide = slides[index];
    // Forces a reflow so entrance animations replay on revisits
    void slide.offsetWidth;
    slide.classList.add("is-active");
    current = index;

    stage.dataset.theme = slide.dataset.theme || "light";
    stage.dataset.chrome = slide.dataset.chrome || "show";
    countCurrent.textContent = pad(index + 1);
    progress.style.setProperty("--progress", (index + 1) / slides.length);

    if (location.hash !== "#" + (index + 1)) {
      history.replaceState(null, "", "#" + (index + 1));
    }
    slideStartedAt = Date.now();
    renderTimer();
  }

  function next() {
    go(current + 1);
  }
  function prev() {
    go(current - 1);
  }

  countTotal.textContent = pad(slides.length);

  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
      case "PageDown":
      case " ":
      case "Enter":
        e.preventDefault();
        next();
        break;
      case "ArrowLeft":
      case "ArrowUp":
      case "PageUp":
      case "Backspace":
        e.preventDefault();
        prev();
        break;
      case "Home":
        go(0);
        break;
      case "End":
        go(slides.length - 1);
        break;
      case "f":
      case "F":
        toggleFullscreen();
        break;
      case "t":
      case "T":
        toggleTimer();
        break;
      case "r":
      case "R":
        resetTimer();
        break;
      default:
        if (/^[1-9]$/.test(e.key)) go(Number(e.key) - 1);
    }
    hideHint();
  });

  // Left third goes back; the rest goes forward
  document.addEventListener("click", function (e) {
    if (e.clientX < window.innerWidth / 3) prev();
    else next();
    hideHint();
  });

  var touchX = null;
  document.addEventListener(
    "touchstart",
    function (e) {
      touchX = e.touches[0].clientX;
    },
    { passive: true }
  );
  document.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) {
      e.preventDefault();
      dx < 0 ? next() : prev();
    }
    touchX = null;
  });

  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () {});
    else document.exitFullscreen();
  }

  var deckStartedAt = null;
  var slideStartedAt = Date.now();

  function fmt(sec) {
    sec = Math.max(0, Math.floor(sec));
    return Math.floor(sec / 60) + ":" + pad(sec % 60);
  }

  function renderTimer() {
    if (!timer.classList.contains("is-visible")) return;
    var now = Date.now();
    var total = deckStartedAt ? (now - deckStartedAt) / 1000 : 0;
    var onSlide = (now - slideStartedAt) / 1000;
    var target = Number(slides[current].dataset.seconds || 0);
    timerTotal.textContent = fmt(total) + " / " + fmt(BUDGET_SECONDS);
    timerSlide.textContent = "slide " + fmt(onSlide) + (target ? " of 0:" + pad(target) : "");
    timer.classList.toggle("is-over", total > BUDGET_SECONDS);
  }

  function toggleTimer() {
    timer.classList.toggle("is-visible");
    if (timer.classList.contains("is-visible") && !deckStartedAt) resetTimer();
    renderTimer();
  }

  function resetTimer() {
    deckStartedAt = Date.now();
    slideStartedAt = Date.now();
    renderTimer();
  }

  setInterval(renderTimer, 250);

  var hintTimeout = setTimeout(hideHint, 4000);
  function hideHint() {
    clearTimeout(hintTimeout);
    hint.classList.add("is-hidden");
  }

  function fromHash() {
    var n = parseInt(location.hash.slice(1), 10);
    return isNaN(n) ? 0 : n - 1;
  }
  window.addEventListener("hashchange", function () {
    go(fromHash());
  });

  // Fonts first, so the opening animation doesn't reflow
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
    go(fromHash());
  });
})();
