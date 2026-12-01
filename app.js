(() => {
  const entries = Array.isArray(window.TRAINING_DIARY) ? window.TRAINING_DIARY : [];
  const $ = (selector) => document.querySelector(selector);
  const search = $("#search");
  const weekFilter = $("#week-filter");
  const weekNav = $("#week-nav");
  const dayList = $("#day-list");
  const noResults = $("#no-results");
  const dialog = $("#entry-dialog");
  const dialogContent = $("#entry-content");
  let activeWeek = "all";

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }

  function statusLabel(status) {
    return status === "reference" ? "REFERENCE · VERIFY" :
      status === "confirmed" ? "CONFIRMED" : "DRAFT · VERIFY";
  }

  function render() {
    const query = (search.value || "").trim().toLowerCase();
    const selectedWeek = weekFilter.value || activeWeek;
    const filtered = entries.filter((entry) => {
      const text = [entry.title, entry.summary, ...(entry.topics || [])].join(" ").toLowerCase();
      const weekMatches = selectedWeek === "all" || String(entry.week) === String(selectedWeek);
      return weekMatches && text.includes(query);
    });

    weekNav.innerHTML = ["all", "1", "2", "3", "4"].map((week) => {
      const label = week === "all" ? "All weeks" : "Week " + week;
      const count = week === "all" ? entries.length : entries.filter((entry) => String(entry.week) === week).length;
      return '<button class="week-btn ' + (String(selectedWeek) === week ? "active" : "") +
        '" type="button" data-week="' + week + '">' + esc(label) + " · " + count + "</button>";
    }).join("");

    dayList.innerHTML = filtered.map((entry) => {
      const tags = (entry.topics || []).slice(0, 3).map((topic) => "<span>" + esc(topic) + "</span>").join("");
      return '<button class="day-card" type="button" data-day="' + entry.day + '">' +
        '<div class="card-top"><span class="day-num">DAY ' + String(entry.day).padStart(2, "0") +
        ' · WEEK ' + String(entry.week).padStart(2, "0") + '</span><span class="status ' + esc(entry.status) +
        '">' + esc(statusLabel(entry.status)) + "</span></div><h3>" + esc(entry.title) +
        "</h3><p>" + esc(entry.summary) + '</p><div class="tags">' + tags + "</div></button>";
    }).join("");

    noResults.hidden = filtered.length > 0;
    weekNav.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        weekFilter.value = button.dataset.week;
        activeWeek = button.dataset.week;
        render();
      });
    });
    dayList.querySelectorAll("[data-day]").forEach((button) => {
      button.addEventListener("click", () => openEntry(Number(button.dataset.day)));
    });
  }

  function openEntry(day) {
    const entry = entries.find((item) => item.day === day);
    if (!entry) return;
    const list = (items) => "<ul>" + (items || []).map((item) => "<li>" + esc(item) + "</li>").join("") + "</ul>";
    const source = entry.source
      ? '<p><a class="source-link" href="' + esc(entry.source) + '" target="_blank" rel="noreferrer">View corresponding reference material ↗</a></p>'
      : "";
    dialogContent.innerHTML =
      '<p class="eyebrow">DAY ' + String(entry.day).padStart(2, "0") + " · WEEK " + entry.week +
      '</p><h2>' + esc(entry.title) + "</h2><p>" + esc(entry.summary) +
      '</p><div class="draft-note"><strong>' + esc(statusLabel(entry.status)) +
      ".</strong> " + (entry.status === "reference"
        ? "This topic appears in the shared reference repository; confirm that it matches your own session."
        : "This is a proposed diary outline. Replace or verify it against your actual training notes before academic submission.") +
      '</div><h3>Topics covered</h3>' + list(entry.topics) +
      "<h3>Learning objectives</h3>" + list(entry.objectives) +
      "<h3>Activities / evidence to add</h3>" + list(entry.activities) +
      "<h3>Reflection</h3><p>" + esc(entry.reflection) + "</p>" + source;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "open");
  }

  search.addEventListener("input", render);
  weekFilter.addEventListener("change", () => { activeWeek = weekFilter.value; render(); });
  $("#dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  render();
})();