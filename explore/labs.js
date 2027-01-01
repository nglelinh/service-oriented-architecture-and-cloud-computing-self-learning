(function () {
  "use strict";
  const STORAGE_KEY = "soa-explore-lang";
  const GROUPS = [
  {
    "title": {
      "vi": "Hệ phân tán & Khả năng chịu lỗi",
      "en": "Distributed & Resilience"
    },
    "items": [
      {
        "vi": "Đồng thuận Raft",
        "en": "Raft Consensus",
        "url": "https://cs-visual-lab.vercel.app/modules/7-1-raft"
      },
      {
        "vi": "Băm nhất quán",
        "en": "Consistent Hashing",
        "url": "https://cs-visual-lab.vercel.app/modules/7-4-consistent-hashing"
      },
      {
        "vi": "Đồng hồ vector",
        "en": "Vector Clocks",
        "url": "https://cs-visual-lab.vercel.app/modules/7-6-vector-clocks"
      },
      {
        "vi": "Rate Limiter",
        "en": "Rate Limiter",
        "url": "https://cs-visual-lab.vercel.app/modules/14-1-rate-limiter"
      },
      {
        "vi": "Circuit Breaker",
        "en": "Circuit Breaker",
        "url": "https://cs-visual-lab.vercel.app/modules/14-2-circuit-breaker"
      }
    ]
  },
  {
    "title": {
      "vi": "Mạng, Container & Lưu trữ",
      "en": "Networking, Containers & Storage"
    },
    "items": [
      {
        "vi": "Mô hình OSI",
        "en": "OSI Model",
        "url": "https://cs-visual-lab.vercel.app/modules/8-1-osi"
      },
      {
        "vi": "Giao thức TCP",
        "en": "TCP Protocol",
        "url": "https://cs-visual-lab.vercel.app/modules/8-3-tcp"
      },
      {
        "vi": "Container",
        "en": "Containers",
        "url": "https://cs-visual-lab.vercel.app/modules/3-11-containers"
      },
      {
        "vi": "Storage Engine",
        "en": "Storage Engine",
        "url": "https://cs-visual-lab.vercel.app/modules/6-1-storage"
      },
      {
        "vi": "B+ Tree",
        "en": "B+ Tree",
        "url": "https://cs-visual-lab.vercel.app/modules/6-2-bplus-tree"
      },
      {
        "vi": "LSM Tree",
        "en": "LSM Tree",
        "url": "https://cs-visual-lab.vercel.app/modules/6-3-lsm"
      },
      {
        "vi": "Inverted Index",
        "en": "Inverted Index",
        "url": "https://cs-visual-lab.vercel.app/modules/5-8-inverted-index"
      }
    ]
  }
];
  const btn = document.getElementById("btn-labs");
  const dialog = document.getElementById("labs-dialog");
  const closeBtn = document.getElementById("labs-close");
  const search = document.getElementById("labs-search");
  const tree = document.getElementById("labs-tree");
  const titleEl = document.getElementById("labs-title");
  const subEl = document.getElementById("labs-sub");
  const btnLang = document.getElementById("btn-lang");
  if (!btn || !dialog || !tree) return;

  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "vi") return saved;
    } catch (_) {}
    if (btnLang && btnLang.textContent.trim() === "VI") return "en";
    return "vi";
  }

  function render() {
    const lang = getLang();
    const q = (search && search.value || "").trim().toLowerCase();
    if (titleEl) titleEl.textContent = lang === "en" ? "Interactive Labs & Visualizers" : "Phòng thí nghiệm & Mô phỏng tương tác";
    if (subEl) subEl.textContent = lang === "en" ? "12 distributed systems, networking, storage, and resilience labs from CS Visual Lab." : "12 m\u00f4 ph\u1ecfng h\u1ec7 ph\u00e2n t\u00e1n, m\u1ea1ng, l\u01b0u tr\u1eef v\u00e0 \u0111\u1ed9 tin c\u1eady t\u1eeb CS Visual Lab.";
    if (closeBtn) {
      closeBtn.textContent = lang === "en" ? "✕ Close" : "✕ Đóng";
      closeBtn.setAttribute("aria-label", lang === "en" ? "Close" : "Đóng");
    }
    if (search) search.placeholder = lang === "en" ? "Filter simulations..." : "Tìm nhanh mô phỏng...";

    let html = "";
    let count = 0;
    for (const g of GROUPS) {
      const filtered = g.items.filter((it) => {
        if (!q) return true;
        return it.vi.toLowerCase().includes(q) || it.en.toLowerCase().includes(q) || it.url.toLowerCase().includes(q);
      });
      if (!filtered.length) continue;
      count += filtered.length;
      html += '<div class="ov-group"><h3 class="ov-group-title">' + g.title[lang] + '</h3><div class="csvis-grid">';
      for (const it of filtered) {
        html += '<a class="csvis-card" href="' + it.url + '" target="_blank" rel="noopener noreferrer">' +
          '<span>' + it[lang] + '</span><span class="csvis-card-arrow" aria-hidden="true">↗</span></a>';
      }
      html += "</div></div>";
    }
    tree.innerHTML = count ? html : '<p class="csvis-empty">' + (lang === "en" ? "No matching labs." : "Không tìm thấy mô phỏng phù hợp.") + "</p>";
  }

  btn.addEventListener("click", () => {
    render();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "open");
    if (search) search.focus();
  });
  if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  if (search) search.addEventListener("input", render);
  if (btnLang) btnLang.addEventListener("click", () => setTimeout(render, 0));
})();
