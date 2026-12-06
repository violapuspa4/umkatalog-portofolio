(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Theme Toggle (Dark Obsidian <-> Crisp Paper Light)
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");

  const syncThemeLabel = () => {
    if (!themeLabel) return;
    const isLight = root.getAttribute("data-theme") === "light";
    themeLabel.textContent = isLight ? "DARK" : "LIGHT";
  };

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      syncThemeLabel();
    });
    syncThemeLabel();
  }

  // Lenis Smooth Scroll (trackpad-friendly lerp, graceful fallback if offline)
  let lenisInstance = null;
  if (!prefersReducedMotion && typeof window.Lenis === "function") {
    const lenis = new window.Lenis({
      lerp: 0.12,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
    });
    lenisInstance = lenis;

    const raf = (time) => {
      lenis.raf(time);
      window.requestAnimationFrame(raf);
    };
    window.requestAnimationFrame(raf);

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (href && href.length > 1) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -52 });
          }
        }
      });
    });
  } else {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (href && href.length > 1) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
          }
        }
      });
    });
  }

  // Hero Orbital Canvas (Concentric drafting dial + orbiting Hantar screen cards + mouse parallax)
  const canvas = document.getElementById("orbital-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let angle = 0;
    let mouseX = 0;
    let mouseY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const nodes = [
      { radius: 0.34, speed: 0.0016, phase: 0.35, color: "#22C55E", label: "01", src: "assets/hantar-home.png", depth: 1.0 },
      { radius: 0.43, speed: -0.0013, phase: 1.45, color: "#F59E0B", label: "05", src: "assets/hantar-checkout.png", depth: 0.88 },
      { radius: 0.38, speed: 0.0011, phase: 2.65, color: "#38BDF8", label: "10", src: "assets/hantar-tracking.png", depth: 0.94 },
      { radius: 0.48, speed: -0.001, phase: 3.85, color: "#22C55E", label: "13", src: "assets/hantar-rekap.png", depth: 1.05 },
      { radius: 0.45, speed: 0.0014, phase: 5.05, color: "#F59E0B", label: "06", src: "assets/hantar-voucher.png", depth: 0.86 },
      { radius: 0.32, speed: -0.0018, phase: 5.85, color: "#38BDF8", label: "03", src: "assets/hantar-resto.png", depth: 0.92 },
    ];

    nodes.forEach((n) => {
      const img = new Image();
      img.src = n.src;
      n.img = img;
    });

    if (!prefersReducedMotion) {
      window.addEventListener(
        "mousemove",
        (e) => {
          mouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          mouseY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        },
        { passive: true }
      );
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const isLight = root.getAttribute("data-theme") === "light";
      const ringColor = isLight ? "rgba(15, 18, 16, 0.11)" : "rgba(255, 255, 255, 0.09)";
      const tickColor = isLight ? "rgba(15, 18, 16, 0.18)" : "rgba(255, 255, 255, 0.15)";
      const tileBg = isLight ? "#FFFFFF" : "#14171C";
      const tileBorder = isLight ? "rgba(15, 18, 16, 0.22)" : "rgba(255, 255, 255, 0.24)";

      smoothX += (mouseX - smoothX) * 0.06;
      smoothY += (mouseY - smoothY) * 0.06;

      ctx.clearRect(0, 0, width, height);
      const cx = width / 2 + smoothX * 14;
      const cy = height / 2 + smoothY * 10;
      const base = Math.min(width, height);
      const cardScale = width < 720 ? 0.68 : 1;

      // Concentric dashed dial rings + colored orbital arcs
      nodes.forEach((n, idx) => {
        const r = base * n.radius;
        ctx.save();
        ctx.beginPath();
        ctx.setLineDash(idx % 2 === 0 ? [4, 8] : [2, 6]);
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = ringColor;
        ctx.lineWidth = 1;
        ctx.stroke();

        const theta = n.phase + angle * (n.speed * 180);
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(cx, cy, r, theta - 0.65, theta);
        ctx.strokeStyle = n.color;
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = 1.75;
        ctx.stroke();
        ctx.restore();

        // Orbiting visual Hantar screen tile with depth parallax
        const px = cx + Math.cos(theta) * r + smoothX * 18 * n.depth;
        const py = cy + Math.sin(theta) * r + smoothY * 14 * n.depth;
        const cardW = Math.round(68 * n.depth * cardScale);
        const cardH = Math.round(92 * n.depth * cardScale);

        ctx.save();
        ctx.shadowColor = n.color;
        ctx.shadowBlur = isLight ? 12 : 20;
        ctx.fillStyle = tileBg;
        ctx.fillRect(px - cardW / 2, py - cardH / 2, cardW, cardH);
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.rect(px - cardW / 2, py - cardH / 2, cardW, cardH);
        ctx.clip();

        if (n.img && n.img.complete && n.img.naturalWidth > 0) {
          const drawH = (cardW / n.img.naturalWidth) * n.img.naturalHeight;
          ctx.drawImage(n.img, px - cardW / 2, py - cardH / 2, cardW, drawH);
        } else {
          ctx.fillStyle = tileBg;
          ctx.fillRect(px - cardW / 2, py - cardH / 2, cardW, cardH);
        }
        ctx.restore();

        // Sharp drafting frame + corner accent tag
        ctx.save();
        ctx.strokeStyle = tileBorder;
        ctx.lineWidth = 1;
        ctx.strokeRect(px - cardW / 2, py - cardH / 2, cardW, cardH);

        ctx.fillStyle = n.color;
        ctx.fillRect(px - cardW / 2, py - cardH / 2, 18, 15);
        ctx.fillStyle = "#0B0C0E";
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(n.label, px - cardW / 2 + 9, py - cardH / 2 + 8);
        ctx.restore();
      });

      // Outer compass ticks
      const outerR = base * 0.49;
      ctx.save();
      ctx.strokeStyle = tickColor;
      ctx.lineWidth = 1;
      for (let i = 0; i < 48; i += 1) {
        const a = (i / 48) * Math.PI * 2;
        const len = i % 4 === 0 ? 12 : 5;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * (outerR + 8), cy + Math.sin(a) * (outerR + 8));
        ctx.lineTo(cx + Math.cos(a) * (outerR + 8 + len), cy + Math.sin(a) * (outerR + 8 + len));
        ctx.stroke();
      }
      ctx.restore();

      if (!prefersReducedMotion) {
        angle += 0.016;
        window.requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  // Right-Edge Calibrated Ruler Rail + Active Section Jump
  const rulerPct = document.getElementById("ruler-pct");
  const rulerTrack = document.getElementById("ruler-track");
  const rulerIndicator = document.getElementById("ruler-indicator");
  const jumpLinks = Array.from(document.querySelectorAll("[data-jump]"));

  if (rulerPct && rulerTrack && rulerIndicator) {
    let ticking = false;

    const updateRuler = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));
      const pct = Math.round(ratio * 100);
      rulerPct.textContent = `${String(pct).padStart(3, "0")}%`;

      const trackHeight = Math.max(1, rulerTrack.clientHeight - 4);
      rulerIndicator.style.transform = `translate3d(0, ${(ratio * trackHeight).toFixed(1)}px, 0)`;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateRuler);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateRuler);
    updateRuler();
  }

  if (jumpLinks.length > 0 && "IntersectionObserver" in window) {
    const targets = jumpLinks
      .map((a) => document.getElementById(a.dataset.jump || ""))
      .filter(Boolean);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            jumpLinks.forEach((a) => {
              a.classList.toggle("is-active", a.dataset.jump === id);
            });
          }
        });
      },
      { rootMargin: "-15% 0px -75% 0px", threshold: 0 }
    );

    targets.forEach((el) => sectionObserver.observe(el));
  }

  // Animated Horizontal Draw Rules (scaleX)
  const rules = Array.from(document.querySelectorAll("[data-draw-rule]"));
  if (rules.length > 0) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      rules.forEach((r) => r.classList.add("is-drawn"));
    } else {
      const ruleObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-drawn");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      rules.forEach((r) => ruleObserver.observe(r));
    }
  }

  // Lightbox Inspector (Figma-style Free Zoom 50%-500% + Drag-to-Pan)
  const triggers = Array.from(document.querySelectorAll("[data-lightbox]"));
  const lightbox = document.getElementById("lightbox");
  const lightboxStage = document.getElementById("lightbox-stage");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const btnZoomIn = document.getElementById("lightbox-zoom-in");
  const btnZoomOut = document.getElementById("lightbox-zoom-out");
  const btnZoomReset = document.getElementById("lightbox-reset");
  const zoomPctEl = document.getElementById("lightbox-zoom-pct");
  const linkRaw = document.getElementById("lightbox-raw");
  const btnPrev = document.getElementById("lightbox-prev");
  const btnNext = document.getElementById("lightbox-next");
  const btnClose = document.getElementById("lightbox-close");

  let openLightboxByIndex = null;

  if (lightbox && lightboxStage && lightboxImg && lightboxCaption && triggers.length > 0) {
    let activeIndex = 0;
    let lastFocused = null;
    let zoom = 1;
    let panX = 0;
    let panY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;

    let baseW = 0;
    let baseH = 0;
    let maxZoom = 5;
    let isTallDoc = false;

    const computeBaseSize = () => {
      const natW = lightboxImg.naturalWidth || 1000;
      const natH = lightboxImg.naturalHeight || 700;
      const maxW = Math.max(240, lightboxStage.clientWidth * 0.94);
      const maxH = Math.max(240, lightboxStage.clientHeight * 0.94);
      const activeTrigger = triggers[activeIndex];
      isTallDoc = (activeTrigger && activeTrigger.dataset.lightboxMode === "tall") || natH > natW * 2;
      lightboxStage.classList.toggle("is-tall", isTallDoc);

      if (isTallDoc) {
        // Fit ultra-tall posters (like Sitemap & IA) to viewport width so text is readable immediately
        const fitW = Math.min(maxW / natW, 1);
        baseW = natW * fitW;
        baseH = natH * fitW;
        maxZoom = Math.max(6, Math.ceil((natW * 2) / Math.max(1, baseW)));
      } else {
        const fit = Math.min(maxW / natW, maxH / natH, 1);
        baseW = natW * fit;
        baseH = natH * fit;
        maxZoom = Math.max(5, Math.ceil((natW * 1.5) / Math.max(1, baseW)));
      }
    };

    const applyTransform = () => {
      if (baseW > 0 && baseH > 0) {
        lightboxImg.style.width = `${Math.round(baseW * zoom)}px`;
        lightboxImg.style.height = `${Math.round(baseH * zoom)}px`;
      }
      lightboxImg.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0)`;
      if (zoomPctEl) zoomPctEl.textContent = `${Math.round(zoom * 100)}%`;
    };

    const resetView = () => {
      zoom = 1;
      panX = 0;
      panY = 0;
      computeBaseSize();
      applyTransform();
    };

    const zoomBy = (factor) => {
      zoom = Math.min(maxZoom, Math.max(0.4, zoom * factor));
      if (!isTallDoc && zoom <= 1.01) {
        panX = 0;
        panY = 0;
      }
      applyTransform();
    };

    const renderLightbox = (index) => {
      activeIndex = (index + triggers.length) % triggers.length;
      const el = triggers[activeIndex];
      const img = el.querySelector("img");
      const src = el.dataset.lightbox || "";
      lightboxImg.onload = () => {
        resetView();
      };
      lightboxImg.src = src;
      lightboxImg.alt = img ? img.alt : "Pratinjau";
      lightboxCaption.textContent = el.dataset.caption || "";
      if (linkRaw) linkRaw.href = src;
      if (lightboxImg.complete && lightboxImg.naturalWidth > 0) {
        resetView();
      }
    };

    const openLightbox = (index) => {
      lastFocused = document.activeElement;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (lenisInstance) lenisInstance.stop();
      renderLightbox(index);
      if (btnClose) btnClose.focus();
    };

    openLightboxByIndex = openLightbox;

    const closeLightbox = () => {
      resetView();
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lenisInstance) lenisInstance.start();
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    };

    triggers.forEach((el, idx) => el.addEventListener("click", () => openLightbox(idx)));
    if (btnZoomIn) btnZoomIn.addEventListener("click", () => zoomBy(1.3));
    if (btnZoomOut) btnZoomOut.addEventListener("click", () => zoomBy(1 / 1.3));
    if (btnZoomReset) btnZoomReset.addEventListener("click", resetView);
    if (btnPrev) btnPrev.addEventListener("click", () => renderLightbox(activeIndex - 1));
    if (btnNext) btnNext.addEventListener("click", () => renderLightbox(activeIndex + 1));
    if (btnClose) btnClose.addEventListener("click", closeLightbox);

    // Smooth wheel / trackpad pinch zoom inside Lightbox
    lightboxStage.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.14 : 1 / 1.14;
        zoomBy(factor);
      },
      { passive: false }
    );

    // Double-click toggles 100% <-> 220%
    lightboxStage.addEventListener("dblclick", () => {
      if (zoom > 1.2) {
        resetView();
      } else {
        zoom = 2.2;
        applyTransform();
      }
    });

    // Click-and-drag pan (mouse + touch via Pointer Events)
    lightboxStage.addEventListener("pointerdown", (e) => {
      isDragging = true;
      dragStartX = e.clientX - panX;
      dragStartY = e.clientY - panY;
      lightboxStage.classList.add("is-dragging");
      lightboxStage.setPointerCapture(e.pointerId);
    });

    lightboxStage.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      panX = e.clientX - dragStartX;
      panY = e.clientY - dragStartY;
      applyTransform();
    });

    const endDrag = () => {
      isDragging = false;
      lightboxStage.classList.remove("is-dragging");
    };

    lightboxStage.addEventListener("pointerup", endDrag);
    lightboxStage.addEventListener("pointercancel", endDrag);

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderLightbox(activeIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeIndex + 1);
    });
  }

  // Sticky Phone Scrollytelling
  const scrolly = document.querySelector("[data-scrolly]");
  if (scrolly) {
    const steps = Array.from(scrolly.querySelectorAll("[data-scrolly-step]"));
    const frames = Array.from(scrolly.querySelectorAll("[data-scrolly-frame]"));
    const labelEl = scrolly.querySelector("[data-scrolly-label]");
    const zoomBtn = document.getElementById("scrolly-zoom-btn");
    const labels = [
      "<strong>01. BERANDA</strong>",
      "<strong>05. KONFIRMASI PESANAN</strong>",
      "<strong>10. LIVE TRACKING</strong>",
      "<strong>13. REKAP PENGELUARAN</strong>",
    ];
    const lightboxMap = [12, 13, 15, 16];
    let activeStep = 0;

    const setStep = (idx) => {
      activeStep = idx;
      steps.forEach((s, i) => {
        const on = i === idx;
        s.classList.toggle("is-active", on);
        s.setAttribute("aria-pressed", String(on));
      });
      frames.forEach((f, i) => f.classList.toggle("is-active", i === idx));
      if (labelEl && labels[idx]) labelEl.innerHTML = labels[idx];
    };

    steps.forEach((s, i) => s.addEventListener("click", () => setStep(i)));
    if (zoomBtn && openLightboxByIndex) {
      zoomBtn.addEventListener("click", () => openLightboxByIndex(lightboxMap[activeStep] || 0));
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = Number(entry.target.dataset.scrollyStep);
              if (!Number.isNaN(idx)) setStep(idx);
            }
          });
        },
        { rootMargin: "-38% 0px -38% 0px", threshold: 0.1 }
      );
      steps.forEach((s) => obs.observe(s));
    }
  }

  // Copy Email
  const copyBtn = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-status");
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "";
      try {
        await navigator.clipboard.writeText(email);
        copyStatus.textContent = "EMAIL DISALIN KE CLIPBOARD.";
      } catch {
        copyStatus.textContent = `SALIN MANUAL: ${email}`;
      }
      window.setTimeout(() => {
        copyStatus.textContent = "";
      }, 3500);
    });
  }

  // Interactive Clickable Prototype Player (Hantar — 11 screens)
  const protoRoot = document.querySelector("[data-prototype]");
  if (protoRoot) {
    const protoImg = document.getElementById("proto-img");
    const protoHotspots = document.getElementById("proto-hotspots");
    const protoCode = document.getElementById("proto-code");
    const protoTitle = document.getElementById("proto-title");
    const protoHint = document.getElementById("proto-hint");
    const protoHistoryCount = document.getElementById("proto-history-count");
    const protoDevice = document.getElementById("proto-device");
    const btnProtoBack = document.getElementById("proto-back");
    const btnProtoReset = document.getElementById("proto-reset");
    const btnProtoHints = document.getElementById("proto-hints-toggle");
    const jumpBtns = Array.from(protoRoot.querySelectorAll("[data-proto-go]"));

    const bottomTabs = [
      { left: 0, top: 90.5, width: 20, height: 9.5, target: "home", label: "Tab Beranda" },
      { left: 20, top: 90.5, width: 20, height: 9.5, target: "search", label: "Tab Pencarian" },
      { left: 40, top: 90.5, width: 20, height: 9.5, target: "rekap", label: "Tab Rekap Pengeluaran" },
      { left: 60, top: 90.5, width: 20, height: 9.5, target: "messages", label: "Tab Pesan & Notifikasi" },
      { left: 80, top: 90.5, width: 20, height: 9.5, target: "profile", label: "Tab Profil" },
    ];

    const backHotspot = { left: 2, top: 5.5, width: 13, height: 6.5, target: "__back__", label: "Kembali" };

    const screens = {
      home: {
        code: "01 / BERANDA",
        title: "Beranda Hantar",
        hint: "Klik kolom pencarian, ikon keranjang, kartu Restoran Padang Sederhana, mini bar pesanan aktif, atau 5 tab di bawah.",
        img: "assets/hantar-home.png",
        hotspots: [
          { left: 84, top: 5.5, width: 13, height: 6, target: "cart", label: "Buka Keranjang" },
          { left: 4, top: 12.2, width: 92, height: 6.5, target: "search", label: "Cari makanan atau restoran" },
          { left: 4, top: 51, width: 92, height: 15, target: "resto", label: "Buka Restoran Padang Sederhana" },
          { left: 4, top: 67, width: 92, height: 13, target: "resto", label: "Buka Ayam Geprek Mas Amba" },
          { left: 4, top: 81.5, width: 92, height: 6.2, target: "tracking", label: "Pantau Pesanan Aktif" },
          ...bottomTabs,
        ],
      },
      search: {
        code: "02 / PENCARIAN",
        title: "Pencarian & Hasil",
        hint: "Klik salah satu restoran dari hasil pencarian untuk membuka detail menu, atau pindah lewat tab bawah.",
        img: "assets/hantar-search.png",
        hotspots: [
          backHotspot,
          { left: 4, top: 23, width: 92, height: 44, target: "resto", label: "Buka Detail Restoran" },
          ...bottomTabs,
        ],
      },
      resto: {
        code: "03 / DETAIL RESTO",
        title: "Restoran Padang Sederhana Bintaro",
        hint: "Klik tombol Lihat Keranjang di bagian bawah untuk meninjau pesanan, atau tekan Kembali.",
        img: "assets/hantar-resto.png",
        hotspots: [
          backHotspot,
          { left: 4, top: 87.5, width: 92, height: 8, target: "cart", label: "Lihat Keranjang (Rp 68.000)" },
        ],
      },
      cart: {
        code: "04 / KERANJANG",
        title: "Keranjang Saya",
        hint: "Klik banner Pakai Voucher Promo untuk memilih diskon, atau klik Lanjut Checkout.",
        img: "assets/hantar-cart.png",
        hotspots: [
          backHotspot,
          { left: 4, top: 51, width: 92, height: 7, target: "voucher", label: "Pilih Voucher Promo" },
          { left: 46, top: 88, width: 50, height: 7.5, target: "checkout", label: "Lanjut Checkout" },
        ],
      },
      checkout: {
        code: "05 / KONFIRMASI PESANAN",
        title: "Konfirmasi Pesanan",
        hint: "Rincian biaya Rp 72.000. Klik baris Voucher untuk ganti promo, atau klik Bayar Sekarang.",
        img: "assets/hantar-checkout.png",
        hotspots: [
          backHotspot,
          { left: 4, top: 24.5, width: 92, height: 7, target: "voucher", label: "Ganti Voucher" },
          { left: 46, top: 88, width: 50, height: 7.5, target: "success", label: "Bayar Sekarang (Rp 72.000)" },
        ],
      },
      voucher: {
        code: "06 / PILIH VOUCHER",
        title: "Pilih Voucher Promo",
        hint: "Klik tombol Pakai pada salah satu voucher untuk langsung kembali ke halaman checkout.",
        img: "assets/hantar-voucher.png",
        hotspots: [
          backHotspot,
          { left: 72, top: 25, width: 23, height: 7, target: "checkout", label: "Pakai Voucher Diskon Ongkir" },
          { left: 72, top: 38.5, width: 23, height: 7, target: "checkout", label: "Pakai Voucher Diskon 30%" },
        ],
      },
      success: {
        code: "09 / PEMBAYARAN BERHASIL",
        title: "Pembayaran Berhasil",
        hint: "Pembayaran BCA Virtual Account Rp 72.000 terkonfirmasi. Klik Pantau Pesanan untuk Live Tracking.",
        img: "assets/hantar-success.png",
        hotspots: [
          { left: 5, top: 79, width: 90, height: 6.5, target: "tracking", label: "Pantau Pesanan" },
          { left: 5, top: 86.5, width: 90, height: 6.5, target: "home", label: "Kembali ke Beranda" },
        ],
      },
      tracking: {
        code: "10 / LIVE TRACKING",
        title: "Pantau Pesanan #FD-8821",
        hint: "Klik tombol Chat untuk membuka pesan driver, atau klik Pesanan Sudah Diterima untuk kembali ke Beranda.",
        img: "assets/hantar-tracking.png",
        hotspots: [
          { left: 2, top: 5.5, width: 13, height: 6.5, target: "home", label: "Kembali ke Beranda" },
          { left: 73, top: 61, width: 21, height: 6, target: "messages", label: "Chat Driver Budi Santoso" },
          { left: 5, top: 88.5, width: 90, height: 7, target: "home", label: "Pesanan Sudah Diterima" },
        ],
      },
      rekap: {
        code: "13 / REKAP PENGELUARAN",
        title: "Rekap Pengeluaran Mingguan",
        hint: "Pantau persentase anggaran makan dan grafik 7 hari. Gunakan tab bawah untuk pindah halaman.",
        img: "assets/hantar-rekap.png",
        hotspots: [backHotspot, ...bottomTabs],
      },
      messages: {
        code: "12 / PESAN & NOTIFIKASI",
        title: "Pesan & Notifikasi",
        hint: "Klik notifikasi pesanan aktif untuk langsung ke Live Tracking, atau pindah lewat tab bawah.",
        img: "assets/hantar-messages.png",
        hotspots: [
          backHotspot,
          { left: 4, top: 18, width: 92, height: 13, target: "tracking", label: "Buka Tracking Pesanan #FD-8821" },
          ...bottomTabs,
        ],
      },
      profile: {
        code: "14 / PROFIL SAYA",
        title: "Profil Akun",
        hint: "Klik Rekap Pengeluaran Makan atau gunakan tab bawah untuk menavigasi aplikasi.",
        img: "assets/hantar-profile.png",
        hotspots: [
          backHotspot,
          { left: 4, top: 58, width: 92, height: 9, target: "rekap", label: "Buka Rekap Pengeluaran Makan" },
          ...bottomTabs,
        ],
      },
    };

    const history = ["home"];

    const renderScreen = (key, pushHistory = true) => {
      const screen = screens[key];
      if (!screen || !protoImg || !protoHotspots) return;

      if (pushHistory && history[history.length - 1] !== key) {
        history.push(key);
      }

      protoImg.classList.add("is-switching");
      window.setTimeout(() => {
        protoImg.src = screen.img;
        protoImg.alt = `Prototipe interaktif Hantar — ${screen.title}`;
        protoImg.classList.remove("is-switching");
      }, 95);
      if (protoCode) protoCode.textContent = screen.code;
      if (protoTitle) protoTitle.textContent = screen.title;
      if (protoHint) protoHint.textContent = screen.hint;
      if (protoHistoryCount) protoHistoryCount.textContent = `STEP ${history.length}`;

      jumpBtns.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.protoGo === key);
      });

      protoHotspots.innerHTML = "";
      screen.hotspots.forEach((spot) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "proto-hotspot";
        el.style.left = `${spot.left}%`;
        el.style.top = `${spot.top}%`;
        el.style.width = `${spot.width}%`;
        el.style.height = `${spot.height}%`;
        el.setAttribute("aria-label", spot.label);
        el.title = spot.label;
        el.addEventListener("click", () => {
          if (spot.target === "__back__") {
            if (history.length > 1) {
              history.pop();
              renderScreen(history[history.length - 1], false);
            } else {
              renderScreen("home", false);
            }
          } else {
            renderScreen(spot.target, true);
          }
        });
        protoHotspots.appendChild(el);
      });
    };

    jumpBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.protoGo;
        if (target) renderScreen(target, true);
      });
    });

    if (btnProtoBack) {
      btnProtoBack.addEventListener("click", () => {
        if (history.length > 1) {
          history.pop();
          renderScreen(history[history.length - 1], false);
        }
      });
    }

    if (btnProtoReset) {
      btnProtoReset.addEventListener("click", () => {
        history.length = 0;
        history.push("home");
        renderScreen("home", false);
      });
    }

    if (btnProtoHints && protoDevice) {
      btnProtoHints.addEventListener("click", () => {
        const active = btnProtoHints.getAttribute("aria-pressed") === "true";
        btnProtoHints.setAttribute("aria-pressed", String(!active));
        btnProtoHints.textContent = !active ? "HOTSPOT: ON" : "HOTSPOT: OFF";
        protoDevice.classList.toggle("show-hints", !active);
      });
    }

    renderScreen("home", false);
  }

  // Prototype Mode Switcher (Local Clickable vs Figma Embed)
  const modeBtns = Array.from(document.querySelectorAll(".proto-mode-btn"));
  const figmaForm = document.getElementById("figma-embed-form");
  const figmaInput = document.getElementById("figma-url-input");
  const figmaIframe = document.getElementById("figma-iframe");
  const figmaEmpty = document.getElementById("figma-empty");

  const toFigmaEmbedUrl = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return "";
    if (trimmed.includes("embed.figma.com")) return trimmed;
    if (trimmed.includes("figma.com/embed")) return trimmed;
    return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(trimmed)}`;
  };

  if (modeBtns.length > 0) {
    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        modeBtns.forEach((b) => {
          const on = b === btn;
          b.setAttribute("aria-selected", String(on));
          const panel = document.getElementById(b.getAttribute("aria-controls") || "");
          if (panel) panel.hidden = !on;
        });
      });
    });
  }

  if (figmaForm && figmaInput && figmaIframe && figmaEmpty) {
    const loadFigma = (url) => {
      const embedUrl = toFigmaEmbedUrl(url);
      if (!embedUrl) return;
      figmaIframe.src = embedUrl;
      figmaIframe.hidden = false;
      figmaEmpty.hidden = true;
    };

    const presetUrl = figmaForm.dataset.figmaUrl || "";
    if (presetUrl) {
      figmaInput.value = presetUrl;
      loadFigma(presetUrl);
    }

    figmaForm.addEventListener("submit", (event) => {
      event.preventDefault();
      loadFigma(figmaInput.value);
    });
  }

  // Live Interactive Mini-Demo (Real State: Checkout -> Rekap Pengeluaran)
  const miniPhone = document.getElementById("mini-phone");
  if (miniPhone) {
    const BASE_WEEKLY = 384500;
    const BUDGET_LIMIT = 600000;
    const BASE_TODAY = 84000;
    const DELIVERY_FEE = 12000;
    const SERVICE_FEE = 2000;

    const state = {
      qty: { geprek: 2, esteh: 2 },
      prices: { geprek: 26000, esteh: 8000 },
      voucher: "ongkir",
      cutlery: true,
      weeklySpend: BASE_WEEKLY,
      todaySpend: BASE_TODAY,
      ordersPaid: 0,
      view: "checkout",
    };

    const formatRp = (n) => `Rp ${Math.max(0, Math.round(n)).toLocaleString("id-ID")}`;

    const elQtyGeprek = document.getElementById("qty-geprek");
    const elQtyEsteh = document.getElementById("qty-esteh");
    const elSubtotal = document.getElementById("mini-subtotal");
    const elOngkir = document.getElementById("mini-ongkir");
    const elDiscount = document.getElementById("mini-discount");
    const elFee = document.getElementById("mini-fee");
    const elTotal = document.getElementById("mini-total");
    const elPayBtn = document.getElementById("mini-pay-btn");
    const elEmptyNote = document.getElementById("mini-empty-note");
    const elCutlery = document.getElementById("mini-cutlery");
    const elTopTitle = document.getElementById("mini-topbar-title");
    const elViewCheckout = document.getElementById("mini-view-checkout");
    const elViewRekap = document.getElementById("mini-view-rekap");
    const elRekapTotal = document.getElementById("mini-rekap-total");
    const elProgressFill = document.getElementById("mini-progress-fill");
    const elRekapSub = document.getElementById("mini-rekap-sub");
    const elBarToday = document.getElementById("mini-bar-today");
    const elToast = document.getElementById("mini-toast");

    const elStateSub = document.getElementById("state-subtotal");
    const elStateVoucher = document.getElementById("state-voucher");
    const elStateTotal = document.getElementById("state-total");
    const elStateBudget = document.getElementById("state-budget");
    const elOrderCount = document.getElementById("live-order-count");

    const voucherBtns = Array.from(miniPhone.querySelectorAll("[data-voucher]"));
    const miniViewBtns = Array.from(miniPhone.querySelectorAll("[data-mini-view]"));

    const switchMiniView = (nextView) => {
      state.view = nextView;
      if (elViewCheckout) elViewCheckout.hidden = nextView !== "checkout";
      if (elViewRekap) elViewRekap.hidden = nextView !== "rekap";
      if (elTopTitle) {
        elTopTitle.textContent = nextView === "checkout" ? "Keranjang & Checkout" : "Rekap Pengeluaran";
      }
      miniViewBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.miniView === nextView));
    };

    const computeOrder = () => {
      const subtotal = state.qty.geprek * state.prices.geprek + state.qty.esteh * state.prices.esteh;
      const isEmpty = subtotal === 0;
      const ongkir = isEmpty ? 0 : DELIVERY_FEE;
      const fee = isEmpty ? 0 : SERVICE_FEE;

      if (state.voucher === "diskon30" && subtotal < 60000) state.voucher = subtotal >= 40000 ? "ongkir" : "none";
      if (state.voucher === "ongkir" && subtotal < 40000) state.voucher = "none";

      let discount = 0;
      if (!isEmpty && state.voucher === "ongkir" && subtotal >= 40000) discount = 10000;
      if (!isEmpty && state.voucher === "diskon30" && subtotal >= 60000) {
        discount = Math.min(25000, Math.round(subtotal * 0.3));
      }

      const total = Math.max(0, subtotal + ongkir + fee - discount);
      return { subtotal, ongkir, fee, discount, total, isEmpty };
    };

    const renderMini = () => {
      const { subtotal, ongkir, fee, discount, total, isEmpty } = computeOrder();

      if (elQtyGeprek) elQtyGeprek.textContent = String(state.qty.geprek);
      if (elQtyEsteh) elQtyEsteh.textContent = String(state.qty.esteh);
      if (elSubtotal) elSubtotal.textContent = formatRp(subtotal);
      if (elOngkir) elOngkir.textContent = formatRp(ongkir);
      if (elDiscount) elDiscount.textContent = discount > 0 ? `-${formatRp(discount)}` : "Rp 0";
      if (elFee) elFee.textContent = formatRp(fee);
      if (elTotal) elTotal.textContent = formatRp(total);
      if (elEmptyNote) elEmptyNote.hidden = !isEmpty;

      if (elPayBtn) {
        elPayBtn.disabled = isEmpty;
        elPayBtn.textContent = isEmpty ? "Tambahkan menu dulu" : `Bayar Sekarang · ${formatRp(total)}`;
      }

      voucherBtns.forEach((btn) => {
        const key = btn.dataset.voucher;
        const disabled = (key === "ongkir" && subtotal < 40000) || (key === "diskon30" && subtotal < 60000);
        btn.disabled = disabled;
        btn.classList.toggle("is-active", !disabled && state.voucher === key);
      });

      const pct = Math.round((state.weeklySpend / BUDGET_LIMIT) * 100);
      const statusLabel = pct >= 100 ? "Melebihi Anggaran" : pct >= 85 ? "Mendekati Batas" : "Status Aman";

      if (elRekapTotal) elRekapTotal.textContent = formatRp(state.weeklySpend);
      if (elProgressFill) {
        elProgressFill.style.width = `${Math.min(100, pct)}%`;
        elProgressFill.classList.toggle("is-warn", pct >= 85);
      }
      if (elRekapSub) {
        elRekapSub.textContent = `Terpakai ${pct}% dari anggaran ${formatRp(BUDGET_LIMIT)} (${statusLabel})`;
      }
      if (elBarToday) {
        const barHeight = Math.min(100, Math.round((state.todaySpend / 160000) * 100));
        elBarToday.style.height = `${Math.max(20, barHeight)}%`;
      }

      if (elStateSub) elStateSub.textContent = formatRp(subtotal);
      if (elStateVoucher) {
        elStateVoucher.textContent = discount > 0 ? `${state.voucher} (-${formatRp(discount)})` : "none (Rp 0)";
      }
      if (elStateTotal) elStateTotal.textContent = formatRp(total);
      if (elStateBudget) elStateBudget.textContent = `${formatRp(state.weeklySpend)} (${pct}%)`;
      if (elOrderCount) elOrderCount.textContent = `${state.ordersPaid} TRANSAKSI BARU`;
    };

    miniPhone.querySelectorAll("[data-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.dataset.item;
        const delta = Number(btn.dataset.delta) || 0;
        if (item && state.qty[item] !== undefined) {
          state.qty[item] = Math.max(0, Math.min(9, state.qty[item] + delta));
          renderMini();
        }
      });
    });

    voucherBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!btn.disabled && btn.dataset.voucher) {
          state.voucher = btn.dataset.voucher;
          renderMini();
        }
      });
    });

    if (elCutlery) {
      elCutlery.addEventListener("click", () => {
        state.cutlery = !state.cutlery;
        elCutlery.setAttribute("aria-checked", String(state.cutlery));
      });
    }

    miniViewBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.miniView) switchMiniView(btn.dataset.miniView);
      });
    });

    if (elPayBtn) {
      elPayBtn.addEventListener("click", () => {
        const { total, isEmpty } = computeOrder();
        if (isEmpty) return;
        state.weeklySpend += total;
        state.todaySpend += total;
        state.ordersPaid += 1;
        if (elToast) {
          elToast.textContent = `Pembayaran ${formatRp(total)} berhasil — Rekap Pengeluaran diperbarui.`;
          elToast.hidden = false;
        }
        renderMini();
        switchMiniView("rekap");
      });
    }

    const btnOrderAgain = document.getElementById("mini-order-again");
    if (btnOrderAgain) {
      btnOrderAgain.addEventListener("click", () => switchMiniView("checkout"));
    }

    const btnGoCheckout = document.getElementById("live-go-checkout");
    const btnGoRekap = document.getElementById("live-go-rekap");
    const btnLiveReset = document.getElementById("live-reset");

    if (btnGoCheckout) btnGoCheckout.addEventListener("click", () => switchMiniView("checkout"));
    if (btnGoRekap) btnGoRekap.addEventListener("click", () => switchMiniView("rekap"));
    if (btnLiveReset) {
      btnLiveReset.addEventListener("click", () => {
        state.qty = { geprek: 2, esteh: 2 };
        state.voucher = "ongkir";
        state.weeklySpend = BASE_WEEKLY;
        state.todaySpend = BASE_TODAY;
        state.ordersPaid = 0;
        if (elToast) elToast.hidden = true;
        renderMini();
        switchMiniView("checkout");
      });
    }

    renderMini();
  }

  // Staggered Scroll-Triggered Reveal Groups + Animated Metric Counters
  const revealGroups = Array.from(document.querySelectorAll("[data-reveal-group]"));
  if (revealGroups.length > 0) {
    revealGroups.forEach((group) => {
      Array.from(group.children).forEach((child, idx) => {
        child.style.setProperty("--stagger-i", String(idx));
      });
    });

    const animateCountersIn = (container) => {
      if (prefersReducedMotion) return;

      container.querySelectorAll("[data-count-to]").forEach((el) => {
        const target = Number(el.dataset.countTo) || 0;
        const duration = 760;
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = String(Math.round(target * eased));
          if (t < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
      });

      container.querySelectorAll("[data-count-range]").forEach((el) => {
        const parts = (el.dataset.countRange || "").split(":").map(Number);
        if (parts.length !== 2 || parts.some(Number.isNaN)) return;
        const [from, to] = parts;
        const duration = 820;
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const cur = Math.round(from + (to - from) * eased);
          el.textContent = `${from} → ${cur}`;
          if (t < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
      });
    };

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealGroups.forEach((g) => g.classList.add("is-visible"));
    } else {
      const groupObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              animateCountersIn(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 }
      );
      revealGroups.forEach((g) => groupObserver.observe(g));
    }
  }

  // Directional Scroll Reveals (Left / Right)
  const dirReveals = Array.from(document.querySelectorAll("[data-reveal]"));
  if (dirReveals.length > 0) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      dirReveals.forEach((el) => el.classList.add("is-visible"));
    } else {
      const dirObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 }
      );
      dirReveals.forEach((el) => dirObserver.observe(el));
    }
  }
})();
