/**
 * ============================================================================
 * YEĞİTEK / İGYS — E-İçerik Senaryo Denetleme Robotu
 * Ana Uygulama Mantığı (app.js)
 * Tamamen İstemci Taraflı (Client-Side) — Sunucu & Derleme Gerektirmez
 * ============================================================================
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    API_KEY: "igys_gemini_api_key",
    MODEL: "igys_gemini_model"
  };

  // Uygulama Durumu (State)
  const state = {
    apiKey: "",
    model: "gemini-3.8-flash",
    apiConnected: false,
    apiChecking: false,

    kademeId: null,
    ders: null,
    uzmanId: null,

    file: null,
    fileType: null, // 'pdf' | 'docx'
    fileText: "",
    pdfBase64: null,
    useMultimodalPdf: false,
    fileMeta: null,

    isEvaluating: false,
    lastReport: null // { status: 'UYGUNDUR' | 'REVIZE', items: [], rawText: '', meta: {} }
  };

  // DOM Referansları
  const dom = {
    bgCanvas: document.getElementById("bg-canvas"),
    apiPanel: document.getElementById("api-panel"),
    modelSelect: document.getElementById("model-select"),
    apiKeyInput: document.getElementById("api-key-input"),
    toggleKeyBtn: document.getElementById("toggle-key-btn"),
    connectApiBtn: document.getElementById("connect-api-btn"),
    disconnectApiBtn: document.getElementById("disconnect-api-btn"),
    apiStatus: document.getElementById("api-status"),
    apiStatusText: document.getElementById("api-status-text"),

    step1Card: document.getElementById("step-1-card"),
    step2Card: document.getElementById("step-2-card"),
    step3Card: document.getElementById("step-3-card"),
    step4Card: document.getElementById("step-4-card"),

    kademeGrid: document.getElementById("kademe-grid"),
    dersGrid: document.getElementById("ders-grid"),
    dersSubtitle: document.getElementById("ders-subtitle"),
    uzmanGrid: document.getElementById("uzman-grid"),

    chipKademe: document.getElementById("chip-kademe"),
    chipDers: document.getElementById("chip-ders"),
    chipUzman: document.getElementById("chip-uzman"),
    chipDosya: document.getElementById("chip-dosya"),

    criteriaDrawer: document.getElementById("criteria-drawer"),
    criteriaToggleBtn: document.getElementById("criteria-toggle-btn"),
    criteriaToggleTitle: document.getElementById("criteria-toggle-title"),
    criteriaCountPill: document.getElementById("criteria-count-pill"),
    criteriaListBody: document.getElementById("criteria-list-body"),
    criteriaList: document.getElementById("criteria-list"),

    dropzone: document.getElementById("dropzone"),
    fileInput: document.getElementById("file-input"),
    parseLoader: document.getElementById("parse-loader"),
    parseLoaderFill: document.getElementById("parse-loader-fill"),
    parseLoaderText: document.getElementById("parse-loader-text"),
    fileCard: document.getElementById("file-card"),
    fileTypeBadge: document.getElementById("file-type-badge"),
    fileName: document.getElementById("file-name"),
    fileStats: document.getElementById("file-stats"),
    removeFileBtn: document.getElementById("remove-file-btn"),
    togglePreviewBtn: document.getElementById("toggle-preview-btn"),
    fileTextPreview: document.getElementById("file-text-preview"),

    evaluateWarning: document.getElementById("evaluate-warning"),
    evaluateWarningText: document.getElementById("evaluate-warning-text"),
    evaluateBtn: document.getElementById("evaluate-btn"),
    resetAllBtn: document.getElementById("reset-all-btn"),

    exportToolbar: document.getElementById("export-toolbar"),
    copyReportBtn: document.getElementById("copy-report-btn"),
    downloadWordBtn: document.getElementById("download-word-btn"),
    downloadTxtBtn: document.getElementById("download-txt-btn"),

    stateEmpty: document.getElementById("state-empty"),
    stateLoading: document.getElementById("state-loading"),
    stateOutput: document.getElementById("state-output"),

    readyApi: document.getElementById("ready-api"),
    readyKademe: document.getElementById("ready-kademe"),
    readyDers: document.getElementById("ready-ders"),
    readyUzman: document.getElementById("ready-uzman"),
    readyDosya: document.getElementById("ready-dosya"),

    loadingStepText: document.getElementById("loading-step-text"),
    loadingMetaTags: document.getElementById("loading-meta-tags"),

    reportMeta: document.getElementById("report-meta"),
    approvedView: document.getElementById("approved-view"),
    approvedSummaryText: document.getElementById("approved-summary-text"),
    revisionsView: document.getElementById("revisions-view"),
    revisionsCountNum: document.getElementById("revisions-count-num"),
    revisionsList: document.getElementById("revisions-list"),
    toggleRawBtn: document.getElementById("toggle-raw-btn"),
    rawOutputPre: document.getElementById("raw-output-pre"),

    toastContainer: document.getElementById("toast-container")
  };

  // ==========================================================================
  // SVG İkon Yardımcıları
  // ==========================================================================
  const ICONS = {
    ilkokul: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M6 10.6V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.4"/></svg>`,
    ortaokul: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="9" y1="7" x2="16" y2="7"/><line x1="9" y1="11" x2="14" y2="11"/></svg>`,
    lise: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a14.5 14.5 0 0 0 0 18 14.5 14.5 0 0 0 0-18"/><path d="M3 12h18"/></svg>`,
    "book-open": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    "clipboard-check": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M9 14l2 2 4-4"/></svg>`,
    "heart-handshake": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    "spell-check": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19l4-12 4 12"/><path d="M5.5 15h5"/><path d="M14 17l2 2 4-4"/></svg>`,
    cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
    palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
  };

  // ==========================================================================
  // 1. Etkileşimli 3D Uzay / Geometrik Ağ Canvas Motoru
  // ==========================================================================
  function init3DBackground() {
    const canvas = dom.bgCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    window.addEventListener("pointermove", (e) => {
      mouse.targetX = (e.clientX / Math.max(width, 1) - 0.5) * 2;
      mouse.targetY = (e.clientY / Math.max(height, 1) - 0.5) * 2;
    });

    // 3D Parçacık Ağı
    const PARTICLE_COUNT = width < 768 ? 55 : 95;
    const DEPTH = 900;
    const particles = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 1400,
        y: (Math.random() - 0.5) * 900,
        z: Math.random() * DEPTH - DEPTH / 2,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        vz: (Math.random() - 0.5) * 0.45,
        size: Math.random() * 2 + 1.1,
        hue: Math.random() > 0.3 ? 198 : (Math.random() > 0.5 ? 236 : 345)
      });
    }

    // 3D İkosahedron (Geometrik Tel Kafes) Köşe ve Kenarları
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    const icoEdges = [];
    for (let i = 0; i < rawVerts.length; i++) {
      for (let j = i + 1; j < rawVerts.length; j++) {
        const dx = rawVerts[i][0] - rawVerts[j][0];
        const dy = rawVerts[i][1] - rawVerts[j][1];
        const dz = rawVerts[i][2] - rawVerts[j][2];
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 2.1) icoEdges.push([i, j]);
      }
    }

    function rotate3D(x, y, z, rx, ry) {
      // Y ekseni etrafında dönme
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      // X ekseni etrafında dönme
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      return { x: x1, y: y2, z: z2 };
    }

    let angle = 0;
    const focal = 620;

    function renderFrame() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);

        mouse.x += (mouse.targetX - mouse.x) * 0.05;
        mouse.y += (mouse.targetY - mouse.y) * 0.05;

        const camRotY = mouse.x * 0.28 + angle * 0.12;
        const camRotX = -mouse.y * 0.22 + Math.sin(angle * 0.4) * 0.08;
        const cx = width * 0.5;
        const cy = height * 0.5;

        // 1) Sağ üst / arka plan derinliğinde dönen 3D Geometrik İkosahedron
        const icoScale = Math.min(width, height) * 0.14;
        const icoCenterX = width * 0.78 - mouse.x * 36;
        const icoCenterY = height * 0.28 - mouse.y * 28;
        const projectedIco = rawVerts.map(([vx, vy, vz]) => {
          const r = rotate3D(vx * icoScale, vy * icoScale, vz * icoScale, angle * 0.45 + mouse.y * 0.6, angle * 0.65 + mouse.x * 0.6);
          const scale = focal / (focal + r.z + 320);
          return {
            sx: icoCenterX + r.x * scale,
            sy: icoCenterY + r.y * scale,
            z: r.z
          };
        });

        ctx.save();
        ctx.lineWidth = 1;
        for (let e = 0; e < icoEdges.length; e++) {
          const a = projectedIco[icoEdges[e][0]];
          const b = projectedIco[icoEdges[e][1]];
          const depthAlpha = Math.max(0.05, Math.min(0.24, (240 - (a.z + b.z) * 0.5) / 1100));
          ctx.strokeStyle = `rgba(56, 189, 248, ${depthAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
        ctx.restore();

        // 2) 3D Parçacık Ağı Projeksiyonu
        const projected = [];
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!prefersReduced) {
            p.x += p.vx;
            p.y += p.vy;
            p.z += p.vz;

            if (p.x > 740) p.x = -740;
            if (p.x < -740) p.x = 740;
            if (p.y > 480) p.y = -480;
            if (p.y < -480) p.y = 480;
            if (p.z > DEPTH / 2) p.z = -DEPTH / 2;
            if (p.z < -DEPTH / 2) p.z = DEPTH / 2;
          }

          const r = rotate3D(p.x, p.y, p.z, camRotX, camRotY);
          const zOffset = r.z + DEPTH * 0.72;
          if (zOffset <= 40) continue;

          const scale = focal / zOffset;
          const sx = cx + r.x * scale;
          const sy = cy + r.y * scale;

          if (sx < -80 || sx > width + 80 || sy < -80 || sy > height + 80) continue;

          projected.push({
            sx,
            sy,
            z: r.z,
            scale,
            size: Math.max(0.7, p.size * scale),
            hue: p.hue
          });
        }

        // Bağlantı Çizgileri
        const maxLinkDist = width < 768 ? 115 : 148;
        ctx.lineWidth = 0.85;
        for (let i = 0; i < projected.length; i++) {
          const a = projected[i];
          for (let j = i + 1; j < projected.length; j++) {
            const b = projected[j];
            const dx = a.sx - b.sx;
            const dy = a.sy - b.sy;
            const distSq = dx * dx + dy * dy;
            if (distSq < maxLinkDist * maxLinkDist) {
              const dist = Math.sqrt(distSq);
              const alpha = (1 - dist / maxLinkDist) * 0.2 * Math.min(1, (a.scale + b.scale) * 0.55);
              ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
            }
          }
        }

        // Parçacık Noktaları
        for (let i = 0; i < projected.length; i++) {
          const pt = projected[i];
          const alpha = Math.max(0.15, Math.min(0.88, pt.scale * 0.78));
          ctx.fillStyle = `hsla(${pt.hue}, 92%, 72%, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }

        if (!prefersReduced) {
          angle += 0.0045;
        }
      }

      if (!prefersReduced) {
        requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();
  }

  // ==========================================================================
  // 2. 3D Kart Perspektif & Parlama (Tilt) Etkileşimi
  // ==========================================================================
  function init3DTiltCards() {
    if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;

    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".tilt-surface");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;

      card.style.setProperty("--mouse-x", `${px.toFixed(1)}%`);
      card.style.setProperty("--mouse-y", `${py.toFixed(1)}%`);

      const rotateY = ((x / rect.width) - 0.5) * 2.6;
      const rotateX = (0.5 - (y / rect.height)) * 2.2;
      card.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    document.querySelectorAll(".tilt-surface").forEach((card) => {
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  // ==========================================================================
  // 3. Toast & Yardımcı Bildirim Fonksiyonları
  // ==========================================================================
  function showToast(message, type = "info", duration = 4200) {
    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `<span class="toast__dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, duration);
  }

  function showEvaluateWarning(msg) {
    dom.evaluateWarningText.textContent = msg;
    dom.evaluateWarning.classList.remove("hidden");
  }

  function hideEvaluateWarning() {
    dom.evaluateWarning.classList.add("hidden");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatBytes(bytes) {
    if (!bytes) return "0 B";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    const chunkSize = 0x8000;
    const chunks = [];
    for (let i = 0; i < bytes.length; i += chunkSize) {
      chunks.push(String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize)));
    }
    return btoa(chunks.join(""));
  }

  // ==========================================================================
  // 4. Gemini API Bağlantı & Doğrulama (generateContent Ping)
  // ==========================================================================
  function setApiStatusUI(statusMode, labelText) {
    dom.apiStatus.classList.remove("api-status--disconnected", "api-status--checking", "api-status--connected");
    dom.apiStatus.classList.add(`api-status--${statusMode}`);
    dom.apiStatusText.textContent = labelText;

    if (statusMode === "connected") {
      dom.disconnectApiBtn.classList.remove("hidden");
    } else {
      dom.disconnectApiBtn.classList.add("hidden");
    }

    updateReadinessChecklist();
  }

  async function discoverAvailableModels(apiKey) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}&pageSize=100`;
      const res = await fetch(url);
      if (!res.ok) return [];
      const data = await res.json().catch(() => ({}));
      const rawModels = Array.isArray(data.models) ? data.models : [];

      const excludedPattern = /(embedding|tts|imagen|veo|aqa|bison|gecko|learnlm|robotics|computer-use|image-generation|live)/i;

      const models = rawModels
        .filter((m) => {
          const methods = Array.isArray(m.supportedGenerationMethods) ? m.supportedGenerationMethods : [];
          if (!methods.includes("generateContent")) return false;
          const id = String(m.name || "").replace(/^models\//, "");
          if (!id.startsWith("gemini-")) return false;
          if (excludedPattern.test(id)) return false;
          return true;
        })
        .map((m) => ({
          id: String(m.name || "").replace(/^models\//, ""),
          displayName: m.displayName || String(m.name || "").replace(/^models\//, "")
        }));

      // Sürüm numarasına göre yeniden eskiye sırala (örn. 4.x > 3.8 > 3.x > 2.5 > 2.0)
      const versionScore = (id) => {
        const match = id.match(/gemini-(\d+)(?:\.(\d+))?/i);
        const major = match ? parseInt(match[1], 10) : 0;
        const minor = match && match[2] ? parseInt(match[2], 10) : 0;
        const tierBonus = /pro/i.test(id) ? 0.04 : /flash(?!-lite)/i.test(id) ? 0.03 : /lite/i.test(id) ? 0.02 : 0.01;
        const stableBonus = /(exp|preview|001|002)/i.test(id) ? 0 : 0.005;
        return major * 100 + minor + tierBonus + stableBonus;
      };

      models.sort((a, b) => versionScore(b.id) - versionScore(a.id));

      // Tekrarlayan ID'leri temizle
      const unique = [];
      const seen = new Set();
      for (const item of models) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          unique.push(item);
        }
      }

      return unique;
    } catch (_) {
      return [];
    }
  }

  function populateModelDropdown(models, preferredModelId) {
    if (!Array.isArray(models) || models.length === 0) return;

    const currentSelection = preferredModelId || dom.modelSelect.value;
    dom.modelSelect.innerHTML = "";

    models.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = m.id;
      opt.title = m.displayName || m.id;
      dom.modelSelect.appendChild(opt);
    });

    if (currentSelection && models.some((m) => m.id === currentSelection)) {
      dom.modelSelect.value = currentSelection;
      state.model = currentSelection;
    } else {
      dom.modelSelect.value = models[0].id;
      state.model = models[0].id;
    }
  }

  async function verifyGeminiApiKey(rawKey, silent = false) {
    const key = (rawKey || "").trim();
    if (!key) {
      state.apiConnected = false;
      setApiStatusUI("disconnected", "Bağlı Değil");
      if (!silent) {
        showToast("Lütfen geçerli bir Gemini API anahtarı girin.", "error");
        dom.apiKeyInput.focus();
      }
      return false;
    }

    state.apiChecking = true;
    state.apiConnected = false;
    dom.connectApiBtn.classList.add("is-loading");
    dom.connectApiBtn.disabled = true;
    setApiStatusUI("checking", "Doğrulanıyor...");

    let model = dom.modelSelect.value || "gemini-3.8-flash";

    const runPing = async (targetModel) => {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent?key=${encodeURIComponent(key)}`;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: "Bağlantı testi. Sadece OK yaz." }] }],
          generationConfig: {
            maxOutputTokens: 128,
            temperature: 0
          }
        })
      });
      const data = await response.json().catch(() => ({}));
      return { ok: response.ok, status: response.status, data };
    };

    try {
      // Önce hesaptaki erişilebilir modelleri dinamik olarak keşfet
      const discoveredModels = await discoverAvailableModels(key);
      if (discoveredModels.length > 0) {
        populateModelDropdown(discoveredModels, model);
        model = dom.modelSelect.value;
      }

      let pingResult = await runPing(model);

      // Seçili model 404/erişim hatası verirse keşfedilen ilk uygun modelle otomatik dene
      if (!pingResult.ok && pingResult.status === 404 && discoveredModels.length > 0) {
        const fallback = discoveredModels.find((m) => m.id !== model);
        if (fallback) {
          model = fallback.id;
          dom.modelSelect.value = model;
          pingResult = await runPing(model);
        }
      }

      if (!pingResult.ok) {
        const apiErr = pingResult.data?.error?.message || `HTTP ${pingResult.status}`;
        throw new Error(apiErr);
      }

      const hasCandidate = Array.isArray(pingResult.data?.candidates) && pingResult.data.candidates.length > 0;
      if (!hasCandidate) {
        throw new Error("Gemini API geçerli bir yanıt adayı döndürmedi.");
      }

      // Doğrulama Başarılı
      state.apiKey = key;
      state.model = model;
      state.apiConnected = true;

      try {
        localStorage.setItem(STORAGE_KEYS.API_KEY, key);
        localStorage.setItem(STORAGE_KEYS.MODEL, model);
      } catch (_) {
        // Gizli sekme veya depolama kısıtı durumunda sessiz geç
      }

      setApiStatusUI("connected", "Bağlı (Aktif)");
      hideEvaluateWarning();
      if (!silent) {
        const countNote = discoveredModels.length > 0 ? ` · ${discoveredModels.length} aktif model listelendi.` : "";
        showToast(`Gemini API (${model}) bağlantısı doğrulandı ve aktif hale getirildi${countNote}`, "success");
      }
      return true;
    } catch (err) {
      state.apiConnected = false;
      setApiStatusUI("disconnected", "Bağlı Değil");

      let friendly = err.message || "API bağlantısı başarısız oldu.";
      if (/API_KEY_INVALID|API key not valid/i.test(friendly)) {
        friendly = "Girilen Gemini API anahtarı geçersiz. Lütfen anahtarınızı kontrol edin.";
      } else if (/Failed to fetch|NetworkError/i.test(friendly)) {
        friendly = "Google Gemini API sunucusuna ulaşılamadı. İnternet bağlantınızı kontrol edin.";
      }

      if (!silent) {
        showToast(`Bağlantı Hatası: ${friendly}`, "error", 5500);
      }
      return false;
    } finally {
      state.apiChecking = false;
      dom.connectApiBtn.classList.remove("is-loading");
      dom.connectApiBtn.disabled = false;
    }
  }

  function disconnectApiKey() {
    state.apiKey = "";
    state.apiConnected = false;
    dom.apiKeyInput.value = "";
    try {
      localStorage.removeItem(STORAGE_KEYS.API_KEY);
    } catch (_) {}
    setApiStatusUI("disconnected", "Bağlı Değil");
    showToast("API anahtarı temizlendi ve bağlantı kesildi.", "info");
  }

  function initApiControls() {
    // Kayıtlı model ve anahtarı kontrol et
    let savedKey = "";
    let savedModel = "";
    try {
      savedKey = localStorage.getItem(STORAGE_KEYS.API_KEY) || "";
      savedModel = localStorage.getItem(STORAGE_KEYS.MODEL) || "";
    } catch (_) {}

    if (savedModel && Array.from(dom.modelSelect.options).some((o) => o.value === savedModel)) {
      dom.modelSelect.value = savedModel;
      state.model = savedModel;
    }

    if (savedKey) {
      dom.apiKeyInput.value = savedKey;
      // Başlangıçta mevcut kayıtlı anahtarı gerçek ping ile doğrula
      verifyGeminiApiKey(savedKey, true);
    } else {
      setApiStatusUI("disconnected", "Bağlı Değil");
    }

    dom.connectApiBtn.addEventListener("click", () => {
      verifyGeminiApiKey(dom.apiKeyInput.value, false);
    });

    dom.apiKeyInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        verifyGeminiApiKey(dom.apiKeyInput.value, false);
      }
    });

    dom.apiKeyInput.addEventListener("input", () => {
      if (state.apiConnected && dom.apiKeyInput.value.trim() !== state.apiKey) {
        state.apiConnected = false;
        setApiStatusUI("disconnected", "Bağlı Değil");
      }
    });

    dom.modelSelect.addEventListener("change", () => {
      state.model = dom.modelSelect.value;
      try {
        localStorage.setItem(STORAGE_KEYS.MODEL, state.model);
      } catch (_) {}
      if (state.apiConnected && state.apiKey) {
        verifyGeminiApiKey(state.apiKey, false);
      }
    });

    dom.toggleKeyBtn.addEventListener("click", () => {
      const isPassword = dom.apiKeyInput.type === "password";
      dom.apiKeyInput.type = isPassword ? "text" : "password";
      dom.toggleKeyBtn.innerHTML = isPassword
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
    });

    dom.disconnectApiBtn.addEventListener("click", disconnectApiKey);
  }

  // ==========================================================================
  // 5. Adım Adım Akış: Kademe -> Ders -> Uzmanlık
  // ==========================================================================
  function renderKademeCards() {
    const mufredat = window.MEB_MUFREDAT || {};
    dom.kademeGrid.innerHTML = "";

    Object.values(mufredat).forEach((k) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "kademe-card";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.dataset.kademeId = k.id;
      btn.innerHTML = `
        <div class="kademe-card__top">
          <span class="kademe-card__icon" aria-hidden="true">${ICONS[k.id] || ICONS.ilkokul}</span>
          <span class="kademe-card__grade">${escapeHtml(k.altBaslik)}</span>
        </div>
        <div class="kademe-card__name">${escapeHtml(k.ad)}</div>
        <p class="kademe-card__desc">${escapeHtml(k.aciklama)}</p>
        <div class="kademe-card__count">${k.dersler.length} MEB Müfredat Dersi</div>
      `;

      btn.addEventListener("click", () => selectKademe(k.id));
      dom.kademeGrid.appendChild(btn);
    });
  }

  function selectKademe(kademeId) {
    const kademe = window.MEB_MUFREDAT[kademeId];
    if (!kademe) return;

    state.kademeId = kademeId;
    state.ders = null;

    dom.kademeGrid.querySelectorAll(".kademe-card").forEach((el) => {
      const active = el.dataset.kademeId === kademeId;
      el.classList.toggle("is-selected", active);
      el.setAttribute("aria-checked", active ? "true" : "false");
    });

    dom.chipKademe.textContent = kademe.ad;
    dom.chipKademe.classList.remove("hidden");

    dom.chipDers.classList.add("hidden");
    dom.step2Card.classList.remove("is-locked");
    dom.dersSubtitle.textContent = `${kademe.ad} (${kademe.altBaslik}) MEB öğretim programındaki dersi seçiniz.`;

    renderDersList(kademe.dersler);
    hideEvaluateWarning();
    updateStepperAndReadiness();
  }

  function renderDersList(dersler) {
    dom.dersGrid.innerHTML = "";
    dersler.forEach((dersAdi, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ders-pill";
      btn.style.animationDelay = `${index * 24}ms`;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.textContent = dersAdi;
      btn.addEventListener("click", () => selectDers(dersAdi, btn));
      dom.dersGrid.appendChild(btn);
    });
  }

  function selectDers(dersAdi, targetBtn) {
    state.ders = dersAdi;
    dom.dersGrid.querySelectorAll(".ders-pill").forEach((el) => {
      const active = el === targetBtn;
      el.classList.toggle("is-selected", active);
      el.setAttribute("aria-checked", active ? "true" : "false");
    });

    dom.chipDers.textContent = dersAdi;
    dom.chipDers.classList.remove("hidden");
    hideEvaluateWarning();
    updateStepperAndReadiness();
  }

  function renderUzmanCards() {
    const kriterlerMap = window.IGYS_KRITERLER || {};
    dom.uzmanGrid.innerHTML = "";

    Object.values(kriterlerMap).forEach((uzman) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = uzman.tamGenislik ? "uzman-card uzman-card--full" : "uzman-card";
      btn.style.setProperty("--role-color", uzman.renk || "#38bdf8");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.dataset.uzmanId = uzman.id;
      btn.innerHTML = `
        <span class="uzman-card__icon" aria-hidden="true">${ICONS[uzman.ikon] || ICONS["book-open"]}</span>
        <div class="uzman-card__body">
          <div class="uzman-card__title">${escapeHtml(uzman.ad)}</div>
          <p class="uzman-card__desc">${escapeHtml(uzman.ozet)}</p>
        </div>
      `;

      btn.addEventListener("click", () => selectUzman(uzman.id));
      dom.uzmanGrid.appendChild(btn);
    });
  }

  function selectUzman(uzmanId) {
    const uzman = window.IGYS_KRITERLER[uzmanId];
    if (!uzman) return;

    state.uzmanId = uzmanId;

    dom.uzmanGrid.querySelectorAll(".uzman-card").forEach((el) => {
      const active = el.dataset.uzmanId === uzmanId;
      el.classList.toggle("is-selected", active);
      el.setAttribute("aria-checked", active ? "true" : "false");
    });

    dom.chipUzman.textContent = uzman.ad;
    dom.chipUzman.classList.remove("hidden");

    // Aktif Kriterler Önizleme Çekmecesini Güncelle
    dom.criteriaDrawer.classList.remove("hidden");
    dom.criteriaToggleTitle.textContent = `${uzman.ad} — Aktif Denetim Kriterleri`;
    dom.criteriaCountPill.textContent = `${uzman.kriterler.length} Kriter`;
    dom.criteriaList.innerHTML = uzman.kriterler
      .map(
        (kr) => `
          <li>
            <div class="criteria-item__head">
              <span class="criteria-item__code">${escapeHtml(kr.kod)}</span>
              ${kr.bolum ? `<span class="criteria-item__section">${escapeHtml(kr.bolum)}</span>` : ""}
              <span class="criteria-item__title">${escapeHtml(kr.baslik)}</span>
            </div>
            <p class="criteria-item__desc">${escapeHtml(kr.aciklama)}</p>
          </li>
        `
      )
      .join("");

    hideEvaluateWarning();
    updateStepperAndReadiness();
  }

  function initCriteriaDrawer() {
    dom.criteriaToggleBtn.addEventListener("click", () => {
      const expanded = dom.criteriaToggleBtn.getAttribute("aria-expanded") === "true";
      dom.criteriaToggleBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
      dom.criteriaListBody.classList.toggle("hidden", expanded);
    });
  }

  // ==========================================================================
  // 6. Dosya Yükleme ve Yerel Metin Çıkarma (PDF.js & Mammoth.js)
  // ==========================================================================
  function initFileUploader() {
    const dz = dom.dropzone;

    dz.addEventListener("click", () => dom.fileInput.click());
    dz.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        dom.fileInput.click();
      }
    });

    ["dragenter", "dragover"].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dz.classList.add("is-dragover");
      });
    });

    ["dragleave", "drop"].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dz.classList.remove("is-dragover");
      });
    });

    dz.addEventListener("drop", (e) => {
      const files = e.dataTransfer?.files;
      if (files && files.length > 0) {
        handleSelectedFile(files[0]);
      }
    });

    dom.fileInput.addEventListener("change", () => {
      if (dom.fileInput.files && dom.fileInput.files.length > 0) {
        handleSelectedFile(dom.fileInput.files[0]);
      }
    });

    dom.removeFileBtn.addEventListener("click", clearUploadedFile);

    dom.togglePreviewBtn.addEventListener("click", () => {
      const hidden = dom.fileTextPreview.classList.toggle("hidden");
      dom.togglePreviewBtn.textContent = hidden
        ? "Çıkarılan Metin Önizlemesini Göster"
        : "Metin Önizlemesini Gizle";
    });
  }

  function clearUploadedFile() {
    state.file = null;
    state.fileType = null;
    state.fileText = "";
    state.pdfBase64 = null;
    state.useMultimodalPdf = false;
    state.fileMeta = null;
    dom.fileInput.value = "";

    dom.fileCard.classList.add("hidden");
    dom.parseLoader.classList.add("hidden");
    dom.dropzone.classList.remove("hidden");
    dom.fileTextPreview.classList.add("hidden");
    dom.fileTextPreview.textContent = "";
    dom.togglePreviewBtn.textContent = "Çıkarılan Metin Önizlemesini Göster";
    dom.chipDosya.classList.add("hidden");

    updateStepperAndReadiness();
  }

  async function handleSelectedFile(file) {
    const lowerName = (file.name || "").toLowerCase();
    const isPdf = lowerName.endsWith(".pdf") || file.type === "application/pdf";
    const isDocx =
      lowerName.endsWith(".docx") ||
      file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

    if (!isPdf && !isDocx) {
      showToast("Yalnızca .pdf ve .docx (Word) formatındaki senaryo dosyaları desteklenir.", "error", 5000);
      dom.fileInput.value = "";
      return;
    }

    hideEvaluateWarning();
    dom.dropzone.classList.add("hidden");
    dom.fileCard.classList.add("hidden");
    dom.parseLoader.classList.remove("hidden");
    dom.parseLoaderFill.style.width = "18%";
    dom.parseLoaderText.textContent = isPdf
      ? "PDF sayfaları tarayıcıda çözümleniyor..."
      : "Word (.docx) belgesi metne dönüştürülüyor...";

    try {
      const arrayBuffer = await file.arrayBuffer();
      let extractedText = "";
      let realWordCount = 0;
      let realCharCount = 0;
      let pageCount = null;
      let pdfBase64 = null;
      let useMultimodalPdf = false;

      if (isPdf) {
        // 14 MB'a kadar olan tüm PDF'leri (pdf.js ArrayBuffer'ı ayırmadan önce) Base64 olarak hazırla
        const MAX_INLINE_PDF_BYTES = 14 * 1024 * 1024;
        if (file.size <= MAX_INLINE_PDF_BYTES) {
          pdfBase64 = arrayBufferToBase64(arrayBuffer);
          useMultimodalPdf = true;
        }

        const result = await extractTextFromPDF(arrayBuffer.slice(0), (progress, pageNum, totalPages) => {
          dom.parseLoaderFill.style.width = `${Math.max(20, Math.round(progress * 95))}%`;
          dom.parseLoaderText.textContent = `PDF çözümleniyor: Sayfa ${pageNum} / ${totalPages}...`;
        });
        extractedText = result.text;
        realWordCount = result.realWordCount;
        realCharCount = result.realCharCount;
        pageCount = result.pageCount;
        dom.parseLoaderFill.style.width = "100%";

        if (!useMultimodalPdf && realCharCount === 0) {
          throw new Error(
            "PDF dosyası taranmış görsellerden oluşuyor ve 14 MB sınırını aştığı için doğrudan gönderilemiyor. Lütfen dosya boyutunu 14 MB altına indirip tekrar deneyin."
          );
        }
      } else {
        dom.parseLoaderFill.style.width = "60%";
        extractedText = await extractTextFromDocx(arrayBuffer);
        dom.parseLoaderFill.style.width = "100%";
        const cleanedDocx = extractedText.replace(/\u0000/g, "").trim();
        realCharCount = cleanedDocx.length;
        realWordCount = cleanedDocx.split(/\s+/).filter(Boolean).length;
        extractedText = cleanedDocx;

        if (!cleanedDocx) {
          throw new Error("Word (.docx) belgesinde okunabilir metin bulunamadı.");
        }
      }

      const cleanedText = extractedText.replace(/\u0000/g, "").trim();

      state.file = file;
      state.fileType = isPdf ? "pdf" : "docx";
      state.fileText = realCharCount > 0 ? cleanedText : "";
      state.pdfBase64 = pdfBase64;
      state.useMultimodalPdf = useMultimodalPdf;
      state.fileMeta = {
        name: file.name,
        size: file.size,
        pageCount,
        wordCount: realWordCount,
        charCount: realCharCount,
        isImagePdf: isPdf && realWordCount < 15
      };

      // Dosya Kartını Güncelle
      dom.parseLoader.classList.add("hidden");
      dom.fileCard.classList.remove("hidden");
      dom.fileTypeBadge.textContent = isPdf ? "PDF" : "DOCX";
      dom.fileTypeBadge.classList.toggle("is-docx", isDocx);
      dom.fileName.textContent = file.name;

      const statsParts = [];
      if (pageCount) statsParts.push(`${pageCount} sayfa`);
      if (isPdf && realWordCount < 15 && useMultimodalPdf) {
        statsParts.push("Görsel / Taranmış PDF");
        statsParts.push("Gemini Vision + OCR Aktif");
      } else {
        statsParts.push(`${realWordCount.toLocaleString("tr-TR")} kelime`);
        if (useMultimodalPdf) statsParts.push("Doğrudan PDF (Metin + Görsel)");
      }
      statsParts.push(formatBytes(file.size));
      dom.fileStats.textContent = statsParts.join(" · ");

      if (isPdf && realWordCount < 15 && useMultimodalPdf) {
        dom.fileTextPreview.textContent =
          `Bu PDF (${pageCount} sayfa) görsel tabanlı / taranmış sayfalardan oluştuğu için gömülü düz metin katmanı bulunmamaktadır.\n\n` +
          `Dosyanın tamamı doğrudan Google Gemini çok modlu PDF motoruna (Vision + OCR) gönderilecek; tüm sayfalardaki yazılar, sahne kurgusu, düğmeler, renkler ve görseller eksiksiz analiz edilecektir.`;
      } else {
        dom.fileTextPreview.textContent =
          cleanedText.length > 6000
            ? `${cleanedText.slice(0, 6000)}\n\n... [Önizleme kısaltıldı — Toplam ${realCharCount.toLocaleString("tr-TR")} karakter analiz edilecektir]`
            : cleanedText;
      }

      dom.chipDosya.textContent = isPdf
        ? (realWordCount < 15 ? `Görsel PDF · ${pageCount} Sayfa` : `PDF · ${pageCount} Sayfa`)
        : "Word (.docx)";
      dom.chipDosya.classList.remove("hidden");

      if (isPdf && realWordCount < 15 && useMultimodalPdf) {
        showToast(
          `"${file.name}" görsel/taranmış PDF olarak algılandı. Gemini çok modlu PDF motoruyla (Vision + OCR) doğrudan analiz edilecektir.`,
          "success",
          5500
        );
      } else {
        showToast(
          `"${file.name}" başarıyla yüklendi${useMultimodalPdf ? " (Metin + Görsel doğrudan PDF analizi aktif)" : ` (${realWordCount.toLocaleString("tr-TR")} kelime)`}.`,
          "success"
        );
      }
      updateStepperAndReadiness();
    } catch (err) {
      clearUploadedFile();
      showToast(`Dosya Okuma Hatası: ${err.message}`, "error", 6000);
    }
  }

  async function extractTextFromPDF(arrayBuffer, onProgress) {
    if (!window.pdfjsLib) {
      throw new Error("PDF.js kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edip sayfayı yenileyin.");
    }

    // file:// protokolünde CORS worker hatasını önlemek için worker yapılandırması
    if (window.location.protocol !== "file:" && !window.pdfjsWorker && window.pdfjsLib.GlobalWorkerOptions) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }

    const loadingTask = window.pdfjsLib.getDocument({
      data: new Uint8Array(arrayBuffer),
      useWorkerFetch: false,
      isEvalSupported: false
    });

    const pdf = await loadingTask.promise;
    const totalPages = pdf.numPages;
    const pageBlocks = [];
    let realCharCount = 0;
    let realWordCount = 0;

    for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
      if (onProgress) onProgress(pageNum / totalPages, pageNum, totalPages);

      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      const lines = [];
      let currentLine = "";
      let lastY = null;

      for (const item of textContent.items) {
        if (typeof item.str !== "string") continue;
        const y = Array.isArray(item.transform) ? Math.round(item.transform[5]) : null;

        if (lastY !== null && y !== null && Math.abs(y - lastY) > 6) {
          if (currentLine.trim()) lines.push(currentLine.trim());
          currentLine = item.str;
        } else {
          currentLine += (currentLine && item.str && !currentLine.endsWith(" ") && !item.str.startsWith(" ") ? " " : "") + item.str;
        }

        if (item.hasEOL) {
          if (currentLine.trim()) lines.push(currentLine.trim());
          currentLine = "";
          lastY = null;
        } else {
          lastY = y;
        }
      }

      if (currentLine.trim()) lines.push(currentLine.trim());

      const pageText = lines.join("\n").trim();
      if (pageText) {
        realCharCount += pageText.length;
        realWordCount += pageText.split(/\s+/).filter(Boolean).length;
        pageBlocks.push(`=== [SAYFA ${pageNum} / ${totalPages}] ===\n${pageText}`);
      }
    }

    return {
      pageCount: totalPages,
      realCharCount,
      realWordCount,
      text: pageBlocks.join("\n\n")
    };
  }

  async function extractTextFromDocx(arrayBuffer) {
    if (!window.mammoth) {
      throw new Error("Mammoth.js kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edip sayfayı yenileyin.");
    }
    const result = await window.mammoth.extractRawText({ arrayBuffer });
    return (result && result.value) ? result.value : "";
  }

  // ==========================================================================
  // 7. Adım Göstergesi ve Hazırlık Kontrol Listesi
  // ==========================================================================
  function updateReadinessChecklist() {
    setReadinessItem(
      dom.readyApi,
      state.apiConnected,
      state.apiConnected ? `Aktif (${state.model})` : "Bağlı Değil"
    );
    setReadinessItem(
      dom.readyKademe,
      Boolean(state.kademeId),
      state.kademeId ? window.MEB_MUFREDAT[state.kademeId].ad : "Seçilmedi"
    );
    setReadinessItem(
      dom.readyDers,
      Boolean(state.ders),
      state.ders || "Seçilmedi"
    );
    setReadinessItem(
      dom.readyUzman,
      Boolean(state.uzmanId),
      state.uzmanId ? window.IGYS_KRITERLER[state.uzmanId].ad : "Seçilmedi"
    );
    setReadinessItem(
      dom.readyDosya,
      Boolean(state.fileText || state.pdfBase64),
      state.fileMeta ? state.fileMeta.name : "Yüklenmedi"
    );
  }

  function setReadinessItem(el, ready, valueText) {
    if (!el) return;
    el.classList.toggle("is-ready", ready);
    const valNode = el.querySelector(".readiness-val");
    if (valNode) valNode.textContent = valueText;
  }

  function updateStepperAndReadiness() {
    const completed = [
      Boolean(state.kademeId),
      Boolean(state.ders),
      Boolean(state.uzmanId),
      Boolean(state.fileText || state.pdfBase64)
    ];

    const firstIncompleteIdx = completed.findIndex((c) => !c);
    document.querySelectorAll("[data-step-indicator]").forEach((el, idx) => {
      el.classList.toggle("is-done", completed[idx]);
      el.classList.toggle("is-active", idx === firstIncompleteIdx || (firstIncompleteIdx === -1 && idx === 3));
    });

    updateReadinessChecklist();
  }

  // ==========================================================================
  // 8. Yapay Zeka Değerlendirme Motoru (Gemini API)
  // ==========================================================================
  function buildPrompts() {
    const kademe = window.MEB_MUFREDAT[state.kademeId];
    const uzman = window.IGYS_KRITERLER[state.uzmanId];

    const kriterListesiText = uzman.kriterler
      .map((k, idx) => `${idx + 1}. [${k.kod}${k.bolum ? " · " + k.bolum : ""}] ${k.baslik}: ${k.aciklama}`)
      .join("\n");

    // Kesin Sistem Talimatı (Resmi YEĞİTEK İGYS Denetçisi + Tavizsiz Titiz Denetim Protokolü)
    const systemPrompt = [
      "Sen bir YEĞİTEK İGYS Denetleme Uzmanısın. Verilen senaryoyu sadece seçilen uzmanlık alanının kriterlerine göre tavizsiz bir titizlikle denetle. Hatalı veya eksik yerleri sahne/sayfa referansı vererek, hangi kritere aykırı olduğunu ve nasıl düzeltilmesi gerektiğini maddeler halinde 'Revize Notları' olarak listele. Eğer senaryoda hiçbir hata veya eksiklik yoksa yalnızca 'UYGUNDUR' kararını ver.",
      "",
      "DENETİM TİTİZLİĞİ VE EKSİKLİK KURALLARI (ÇOK ÖNEMLİ):",
      "1. Belgenin İLK sayfasından SON sayfasına kadar her sayfayı, her sahneyi, metni, tabloyu, görsel betimlemeyi ve etkileşim yönlendirmesini eksiksiz incele.",
      "2. İGYS senaryo denetiminde yalnızca açıkça yanlış yazılmış ifadeler değil, ilgili uzmanlık kriterlerinin zorunlu kıldığı hâlde senaryoda HİÇ BELİRTİLMEMİŞ veya BELİRSİZ bırakılmış hususlar da (ör. erişilebilirlik/alt metin/klavye odağı, oynatıcı kontrolleri, alt yazı, geri bildirim/3 deneme kuralı, kaynakça/yapay zekâ beyanı, görsel betimleme eksikliği vb.) doğrudan EKSİKLİK ve REVİZE GEREKÇESİ olarak raporlanmalıdır.",
      "3. 'Geliştirici veya tasarımcı sonradan halleder' varsayımıyla hiçbir eksikliği görmezden gelme; kolayca 'UYGUNDUR' deme.",
      "4. 'UYGUNDUR' kararı YALNIZCA senaryo seçilen uzmanlık alanındaki uygulanabilir tüm kriterleri eksiksiz ve açıkça karşılıyorsa verilebilir.",
      "5. Sadece seçilen uzmanlık alanının kriterlerine odaklan; tüm ifadeleri resmi, somut, yapıcı ve Türkçe yaz.",
      "",
      "ZORUNLU JSON ÇIKTI FORMATI (yalnızca geçerli JSON döndür, başka metin ekleme):",
      "{",
      '  "incelenen_belge_ozeti": "Belgeden okuduğun konu, toplam sayfa/sahne sayısı ve temel içeriğin 1-2 cümlelik kısa doğrulama özeti",',
      '  "durum": "REVIZE veya UYGUNDUR",',
      '  "revize_notlari": [',
      "    {",
      '      "kriter_basligi": "[Kriter Kodu] Kriter Başlığı",',
      '      "sahne_sayfa": "Sayfa X / Sahne Y (veya Genel / Tüm Senaryo)",',
      '      "hatali_ifade": "Senaryodaki hatalı ifadenin alıntısı veya eksik bırakılan hususun net açıklaması",',
      '      "onerilen_duzeltme": "İGYS kriterine tam uyumlu somut ve uygulanabilir düzeltme önerisi"',
      "    }",
      "  ]",
      "}",
      "- Eğer en az bir hata veya eksiklik varsa durum mutlaka \"REVIZE\" olmalı ve revize_notlari dizisi eksiksiz doldurulmalıdır.",
      "- Eğer senaryoda gerçekten HİÇBİR hata veya eksiklik yoksa durum \"UYGUNDUR\" ve revize_notlari boş dizi [] olmalıdır."
    ].join("\n");

    const userPromptParts = [
      "### DENETİM BAĞLAMI",
      `- Eğitim Kademesi: ${kademe.ad} (${kademe.altBaslik})`,
      `- Ders: ${state.ders}`,
      `- Uzmanlık Rolü: ${uzman.ad}`,
      `- Belge Adı: ${state.fileMeta.name}`,
      "",
      `### ${uzman.ad.toUpperCase()} İGYS DENETİM KRİTERLERİ`,
      kriterListesiText,
      ""
    ];

    if (state.useMultimodalPdf && state.pdfBase64) {
      userPromptParts.push(
        "### DENETLENECEK E-İÇERİK SENARYO BELGESİ (EKTEKİ PDF)",
        "Senaryo belgesi bu isteğe doğrudan PDF dosyası olarak eklenmiştir. Lütfen PDF'in TÜM sayfalarını (hem yazılı metinleri hem de ekran tasarımları, görseller, düğmeler, etkileşim şemaları, renk/kontrast ve yönlendirmeleri) sayfa sayfa titizlikle incele ve tespit ettiğin her hata veya eksikliği sayfa/sahne numarası ile raporla."
      );
    } else {
      userPromptParts.push("### DENETLENECEK E-İÇERİK SENARYO METNİ", state.fileText);
    }

    const userPrompt = userPromptParts.join("\n");

    return { systemPrompt, userPrompt, kademe, uzman };
  }

  function parseGeminiAuditResponse(rawText) {
    const trimmed = (rawText || "").trim();

    // 1. Doğrudan "UYGUNDUR" kontrolü
    const normalizedPure = trimmed
      .replace(/[*`"'.,!:\s]/g, "")
      .toLocaleUpperCase("tr-TR");
    if (normalizedPure === "UYGUNDUR") {
      return { status: "UYGUNDUR", items: [] };
    }

    // 2. JSON bloğu ayıklama
    let jsonCandidate = trimmed;
    const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fencedMatch && fencedMatch[1]) {
      jsonCandidate = fencedMatch[1].trim();
    } else {
      const firstBrace = trimmed.indexOf("{");
      const lastBrace = trimmed.lastIndexOf("}");
      if (firstBrace !== -1 && lastBrace > firstBrace) {
        jsonCandidate = trimmed.slice(firstBrace, lastBrace + 1);
      }
    }

    try {
      const parsed = JSON.parse(jsonCandidate);

      if (typeof parsed === "string" && parsed.trim().toLocaleUpperCase("tr-TR") === "UYGUNDUR") {
        return { status: "UYGUNDUR", items: [] };
      }

      if (parsed && typeof parsed === "object") {
        const statusStr = String(parsed.durum || parsed.status || "").trim().toLocaleUpperCase("tr-TR");
        const arr = Array.isArray(parsed)
          ? parsed
          : parsed.revize_notlari || parsed.revizeler || parsed.revisions || parsed.items || [];

        if (statusStr === "UYGUNDUR" && (!Array.isArray(arr) || arr.length === 0)) {
          return {
            status: "UYGUNDUR",
            items: [],
            docSummary: parsed.incelenen_belge_ozeti || ""
          };
        }

        if (Array.isArray(arr) && arr.length > 0) {
          const normalizedItems = arr.map((item, idx) => ({
            kriter: item.kriter_basligi || item.kriter || item.criteria || `Kriter #${idx + 1}`,
            referans: item.sahne_sayfa || item.referans || item.sayfa_sahne || item.konum || "Genel / Belirtilmedi",
            hatali: item.hatali_ifade || item.hata || item.sorun || item.aciklama || "",
            oneri: item.onerilen_duzeltme || item.duzeltme || item.oneri || item.cozum || ""
          }));
          return {
            status: "REVIZE",
            items: normalizedItems,
            docSummary: parsed.incelenen_belge_ozeti || ""
          };
        }

        if (statusStr === "UYGUNDUR" || (Array.isArray(arr) && arr.length === 0 && statusStr !== "REVIZE")) {
          return {
            status: "UYGUNDUR",
            items: [],
            docSummary: parsed.incelenen_belge_ozeti || ""
          };
        }
      }
    } catch (_) {
      // JSON parse başarısızsa akıllı metin ayrıştırıcıya düş
    }

    // 3. Yedek Metin / Markdown Ayrıştırıcı (Model serbest metin dönerse asla bozulmaz)
    const blocks = trimmed
      .split(/\n(?=\s*(?:\d+[\.\)]|[-*•])\s+)/)
      .map((b) => b.trim())
      .filter((b) => b.length > 8 && !/^#+\s*revize\s*notlar[ıi]/i.test(b));

    if (blocks.length > 0) {
      const fallbackItems = blocks.map((block, idx) => {
        const clean = block.replace(/^\s*(?:\d+[\.\)]|[-*•])\s+/, "").trim();
        const kriterMatch = clean.match(/(?:Kriter(?:\s*Başlığı)?)\s*:\s*([^\n]+)/i);
        const refMatch = clean.match(/(?:Sahne\s*\/?\s*Sayfa|Sayfa\s*\/?\s*Sahne|Konum|Referans)\s*:\s*([^\n]+)/i);
        const fixMatch = clean.match(/(?:Önerilen\s*Düzeltme|Düzeltme(?:\s*Önerisi)?|Çözüm)\s*:\s*([\s\S]+)/i);

        return {
          kriter: kriterMatch ? kriterMatch[1].replace(/\*\*/g, "").trim() : `Revize Maddesi #${idx + 1}`,
          referans: refMatch ? refMatch[1].replace(/\*\*/g, "").trim() : "Senaryo İçi",
          hatali: fixMatch ? clean.slice(0, fixMatch.index).replace(/\*\*/g, "").trim() : clean.replace(/\*\*/g, ""),
          oneri: fixMatch ? fixMatch[1].replace(/\*\*/g, "").trim() : "İlgili İGYS kriteri doğrultusunda revize edilmelidir."
        };
      });
      return { status: "REVIZE", items: fallbackItems };
    }

    return {
      status: "REVIZE",
      items: [
        {
          kriter: "Genel İGYS Değerlendirme Notu",
          referans: "Genel",
          hatali: trimmed,
          oneri: "Yukarıdaki değerlendirme doğrultusunda gerekli düzenlemeleri yapınız."
        }
      ]
    };
  }

  async function evaluateScenario() {
    hideEvaluateWarning();

    // 1. API Bağlantı Kontrolü (Kırmızı uyarı zorunlu)
    if (!state.apiConnected || !state.apiKey) {
      showEvaluateWarning(
        "Gemini API bağlı değil! Lütfen sağ üst kontrol panelinden geçerli bir Gemini API anahtarı girip 'Bağlan' butonuna tıklayın."
      );
      dom.apiPanel.classList.remove("is-attention");
      void dom.apiPanel.offsetWidth;
      dom.apiPanel.classList.add("is-attention");
      dom.apiKeyInput.focus();
      showToast("Önce Gemini API anahtarınızı bağlayıp doğrulamalısınız.", "error", 4500);
      return;
    }

    // 2. Adım Eksikliği Kontrolleri
    if (!state.kademeId) {
      showEvaluateWarning("Lütfen Adım 01'den bir Eğitim Kademesi (İlkokul, Ortaokul veya Lise) seçin.");
      dom.step1Card.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!state.ders) {
      showEvaluateWarning("Lütfen Adım 02'den ilgili MEB müfredat dersini seçin.");
      dom.step2Card.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!state.uzmanId) {
      showEvaluateWarning("Lütfen Adım 03'ten bir Denetleme Alanı (Uzmanlık Rolü) seçin.");
      dom.step3Card.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!state.fileText && !state.pdfBase64) {
      showEvaluateWarning("Lütfen Adım 04'ten .PDF veya .DOCX formatında bir senaryo dosyası yükleyin.");
      dom.step4Card.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const { systemPrompt, userPrompt, kademe, uzman } = buildPrompts();

    // Yükleme Görünümüne Geç
    state.isEvaluating = true;
    dom.evaluateBtn.classList.add("is-loading");
    dom.evaluateBtn.disabled = true;
    dom.exportToolbar.classList.add("hidden");
    dom.stateEmpty.classList.add("hidden");
    dom.stateOutput.classList.add("hidden");
    dom.stateLoading.classList.remove("hidden");

    dom.loadingMetaTags.innerHTML = `
      <span class="meta-pill">${escapeHtml(kademe.ad)}</span>
      <span class="meta-pill">${escapeHtml(state.ders)}</span>
      <span class="meta-pill">${escapeHtml(uzman.ad)}</span>
      <span class="meta-pill">${escapeHtml(state.model)}</span>
    `;

    const loadingMessages = [
      "Senaryo metni uzmanlık kriterleriyle karşılaştırılıyor...",
      `${uzman.ad} perspektifinden sahne ve sayfa taraması yapılıyor...`,
      `${kademe.ad} · ${state.ders} müfredat uyumu kontrol ediliyor...`,
      "Revize notları ve düzeltme önerileri yapılandırılıyor..."
    ];
    let msgIdx = 0;
    dom.loadingStepText.textContent = loadingMessages[0];
    const msgTimer = setInterval(() => {
      msgIdx = (msgIdx + 1) % loadingMessages.length;
      dom.loadingStepText.textContent = loadingMessages[msgIdx];
    }, 2600);

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(state.model)}:generateContent?key=${encodeURIComponent(state.apiKey)}`;

    try {
      const requestParts = [];
      if (state.useMultimodalPdf && state.pdfBase64) {
        requestParts.push({
          inlineData: {
            mimeType: "application/pdf",
            data: state.pdfBase64
          }
        });
      }
      requestParts.push({ text: userPrompt });

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }]
          },
          contents: [
            {
              role: "user",
              parts: requestParts
            }
          ],
          generationConfig: {
            temperature: 0.2,
            topP: 0.9,
            maxOutputTokens: 16384,
            responseMimeType: "application/json"
          }
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const errMsg = data?.error?.message || `HTTP ${response.status}`;
        throw new Error(errMsg);
      }

      const candidateParts = data?.candidates?.[0]?.content?.parts || [];
      const nonThoughtParts = candidateParts.filter((p) => !p.thought && typeof p.text === "string");
      const rawText = (nonThoughtParts.length > 0 ? nonThoughtParts : candidateParts)
        .map((p) => p.text || "")
        .join("\n")
        .trim();

      if (!rawText) {
        const blockReason = data?.promptFeedback?.blockReason || data?.candidates?.[0]?.finishReason;
        throw new Error(
          blockReason
            ? `Yapay zeka yanıt üretemedi (Sebep: ${blockReason}).`
            : "Gemini API boş yanıt döndürdü."
        );
      }

      const parsed = parseGeminiAuditResponse(rawText);
      const reportMeta = {
        kademe: kademe.ad,
        ders: state.ders,
        uzman: uzman.ad,
        dosya: state.fileMeta.name,
        model: state.model,
        tarih: new Date().toLocaleString("tr-TR")
      };

      state.lastReport = {
        status: parsed.status,
        items: parsed.items,
        docSummary: parsed.docSummary || "",
        rawText,
        meta: reportMeta
      };

      renderAuditResults(state.lastReport);
      showToast(
        parsed.status === "UYGUNDUR"
          ? "Denetim tamamlandı: Senaryo UYGUNDUR!"
          : `Denetim tamamlandı: ${parsed.items.length} revize maddesi tespit edildi.`,
        parsed.status === "UYGUNDUR" ? "success" : "info",
        5000
      );
    } catch (err) {
      dom.stateLoading.classList.add("hidden");
      dom.stateEmpty.classList.remove("hidden");
      showEvaluateWarning(`Değerlendirme sırasında bir hata oluştu: ${err.message}`);
      showToast(`API Hatası: ${err.message}`, "error", 6000);
    } finally {
      clearInterval(msgTimer);
      state.isEvaluating = false;
      dom.evaluateBtn.classList.remove("is-loading");
      dom.evaluateBtn.disabled = false;
    }
  }

  // ==========================================================================
  // 9. 3D Revizeler ve Sonuç Ekranı Render
  // ==========================================================================
  function renderAuditResults(report) {
    dom.stateEmpty.classList.add("hidden");
    dom.stateLoading.classList.add("hidden");
    dom.stateOutput.classList.remove("hidden");
    dom.exportToolbar.classList.remove("hidden");

    const { meta, status, items, docSummary, rawText } = report;

    dom.reportMeta.innerHTML = `
      <span class="meta-pill">${escapeHtml(meta.kademe)}</span>
      <span class="meta-pill">${escapeHtml(meta.ders)}</span>
      <span class="meta-pill">${escapeHtml(meta.uzman)}</span>
      <span class="meta-pill">${escapeHtml(meta.dosya)}</span>
      <span class="meta-pill">${escapeHtml(meta.tarih)}</span>
      ${docSummary ? `<div class="doc-summary-pill"><strong>Belge Doğrulama Özeti:</strong> ${escapeHtml(docSummary)}</div>` : ""}
    `;

    dom.rawOutputPre.textContent = rawText;
    dom.rawOutputPre.classList.add("hidden");
    dom.toggleRawBtn.textContent = "Ham Yapay Zeka Yanıtını Göster";

    if (status === "UYGUNDUR") {
      dom.approvedView.classList.remove("hidden");
      dom.revisionsView.classList.add("hidden");
      dom.approvedSummaryText.textContent = `"${meta.dosya}" senaryosu, ${meta.kademe} · ${meta.ders} dersi kapsamında ${meta.uzman} İGYS denetim kriterlerine göre incelenmiş ve hiçbir hata veya eksiklik bulunmamıştır.`;
    } else {
      dom.approvedView.classList.add("hidden");
      dom.revisionsView.classList.remove("hidden");
      dom.revisionsCountNum.textContent = String(items.length);

      dom.revisionsList.innerHTML = items
        .map(
          (item, index) => `
            <article class="revision-card" style="animation-delay: ${index * 55}ms">
              <div class="revision-card__head">
                <div class="revision-card__kriter">
                  <span class="rev-index">#${String(index + 1).padStart(2, "0")}</span>
                  <h4 class="rev-kriter-title">${escapeHtml(item.kriter)}</h4>
                </div>
                <span class="rev-ref-badge">${escapeHtml(item.referans)}</span>
              </div>

              <div class="revision-field revision-field--issue">
                <span class="revision-field__label">Hatalı İfade / Sahne Durumu</span>
                <p class="revision-field__text">${escapeHtml(item.hatali)}</p>
              </div>

              <div class="revision-field revision-field--fix">
                <span class="revision-field__label">Önerilen Düzeltme</span>
                <p class="revision-field__text">${escapeHtml(item.oneri)}</p>
              </div>
            </article>
          `
        )
        .join("");
    }

    // Mobil/tablet ekranlarda sonuç paneline yumuşak kaydır
    if (window.innerWidth <= 1180) {
      document.getElementById("results-panel").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // ==========================================================================
  // 10. Dışa Aktarma (Kopyala, Word .doc, Metin .txt)
  // ==========================================================================
  function formatPlainTextReport(report) {
    const { meta, status, items } = report;
    const lines = [
      "======================================================================",
      "YEĞİTEK / İGYS E-İÇERİK SENARYO DENETİM RAPORU",
      "======================================================================",
      `Tarih           : ${meta.tarih}`,
      `Eğitim Kademesi : ${meta.kademe}`,
      `Ders            : ${meta.ders}`,
      `Uzmanlık Rolü   : ${meta.uzman}`,
      `Senaryo Dosyası : ${meta.dosya}`,
      `Yapay Zeka      : ${meta.model}`,
      `Sonuç           : ${status === "UYGUNDUR" ? "UYGUNDUR" : `REVİZE GEREKLİ (${items.length} Madde)`}`,
      "======================================================================",
      ""
    ];

    if (status === "UYGUNDUR") {
      lines.push("DEĞERLENDİRME SONUCU: UYGUNDUR");
      lines.push(
        "Senaryo seçilen uzmanlık alanına ait tüm İGYS kriterlerine göre denetlenmiş olup herhangi bir hata veya eksiklik tespit edilmemiştir."
      );
    } else {
      lines.push("REVİZE NOTLARI");
      lines.push("----------------------------------------------------------------------");
      items.forEach((item, idx) => {
        lines.push(`${idx + 1}. KRİTER BAŞLIĞI : ${item.kriter}`);
        lines.push(`   SAHNE / SAYFA  : ${item.referans}`);
        lines.push(`   HATALI İFADE   : ${item.hatali}`);
        lines.push(`   ÖNERİLEN ÇÖZÜM : ${item.oneri}`);
        lines.push("----------------------------------------------------------------------");
      });
    }

    return lines.join("\n");
  }

  function buildWordHtmlDocument(report) {
    const { meta, status, items } = report;

    const bodyHtml =
      status === "UYGUNDUR"
        ? `
          <div style="border: 2px solid #059669; background: #ecfdf5; padding: 20px; border-radius: 8px; text-align: center; margin-top: 16px;">
            <h2 style="color: #047857; margin: 0 0 8px 0; font-size: 22pt;">UYGUNDUR</h2>
            <p style="color: #065f46; margin: 0; font-size: 11pt;">
              Senaryo seçilen uzmanlık alanının İGYS kriterlerine göre denetlenmiş olup herhangi bir hata veya eksiklik tespit edilmemiştir.
            </p>
          </div>
        `
        : `
          <h3 style="color: #0f172a; border-bottom: 2px solid #0284c7; padding-bottom: 6px; margin-top: 22px;">
            Revize Notları (Toplam ${items.length} Madde)
          </h3>
          <table width="100%" cellspacing="0" cellpadding="8" style="border-collapse: collapse; font-size: 10.5pt; margin-top: 10px;">
            <thead>
              <tr style="background: #0f172a; color: #ffffff;">
                <th style="border: 1px solid #cbd5e1; width: 6%; text-align: center;">No</th>
                <th style="border: 1px solid #cbd5e1; width: 22%; text-align: left;">Kriter Başlığı</th>
                <th style="border: 1px solid #cbd5e1; width: 15%; text-align: left;">Sahne / Sayfa</th>
                <th style="border: 1px solid #cbd5e1; width: 28%; text-align: left;">Hatalı İfade / Durum</th>
                <th style="border: 1px solid #cbd5e1; width: 29%; text-align: left;">Önerilen Düzeltme</th>
              </tr>
            </thead>
            <tbody>
              ${items
                .map(
                  (item, idx) => `
                  <tr style="background: ${idx % 2 === 0 ? "#ffffff" : "#f8fafc"};">
                    <td style="border: 1px solid #cbd5e1; text-align: center; font-weight: bold;">${idx + 1}</td>
                    <td style="border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">${escapeHtml(item.kriter)}</td>
                    <td style="border: 1px solid #cbd5e1; color: #b45309;">${escapeHtml(item.referans)}</td>
                    <td style="border: 1px solid #cbd5e1; color: #991b1b;">${escapeHtml(item.hatali).replace(/\n/g, "<br/>")}</td>
                    <td style="border: 1px solid #cbd5e1; color: #065f46;">${escapeHtml(item.oneri).replace(/\n/g, "<br/>")}</td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        `;

    return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40" lang="tr">
<head>
  <meta charset="utf-8" />
  <title>YEĞİTEK İGYS Denetim Raporu</title>
</head>
<body style="font-family: Calibri, Arial, sans-serif; color: #1e293b; line-height: 1.5;">
  <h1 style="color: #0369a1; font-size: 16pt; margin-bottom: 4px;">YEĞİTEK / İGYS E-İçerik Senaryo Denetim Raporu</h1>
  <p style="color: #64748b; font-size: 9.5pt; margin-top: 0;">Oluşturulma Tarihi: ${escapeHtml(meta.tarih)}</p>

  <table width="100%" cellspacing="0" cellpadding="6" style="border-collapse: collapse; margin-top: 12px; font-size: 10.5pt;">
    <tr>
      <td style="border: 1px solid #cbd5e1; background: #f1f5f9; font-weight: bold; width: 24%;">Eğitim Kademesi</td>
      <td style="border: 1px solid #cbd5e1; width: 26%;">${escapeHtml(meta.kademe)}</td>
      <td style="border: 1px solid #cbd5e1; background: #f1f5f9; font-weight: bold; width: 24%;">MEB Dersi</td>
      <td style="border: 1px solid #cbd5e1; width: 26%;">${escapeHtml(meta.ders)}</td>
    </tr>
    <tr>
      <td style="border: 1px solid #cbd5e1; background: #f1f5f9; font-weight: bold;">Uzmanlık Rolü</td>
      <td style="border: 1px solid #cbd5e1;">${escapeHtml(meta.uzman)}</td>
      <td style="border: 1px solid #cbd5e1; background: #f1f5f9; font-weight: bold;">Senaryo Dosyası</td>
      <td style="border: 1px solid #cbd5e1;">${escapeHtml(meta.dosya)}</td>
    </tr>
    <tr>
      <td style="border: 1px solid #cbd5e1; background: #f1f5f9; font-weight: bold;">Değerlendirme Sonucu</td>
      <td style="border: 1px solid #cbd5e1; font-weight: bold; color: ${status === "UYGUNDUR" ? "#047857" : "#be123c"};">
        ${status === "UYGUNDUR" ? "UYGUNDUR" : `REVİZE GEREKLİ (${items.length} Madde)`}
      </td>
      <td style="border: 1px solid #cbd5e1; background: #f1f5f9; font-weight: bold;">Kullanılan Model</td>
      <td style="border: 1px solid #cbd5e1;">${escapeHtml(meta.model)}</td>
    </tr>
  </table>

  ${bodyHtml}
</body>
</html>`;
  }

  function makeSafeFileName(base, ext) {
    const clean = (base || "igys_denetim_raporu")
      .replace(/\.[^/.]+$/, "")
      .replace(/[^a-zA-Z0-9ğüşıöçĞÜŞİÖÇ_-]+/g, "_")
      .slice(0, 50);
    const stamp = new Date().toISOString().slice(0, 10);
    return `IGYS_Revize_Raporu_${clean}_${stamp}.${ext}`;
  }

  function triggerDownload(content, mimeType, fileName) {
    const blob = new Blob(["\ufeff", content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function copyReportToClipboard() {
    if (!state.lastReport) return;
    const text = formatPlainTextReport(state.lastReport);

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("Fallback");
      }
      showToast("Revize raporu panoya kopyalandı.", "success");
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Revize raporu panoya kopyalandı.", "success");
    }
  }

  function initExportAndActions() {
    dom.evaluateBtn.addEventListener("click", evaluateScenario);

    dom.resetAllBtn.addEventListener("click", () => {
      state.kademeId = null;
      state.ders = null;
      state.uzmanId = null;
      state.lastReport = null;

      dom.kademeGrid.querySelectorAll(".kademe-card").forEach((el) => {
        el.classList.remove("is-selected");
        el.setAttribute("aria-checked", "false");
      });
      dom.uzmanGrid.querySelectorAll(".uzman-card").forEach((el) => {
        el.classList.remove("is-selected");
        el.setAttribute("aria-checked", "false");
      });

      dom.dersGrid.innerHTML = `
        <div class="placeholder-hint">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" />
          </svg>
          <span>Ders listesini görmek için Adım 01'den bir kademe seçiniz.</span>
        </div>
      `;
      dom.dersSubtitle.textContent =
        "Önce yukarıdan eğitim kademesini seçin; MEB müfredat dersleri otomatik yüklenecektir.";
      dom.step2Card.classList.add("is-locked");

      dom.chipKademe.classList.add("hidden");
      dom.chipDers.classList.add("hidden");
      dom.chipUzman.classList.add("hidden");
      dom.criteriaDrawer.classList.add("hidden");
      dom.criteriaListBody.classList.add("hidden");
      dom.criteriaToggleBtn.setAttribute("aria-expanded", "false");

      clearUploadedFile();
      hideEvaluateWarning();

      dom.exportToolbar.classList.add("hidden");
      dom.stateOutput.classList.add("hidden");
      dom.stateLoading.classList.add("hidden");
      dom.stateEmpty.classList.remove("hidden");

      updateStepperAndReadiness();
      showToast("Tüm seçimler ve sonuç ekranı sıfırlandı.", "info");
    });

    dom.copyReportBtn.addEventListener("click", copyReportToClipboard);

    dom.downloadWordBtn.addEventListener("click", () => {
      if (!state.lastReport) return;
      const htmlDoc = buildWordHtmlDocument(state.lastReport);
      triggerDownload(
        htmlDoc,
        "application/msword;charset=utf-8",
        makeSafeFileName(state.lastReport.meta.dosya, "doc")
      );
      showToast("Word raporu (.doc) indirildi.", "success");
    });

    dom.downloadTxtBtn.addEventListener("click", () => {
      if (!state.lastReport) return;
      const plain = formatPlainTextReport(state.lastReport);
      triggerDownload(
        plain,
        "text/plain;charset=utf-8",
        makeSafeFileName(state.lastReport.meta.dosya, "txt")
      );
      showToast("Metin raporu (.txt) indirildi.", "success");
    });

    dom.toggleRawBtn.addEventListener("click", () => {
      const hidden = dom.rawOutputPre.classList.toggle("hidden");
      dom.toggleRawBtn.textContent = hidden
        ? "Ham Yapay Zeka Yanıtını Göster"
        : "Ham Yapay Zeka Yanıtını Gizle";
    });
  }

  // ==========================================================================
  // Başlatma (Bootstrap)
  // ==========================================================================
  function init() {
    init3DBackground();
    init3DTiltCards();
    renderKademeCards();
    renderUzmanCards();
    initCriteriaDrawer();
    initFileUploader();
    initApiControls();
    initExportAndActions();
    updateStepperAndReadiness();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
