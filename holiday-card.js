/*
  HOLIDAY CARD 2026
  Seasonal greeting overlay. Delete this file after New Year's,
  along with holiday-card.css, img/holiday-card-2026.jpg,
  and the marked block in index.html.
*/
(() => {
  const KEY = "bbd-holiday-card-2026";
  const root = document.getElementById("holiday-card");
  if (!root) return;

  let stored = false;
  try {
    stored = sessionStorage.getItem(KEY) === "dismissed";
  } catch (e) {}
  if (stored) {
    root.remove();
    return;
  }

  const closeBtn = root.querySelector(".hc-close");
  const img = root.querySelector("img");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let gone = false;
  let open = false;

  const page = () => [...document.body.children].filter((el) => el !== root);

  const finish = () => {
    if (gone) return;
    gone = true;
    document.body.classList.remove("hc-open");
    page().forEach((el) => {
      el.inert = false;
    });
    root.remove();
  };

  const dismiss = () => {
    if (gone || root.classList.contains("is-leaving")) return;
    try {
      sessionStorage.setItem(KEY, "dismissed");
    } catch (e) {}
    if (reduce) {
      finish();
      return;
    }
    root.classList.add("is-leaving");
    const onEnd = (event) => {
      if (event.target !== root) return;
      root.removeEventListener("animationend", onEnd);
      finish();
    };
    root.addEventListener("animationend", onEnd);
    window.setTimeout(finish, 450);
  };

  root.addEventListener("click", (event) => {
    if (event.target === root) dismiss();
  });

  closeBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    dismiss();
  });

  document.addEventListener("keydown", (event) => {
    if (!open || gone) return;
    if (event.key === "Escape") {
      event.preventDefault();
      dismiss();
    } else if (event.key === "Tab") {
      root.classList.add("hc-kbd");
      event.preventDefault();
      closeBtn.focus();
    }
  });

  const reveal = () => {
    if (gone || open) return;
    open = true;
    root.hidden = false;
    document.body.classList.add("hc-open");
    page().forEach((el) => {
      el.inert = true;
    });
    closeBtn.focus({ preventScroll: true });
  };

  const decoded = Promise.race([
    img.decode ? img.decode().catch(() => {}) : Promise.resolve(),
    new Promise((resolve) => window.setTimeout(resolve, 1500)),
  ]);
  const pause = new Promise((resolve) => {
    window.setTimeout(resolve, reduce ? 0 : 240);
  });
  Promise.all([decoded, pause]).then(reveal);
})();
