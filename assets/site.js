(() => {
  "use strict";

  // All links stay available if scripting is disabled.
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector("#navigation");
  const setMenu = open => {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.hidden = false;
  document.documentElement.classList.add("js");
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  document.addEventListener("click", event => {
    if (!event.target.closest(".site-header") || event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("focusin", event => {
    if (!event.target.closest(".site-header")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
    if (event.key !== "/" || event.altKey || event.ctrlKey || event.metaKey ||
        event.target.closest("input, textarea, select, [contenteditable]")) return;
    event.preventDefault();
    document.querySelector('a[href$="#search"]').click();
  });

  const input = document.getElementById("search");
  if (input) {
    document.querySelector(".search-controls").hidden = false;
    const status = document.querySelector(".search-status");
    const empty = document.querySelector(".empty");
    const entries = Array.from(document.querySelectorAll(".entry"), node => ({
      node,
      text: node.textContent.toLowerCase(),
      tags: Array.from(node.querySelectorAll(".tags li"), tag => tag.textContent.toLowerCase())
    }));
    const sync = () => {
      const url = new URL(location.href);
      input.value = url.searchParams.get("topic") || url.searchParams.get("q") || "";
      filter(url.searchParams.has("topic"));
      if (url.hash === "#search") input.focus({ preventScroll: true });
    };
    function filter(exactTopic = false) {
      const query = input.value.trim().toLowerCase();
      const terms = query.split(/\s+/);
      let count = 0;
      for (const entry of entries) {
        const match = !query || (exactTopic ? entry.tags.includes(query) :
          terms.every(term => entry.text.includes(term)));
        entry.node.hidden = !match;
        if (match) count++;
      }
      empty.hidden = count > 0;
      status.textContent = count === 1 ? "1 article found" : count + " articles found";
    }
    function search() {
      filter();
      const url = new URL(location.href);
      url.searchParams.delete("topic");
      if (input.value.trim()) url.searchParams.set("q", input.value.trim());
      else url.searchParams.delete("q");
      history.replaceState(null, "", url);
    }
    input.addEventListener("input", search);
    document.getElementById("clear-search").addEventListener("click", () => {
      input.value = "";
      search();
      input.focus();
    });
    window.addEventListener("popstate", sync);
    document.querySelector('a[href$="#search"]').addEventListener("click", event => {
      event.preventDefault();
      setMenu(false);
      input.focus();
      input.select();
    });
    sync();
  }

  const progress = document.querySelector(".progress");
  if (progress) {
    const article = document.querySelector(".article-text");
    const update = () => {
      const bottom = article.getBoundingClientRect().bottom + window.scrollY;
      const value = Math.min(1, Math.max(0, window.scrollY / Math.max(1, bottom - window.innerHeight)));
      progress.style.transform = "scaleX(" + value + ")";
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("load", update);
    update();
  }

  const copy = document.querySelector(".copy");
  if (copy && navigator.clipboard && window.isSecureContext) {
    copy.hidden = false;
    const label = copy.querySelector("span");
    let reset;
    copy.addEventListener("click", async () => {
      const url = location.href.split("#")[0];
      try {
        await navigator.clipboard.writeText(url);
        label.textContent = "Link copied";
      } catch {
        window.prompt("Copy this article link", url);
      }
      clearTimeout(reset);
      reset = setTimeout(() => { label.textContent = "Copy link"; }, 2200);
    });
  }
})();
