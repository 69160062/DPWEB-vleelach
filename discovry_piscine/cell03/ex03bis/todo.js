$(function () {
  const $list = $("#ft_list");
  const COOKIE_NAME = "ft_todo_list";

  function readCookie() {
    const parts = document.cookie ? document.cookie.split("; ") : [];
    for (const p of parts) {
      const idx = p.indexOf("=");
      if (idx === -1) continue;
      if (p.slice(0, idx) === COOKIE_NAME) {
        try {
          const arr = JSON.parse(decodeURIComponent(p.slice(idx + 1)));
          return Array.isArray(arr) ? arr : [];
        } catch {
          return [];
        }
      }
    }
    return [];
  }

  function writeCookie(items) {
    const val = encodeURIComponent(JSON.stringify(items));
    document.cookie = `${COOKIE_NAME}=${val}; max-age=${60 * 60 * 24 * 30}; path=/; SameSite=Lax`;
  }

  function syncFromDom() {
    const items = $list.children("div").map(function () { return $(this).text(); }).get();
    writeCookie(items);
  }

  function createItem(text) {
    const $el = $("<div>").text(text);
    $el.on("click", function () {
      if (confirm(`Remove "${text}"?`)) {
        $(this).remove();
        syncFromDom();
      }
    });
    return $el;
  }

  function addTop(text, save = true) {
    const clean = String(text).trim();
    if (!clean) return;
    $list.prepend(createItem(clean));
    if (save) syncFromDom();
  }

  $("#new-btn").on("click", function () {
    const input = prompt("New TO DO:");
    if (input !== null && input.trim() !== "") {
      addTop(input, true);
    }
  });

  const saved = readCookie();
  for (let i = saved.length - 1; i >= 0; i--) {
    addTop(saved[i], false);
  }
});
