/* Interactive logic for Piyush Kumar's dark technical portfolio */
(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const formatINR = (num) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Math.round(num));

  const escapeHtml = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* ---------------- Lightweight Syntax Highlighter ---------------- */
  function highlightCode(code, lang) {
    const escaped = escapeHtml(code);
    if (lang === "json") {
      return escaped
        .replace(/(&quot;[^&]+&quot;)(\s*:)/g, '<span class="tok-key">$1</span>$2')
        .replace(/(:\s*)(&quot;[^&]*&quot;)/g, '$1<span class="tok-str">$2</span>')
        .replace(/(:\s*)(\d+(?:\.\d+)?)/g, '$1<span class="tok-num">$2</span>')
        .replace(/\b(true|false|null)\b/g, '<span class="tok-kw">$1</span>');
    }

    if (lang === "sql") {
      const tokenRe = /(--[^\n]*)|('[^']*')|\b(SELECT|FROM|WHERE|WITH|AS|GROUP BY|ORDER BY|DESC|OVER|PARTITION BY|AND|OR|ROUND|COALESCE|CONCAT|QUARTER|TRIM|COUNT|DISTINCT|SUM|DENSE_RANK|LIMIT)\b|\b(\d+(?:\.\d+)?)\b/gi;
      return escaped.replace(tokenRe, (m, com, str, kw, num) => {
        if (com) return `<span class="tok-com">${com}</span>`;
        if (str) return `<span class="tok-str">${str}</span>`;
        if (kw) {
          const isFn = /^(ROUND|COALESCE|CONCAT|QUARTER|TRIM|COUNT|SUM|DENSE_RANK)$/i.test(kw);
          return `<span class="${isFn ? "tok-fn" : "tok-kw"}">${kw}</span>`;
        }
        if (num) return `<span class="tok-num">${num}</span>`;
        return m;
      });
    }

    if (lang === "dax") {
      const tokenRe = /('[^']*')|\b(SUMX|DIVIDE|DISTINCTCOUNT|CALCULATE|ALLSELECTED)\b|\b(\d+(?:\.\d+)?)\b/g;
      return escaped.replace(tokenRe, (m, str, fn, num) => {
        if (str) return `<span class="tok-str">${str}</span>`;
        if (fn) return `<span class="tok-fn">${fn}</span>`;
        if (num) return `<span class="tok-num">${num}</span>`;
        return m;
      });
    }

    // Python / pandas
    const pyRe = /(#[^\n]*)|(&quot;[^&]*&quot;)|\b(import|as|lambda|def|return|from|for|in|True|False|None)\b|\b(read_csv|drop_duplicates|assign|to_datetime|strip|title|astype|replace|fillna|rstrip|round|to_csv)\b|\b(\d+(?:\.\d+)?)\b/g;
    return escaped.replace(pyRe, (m, com, str, kw, fn, num) => {
      if (com) return `<span class="tok-com">${com}</span>`;
      if (str) return `<span class="tok-str">${str}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      if (fn) return `<span class="tok-fn">${fn}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      return m;
    });
  }

  /* ---------------- Toast ---------------- */
  const toastEl = $("#toast");
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  async function copyText(text, label = "Copied to clipboard") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(label);
    }
  }

  /* ---------------- Header & Mobile Nav ---------------- */
  const header = $("#siteHeader");
  const menuToggle = $("#menuToggle");
  const mobileDrawer = $("#mobileDrawer");

  window.addEventListener(
    "scroll",
    () => header.classList.toggle("is-scrolled", window.scrollY > 12),
    { passive: true }
  );

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    $$("a", mobileDrawer).forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav highlight
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-links a");
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((a) => {
            a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  // Crisp scroll reveals (never fade above-the-fold items)
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02 }
    );
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60) {
        el.classList.add("is-visible");
      } else {
        revObs.observe(el);
      }
    });
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------------- Hero SQL / JSON Profile Console ---------------- */
  const profileSnippets = {
    sql: `-- candidate snapshot · KIIT '28
SELECT
  name,
  university,
  cgpa,
  recent_role,
  core_stack,
  status
FROM candidates
WHERE name = 'Piyush Kumar'
LIMIT 1;

-- name        : Piyush Kumar
-- university  : KIIT University (B.Tech CSE)
-- cgpa        : 8.4 / 10
-- recent_role : Data Analytics Intern @ 3Skill
-- core_stack  : Python · pandas · MySQL · Power BI
-- status      : open_to_internships`,
    json: JSON.stringify(
      {
        name: data.profile.name,
        degree: data.profile.degree,
        university: data.profile.universityShort,
        graduation: 2028,
        cgpa: 8.4,
        location: data.profile.location,
        internship: {
          role: "Data Analytics Intern",
          company: "3Skill Training",
          duration: "2 months",
          completed: "2026-09-05",
          cert_id: data.certificate.id,
        },
        stack: ["Python", "pandas", "NumPy", "MySQL", "Power BI", "Excel", "Java", "C"],
        status: "open_to_internships",
      },
      null,
      2
    ),
  };

  const profileCodeDisplay = $("#profileCodeDisplay");
  const copyProfileBtn = $("#copyProfileBtn");
  const profileTabs = $$("[data-profile-tab]");
  let activeProfileLang = "sql";

  function renderProfileConsole(lang) {
    activeProfileLang = lang;
    profileCodeDisplay.innerHTML = highlightCode(profileSnippets[lang], lang);
    profileTabs.forEach((t) => {
      const active = t.dataset.profileTab === lang;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
  }

  profileTabs.forEach((t) => {
    t.addEventListener("click", () => renderProfileConsole(t.dataset.profileTab));
  });

  if (copyProfileBtn) {
    copyProfileBtn.addEventListener("click", () => {
      copyText(profileSnippets[activeProfileLang], `Copied profile.${activeProfileLang}`);
    });
  }

  renderProfileConsole("sql");

  /* ---------------- Dynamic Tooltip ---------------- */
  const tooltip = $("#chartTooltip");

  function showTooltip(e, html) {
    tooltip.innerHTML = html;
    tooltip.classList.add("is-visible");
    positionTooltip(e);
  }

  function positionTooltip(e) {
    const pad = 12;
    const x = Math.min(window.innerWidth - pad, Math.max(pad, e.clientX));
    const y = Math.max(36, e.clientY - 12);
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }

  function hideTooltip() {
    tooltip.classList.remove("is-visible");
  }

  /* ---------------- Interactive Analytics Workbench ---------------- */
  const filterQuarter = $("#filterQuarter");
  const filterRegion = $("#filterRegion");
  const filterCategory = $("#filterCategory");
  const resetBtn = $("#resetFilters");
  const kpiGrid = $("#kpiGrid");
  const regionChartWrap = $("#regionChartWrap");
  const categoryBreakdown = $("#categoryBreakdown");
  const categoryCountLabel = $("#categoryCountLabel");
  const dynamicInsight = $("#dynamicInsight");
  const rawTableBody = $("#rawTableBody");
  const cleanTableBody = $("#cleanTableBody");
  const auditLog = $("#auditLog");

  const enrichedClean = data.workbench.cleanRows.map((r) => ({
    ...r,
    netRevenue: Math.round(r.units * r.unitPrice * (1 - r.discountPct / 100)),
  }));

  function getFilteredClean() {
    const q = filterQuarter.value;
    const reg = filterRegion.value;
    const cat = filterCategory.value;
    return enrichedClean.filter(
      (r) =>
        (q === "ALL" || r.quarter === q) &&
        (reg === "ALL" || r.region === reg) &&
        (cat === "ALL" || r.category === cat)
    );
  }

  function renderKPIs(rows) {
    const totalRev = rows.reduce((acc, r) => acc + r.netRevenue, 0);
    const totalUnits = rows.reduce((acc, r) => acc + r.units, 0);
    const orders = rows.length;
    const aov = orders ? totalRev / orders : 0;

    kpiGrid.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Net Revenue</div>
        <div class="kpi-value">${formatINR(totalRev)}</div>
        <div class="kpi-sub">after discounts</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Unique Orders</div>
        <div class="kpi-value">${orders}</div>
        <div class="kpi-sub">duplicates dropped</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Avg Order Value</div>
        <div class="kpi-value">${formatINR(aov)}</div>
        <div class="kpi-sub">per transaction</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Units Sold</div>
        <div class="kpi-value">${totalUnits}</div>
        <div class="kpi-sub">selected slice</div>
      </div>
    `;
  }

  function renderRegionChart(rows) {
    const regions = ["East", "West", "North", "South"];
    const totals = regions.map((region) => {
      const subset = rows.filter((r) => r.region === region);
      return {
        region,
        revenue: subset.reduce((a, r) => a + r.netRevenue, 0),
        orders: subset.length,
        units: subset.reduce((a, r) => a + r.units, 0),
      };
    });

    const maxVal = Math.max(...totals.map((t) => t.revenue), 10000);
    const niceMax = Math.ceil(maxVal / 25000) * 25000;
    const w = 500;
    const h = 235;
    const padL = 62;
    const padR = 18;
    const padT = 18;
    const padB = 34;
    const innerW = w - padL - padR;
    const innerH = h - padT - padB;
    const slotW = innerW / regions.length;
    const barW = Math.min(54, slotW * 0.56);

    const gridLines = [0, 0.25, 0.5, 0.75, 1]
      .map((t) => {
        const y = padT + innerH * (1 - t);
        const val = niceMax * t;
        const label = val === 0 ? "₹0" : `₹${Math.round(val / 1000)}k`;
        return `
          <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#1f2630" stroke-dasharray="${t === 0 ? "none" : "3 3"}" />
          <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#6c7684" font-family="JetBrains Mono, monospace" font-size="10">${label}</text>
        `;
      })
      .join("");

    const topRev = Math.max(...totals.map((t) => t.revenue));

    const bars = totals
      .map((item, idx) => {
        const barH = Math.max(2, (item.revenue / niceMax) * innerH);
        const x = padL + idx * slotW + (slotW - barW) / 2;
        const y = padT + innerH - barH;
        const isTop = item.revenue > 0 && item.revenue === topRev;
        const fill = item.revenue === 0 ? "#242b35" : isTop ? "#38d39f" : "#5ca9f6";
        const valText = item.revenue > 0 ? `₹${Math.round(item.revenue / 1000)}k` : "—";
        return `
          <g>
            <rect
              class="chart-bar"
              x="${x}"
              y="${item.revenue === 0 ? padT + innerH - 2 : y}"
              width="${barW}"
              height="${item.revenue === 0 ? 2 : barH}"
              rx="3"
              fill="${fill}"
              data-region="${item.region}"
              data-rev="${item.revenue}"
              data-orders="${item.orders}"
              data-units="${item.units}"
            />
            <text x="${x + barW / 2}" y="${(item.revenue === 0 ? padT + innerH : y) - 6}" text-anchor="middle" fill="${isTop ? "#38d39f" : "#9aa5b1"}" font-family="JetBrains Mono, monospace" font-size="10">${valText}</text>
            <text x="${x + barW / 2}" y="${h - 12}" text-anchor="middle" fill="#e8ecf1" font-family="JetBrains Mono, monospace" font-size="11">${item.region}</text>
          </g>
        `;
      })
      .join("");

    regionChartWrap.innerHTML = `
      <svg class="svg-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart showing net revenue by region">
        ${gridLines}
        ${bars}
      </svg>
    `;

    $$(".chart-bar", regionChartWrap).forEach((bar) => {
      bar.addEventListener("mouseenter", (e) => {
        const reg = bar.dataset.region;
        const rev = Number(bar.dataset.rev);
        const ord = Number(bar.dataset.orders);
        const uni = Number(bar.dataset.units);
        showTooltip(e, `${reg} · ${formatINR(rev)} · ${ord} order${ord === 1 ? "" : "s"} (${uni} units)`);
      });
      bar.addEventListener("mousemove", positionTooltip);
      bar.addEventListener("mouseleave", hideTooltip);
    });
  }

  function renderCategoryBreakdown(rows) {
    const categories = [
      { name: "Electronics", color: "#38d39f" },
      { name: "Office Tech", color: "#5ca9f6" },
      { name: "Accessories", color: "#e5a84b" },
    ];
    const total = rows.reduce((a, r) => a + r.netRevenue, 0);
    categoryCountLabel.textContent = `${rows.length}/${enrichedClean.length} orders`;

    categoryBreakdown.innerHTML = categories
      .map((c) => {
        const sum = rows
          .filter((r) => r.category === c.name)
          .reduce((a, r) => a + r.netRevenue, 0);
        const pct = total ? Math.round((sum / total) * 100) : 0;
        return `
          <div class="breakdown-item">
            <div class="breakdown-top">
              <span>${c.name}</span>
              <span>${formatINR(sum)} · ${pct}%</span>
            </div>
            <div class="breakdown-track">
              <div class="breakdown-fill" style="width:${pct}%; background:${c.color};"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderInsight(rows) {
    if (!rows.length) {
      dynamicInsight.innerHTML = `<span><strong>No matching orders</strong> in this filter slice. Reset filters to inspect all 16 clean records.</span>`;
      return;
    }

    const byRegion = {};
    const byCat = {};
    rows.forEach((r) => {
      byRegion[r.region] = (byRegion[r.region] || 0) + r.netRevenue;
      byCat[r.category] = (byCat[r.category] || 0) + r.netRevenue;
    });
    const topReg = Object.entries(byRegion).sort((a, b) => b[1] - a[1])[0];
    const topCat = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
    const total = rows.reduce((a, r) => a + r.netRevenue, 0);
    const share = Math.round((topCat[1] / total) * 100);

    dynamicInsight.innerHTML = `
      <span><strong>Slice takeaway:</strong> ${topReg[0]} leads at ${formatINR(topReg[1])}, while <strong>${topCat[0]}</strong> accounts for ${share}% of net revenue.</span>
      <span class="mono" style="font-size:0.72rem; color:#38d39f;">2 duplicates excluded</span>
    `;
  }

  function renderRawTable() {
    const seen = new Set();
    rawTableBody.innerHTML = data.workbench.rawRows
      .map((r) => {
        const isDup = seen.has(r.id);
        seen.add(r.id);
        const isClean = r.issue === "clean";
        const rowClass = isDup ? "is-duplicate" : isClean ? "" : "is-flagged";
        const priceBad = /[₹,]/.test(String(r.price));
        const discNull = r.discount === null || r.discount === "";
        const pillClass = isDup ? "issue-pill is-dup" : isClean ? "issue-pill is-ok" : "issue-pill";
        const hasTrimIssue = r.region !== r.region.trim();
        const regionDisplay = hasTrimIssue ? `"${r.region.replace(/ /g, "·")}"` : r.region;
        return `
          <tr class="${rowClass}">
            <td class="mono">${escapeHtml(r.id)}</td>
            <td class="${/^\d{4}-\d{2}-\d{2}$/.test(r.date) ? "mono" : "cell-bad"}">${escapeHtml(r.date)}</td>
            <td class="${!hasTrimIssue && /^[A-Z][a-z]+$/.test(r.region) ? "" : "cell-bad"}">${escapeHtml(regionDisplay)}</td>
            <td class="${/^[A-Z]/.test(r.category) ? "" : "cell-bad"}">${escapeHtml(r.category)}</td>
            <td>${r.units}</td>
            <td class="${priceBad ? "cell-bad" : "mono"}">${escapeHtml(r.price)}</td>
            <td class="${discNull ? "cell-null" : "mono"}">${discNull ? (r.discount === null ? "NULL" : '""') : escapeHtml(r.discount)}</td>
            <td><span class="${pillClass}">${escapeHtml(r.issue)}</span></td>
          </tr>
        `;
      })
      .join("");

    auditLog.innerHTML = data.workbench.auditLog
      .map(
        (item) => `
        <div class="audit-item">
          <div class="audit-item-top">
            <strong>${escapeHtml(item.step)}</strong>
            <span>${escapeHtml(item.badge)}</span>
          </div>
          <p>${escapeHtml(item.detail)}</p>
        </div>
      `
      )
      .join("");
  }

  function renderCleanTable(rows) {
    if (!rows.length) {
      cleanTableBody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding:1.5rem; color:#6c7684;">No clean rows match the selected filters.</td></tr>`;
      return;
    }
    cleanTableBody.innerHTML = rows
      .map(
        (r) => `
        <tr>
          <td class="mono">${escapeHtml(r.id)}</td>
          <td class="mono">${escapeHtml(r.date)}</td>
          <td class="mono">${escapeHtml(r.quarter)}</td>
          <td>${escapeHtml(r.region)}</td>
          <td>${escapeHtml(r.category)}</td>
          <td>${r.units}</td>
          <td class="mono">${formatINR(r.unitPrice)}</td>
          <td class="mono">${r.discountPct}%</td>
          <td class="mono"><strong style="color:#38d39f;">${formatINR(r.netRevenue)}</strong></td>
        </tr>
      `
      )
      .join("");
  }

  function updateWorkbench() {
    const filtered = getFilteredClean();
    renderKPIs(filtered);
    renderRegionChart(filtered);
    renderCategoryBreakdown(filtered);
    renderInsight(filtered);
    renderCleanTable(filtered);
  }

  [filterQuarter, filterRegion, filterCategory].forEach((sel) =>
    sel.addEventListener("change", updateWorkbench)
  );
  resetBtn.addEventListener("click", () => {
    filterQuarter.value = "ALL";
    filterRegion.value = "ALL";
    filterCategory.value = "ALL";
    updateWorkbench();
  });

  const wbTabs = $$("[data-wb-tab]");
  wbTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.wbTab;
      wbTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      $$(".workbench-panel").forEach((panel) => {
        panel.classList.toggle("is-active", panel.id === `panel-${target}`);
      });
      $("#filterStrip").style.opacity = target === "raw" ? "0.48" : "1";
    });
  });

  renderRawTable();
  updateWorkbench();

  /* ---------------- Code Notebook ---------------- */
  const codeTabsEl = $("#codeTabs");
  const codeLangLabel = $("#codeLangLabel");
  const codeNoteLabel = $("#codeNoteLabel");
  const codeDisplay = $("#codeDisplay");
  const copyCodeBtn = $("#copyCodeBtn");
  let activeCode = data.codeNotes[0];

  function renderCodeNote(note) {
    activeCode = note;
    codeLangLabel.textContent = note.lang;
    codeNoteLabel.textContent = note.note;
    codeDisplay.innerHTML = highlightCode(note.code, note.id);
    $$(".notebook-tab", codeTabsEl).forEach((t) => {
      const active = t.dataset.codeId === note.id;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
  }

  codeTabsEl.innerHTML = data.codeNotes
    .map(
      (n, i) => `
      <button type="button" role="tab" class="notebook-tab${i === 0 ? " is-active" : ""}" aria-selected="${i === 0}" data-code-id="${n.id}">
        ${escapeHtml(n.filename)}
      </button>
    `
    )
    .join("");

  $$(".notebook-tab", codeTabsEl).forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = data.codeNotes.find((n) => n.id === btn.dataset.codeId);
      if (found) renderCodeNote(found);
    });
  });

  copyCodeBtn.addEventListener("click", () =>
    copyText(activeCode.code, `Copied ${activeCode.filename}`)
  );

  renderCodeNote(data.codeNotes[0]);

  /* ---------------- Upcoming Projects & Skills ---------------- */
  const upcomingGrid = $("#upcomingGrid");
  upcomingGrid.innerHTML = data.upcomingProjects
    .map(
      (p) => `
      <article class="upcoming-card">
        <span class="tag ${p.status === "In Progress" ? "tag-pine" : "tag-blue"}">${escapeHtml(p.status)}</span>
        <h4>${escapeHtml(p.title)}</h4>
        <p>${escapeHtml(p.summary)}</p>
        <div class="tag-row">
          ${p.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");

  const skillsTable = $("#skillsTable");
  skillsTable.innerHTML = data.skills
    .map(
      (row) => `
      <div class="skill-row">
        <div class="skill-cat">${escapeHtml(row.category)}</div>
        <div class="skill-tools">
          ${row.tools.map((t) => `<span class="skill-chip">${escapeHtml(t)}</span>`).join("")}
        </div>
        <p class="skill-usage">${escapeHtml(row.usage)}</p>
      </div>
    `
    )
    .join("");

  /* ---------------- Copy Buttons ---------------- */
  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.copy;
      copyText(val, `Copied: ${val}`);
    });
  });

  /* ---------------- Modals ---------------- */
  let lastTrigger = null;

  function openModal(name, triggerEl) {
    const modal = $(`#modal-${name}`);
    if (!modal) return;
    lastTrigger = triggerEl || document.activeElement;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    const closeBtn = $("[data-close-modal]", modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeAllModals() {
    $$(".modal-backdrop.is-open").forEach((m) => m.classList.remove("is-open"));
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  $$("[data-open-modal]").forEach((el) => {
    const handler = () => openModal(el.dataset.openModal, el);
    el.addEventListener("click", handler);
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handler();
        }
      });
    }
  });

  $$(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
    const closeBtn = $("[data-close-modal]", backdrop);
    if (closeBtn) closeBtn.addEventListener("click", closeAllModals);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  /* ---------------- Contact Message Composer ---------------- */
  const composer = $("#messageComposer");
  const copyMessageBtn = $("#copyMessageBtn");

  function buildMessageText() {
    const name = ($("#senderName").value || "").trim();
    const org = ($("#senderOrg").value || "").trim();
    const msg = ($("#senderMsg").value || "").trim();
    const intro = name
      ? `Hi Piyush,\n\nMy name is ${name}${org ? ` (${org})` : ""}.`
      : "Hi Piyush,";
    const body =
      msg ||
      "I saw your Data Analytics portfolio and wanted to connect regarding an internship or opportunity.";
    return `${intro}\n\n${body}\n\nBest regards${name ? `,\n${name}` : ""}`;
  }

  composer.addEventListener("submit", (e) => {
    e.preventDefault();
    const org = ($("#senderOrg").value || "").trim();
    const subject = org
      ? `Internship / Opportunity — ${org}`
      : "Reaching out via your portfolio";
    const body = buildMessageText();
    window.location.href = `mailto:${data.profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    showToast("Opening your email app...");
  });

  copyMessageBtn.addEventListener("click", () => {
    copyText(buildMessageText(), "Message copied — paste anywhere");
  });

  /* ---------------- Footer Year ---------------- */
  const yearNow = $("#yearNow");
  if (yearNow) yearNow.textContent = String(new Date().getFullYear());
})();
