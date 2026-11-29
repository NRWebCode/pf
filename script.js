(function () {
  // 1. Generación del fondo cinético
  const words = [
    "INTERACCIÓN", "RITMO", "COMPOSICIÓN", "SIMBOLISMO", "FORMA",
    "FUNCIÓN", "PROTOTIPO", "MONTAJE", "TEXTURA", "NARRATIVA",
    "DIEGÉTICO", "MULTIMEDIA", "INTERFAZ", "ESTÉTICA", "DISEÑO",
    "SONIDO", "MOVIMIENTO", "CÓDIGO", "UI/UX", "AUDIOVISUAL",
    "GRÁFICO", "POLIFACÉTICO", "ELEGANCIA", "SISTEMA", "EXPERIENCIA",
    "VISUAL", "ARTE"
  ];

  const backdrop = document.getElementById("kineticBackdrop");
  const rowCount = 14;

  for (let i = 0; i < rowCount; i++) {
    const row = document.createElement("div");
    const isLeft = i % 2 === 0;
    row.className = `marquee-row ${isLeft ? "dir-left" : "dir-right"}`;
    
    const duration = 82 + ((i * 9) % 35);
    row.style.setProperty("--duration", `${duration}s`);

    const offset = (i * 4) % words.length;
    const rotatedWords = [...words.slice(offset), ...words.slice(0, offset)];
    const rowString = rotatedWords.join(" • ") + " • ";

    const trackA = document.createElement("div");
    trackA.className = "marquee-track";
    trackA.textContent = rowString;

    const trackB = document.createElement("div");
    trackB.className = "marquee-track";
    trackB.textContent = rowString;

    row.appendChild(trackA);
    row.appendChild(trackB);
    backdrop.appendChild(row);
  }

  // 2. Lógica del carrusel de 5 secciones
  const track = document.getElementById("carouselTrack");
  const wrapper = document.getElementById("carouselWrapper");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const dots = Array.from(document.querySelectorAll(".dot-btn"));
  const counter = document.getElementById("slideCounter");
  const youtubeIframe = document.getElementById("youtubePlayer");

  const totalSlides = dots.length;
  let currentIndex = 0;

  function pauseYouTubeIfPlaying() {
    if (youtubeIframe && youtubeIframe.contentWindow) {
      youtubeIframe.contentWindow.postMessage(
        JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
        "*"
      );
    }
  }

  function goToSlide(index) {
    const previousIndex = currentIndex;
    currentIndex = (index + totalSlides) % totalSlides;

    if (previousIndex === 4 && currentIndex !== 4) {
      pauseYouTubeIfPlaying();
    }

    track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;
    counter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`;

    dots.forEach((dot, i) => {
      dot.setAttribute("aria-selected", String(i === currentIndex));
    });
  }

  prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.index);
      goToSlide(idx);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      goToSlide(currentIndex - 1);
    } else if (e.key === "ArrowRight") {
      goToSlide(currentIndex + 1);
    }
  });

  let touchStartX = 0;
  let touchEndX = 0;

  wrapper.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  wrapper.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const deltaX = touchEndX - touchStartX;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        goToSlide(currentIndex + 1);
      } else {
        goToSlide(currentIndex - 1);
      }
    }
  }, { passive: true });

  // 3. Sistema orbital de Explorar
  const dock = document.getElementById("orbitalDock");
  const trigger = document.getElementById("coreTrigger");
  const satelliteLinks = document.querySelectorAll(".satellite-link");

  function toggleOrbit(forceState) {
    const isOpen = typeof forceState === "boolean" 
      ? forceState 
      : !dock.classList.contains("is-open");
    
    dock.classList.toggle("is-open", isOpen);
    trigger.setAttribute("aria-expanded", String(isOpen));
  }

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleOrbit();
  });

  document.addEventListener("click", (e) => {
    if (dock.classList.contains("is-open") && !dock.contains(e.target)) {
      toggleOrbit(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dock.classList.contains("is-open")) {
      toggleOrbit(false);
      trigger.focus();
    }
  });

  satelliteLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      if (link.dataset.slide !== undefined) {
        e.preventDefault();
        goToSlide(Number(link.dataset.slide));
        toggleOrbit(false);
      }
    });
  });

  // 4. Controles interactivos de Tipografía y Color
  const root = document.documentElement;
  const toggleFontBtn = document.getElementById("toggleFontBtn");
  const fontLabel = document.getElementById("fontLabel");
  const toggleColorBtn = document.getElementById("toggleColorBtn");
  const colorLabel = document.getElementById("colorLabel");

  const fontThemes = [
    {
      name: "Syne",
      display: "'Syne', 'Space Grotesk', sans-serif",
      body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      mono: "'Space Grotesk', sans-serif"
    },
    {
      name: "Serif",
      display: "'Playfair Display', Georgia, serif",
      body: "'Lora', Georgia, serif",
      mono: "'Space Grotesk', sans-serif"
    },
    {
      name: "Mono",
      display: "'JetBrains Mono', monospace",
      body: "'JetBrains Mono', monospace",
      mono: "'JetBrains Mono', monospace"
    }
  ];

  const colorThemes = [
    {
      name: "Claro",
      vars: {
        "--bg-void": "#080808",
        "--vignette-edge": "rgba(8, 8, 8, 0.72)",
        "--surface-light": "#f7f7f5",
        "--surface-subtle": "#ecece8",
        "--ink-primary": "#0d0d0d",
        "--ink-secondary": "#4a4a46",
        "--ink-muted": "#767670",
        "--border-hairline": "rgba(13, 13, 13, 0.12)",
        "--dot-inactive": "rgba(13, 13, 13, 0.2)",
        "--dot-hover": "rgba(13, 13, 13, 0.45)",
        "--kinetic-text": "rgba(255, 255, 255, 0.065)"
      }
    },
    {
      name: "Oscuro",
      vars: {
        "--bg-void": "#050505",
        "--vignette-edge": "rgba(5, 5, 5, 0.8)",
        "--surface-light": "#161618",
        "--surface-subtle": "#222226",
        "--ink-primary": "#f5f5f3",
        "--ink-secondary": "#b8b8b2",
        "--ink-muted": "#82827c",
        "--border-hairline": "rgba(255, 255, 255, 0.12)",
        "--dot-inactive": "rgba(255, 255, 255, 0.22)",
        "--dot-hover": "rgba(255, 255, 255, 0.48)",
        "--kinetic-text": "rgba(255, 255, 255, 0.05)"
      }
    },
    {
      name: "Cobalto",
      vars: {
        "--bg-void": "#081226",
        "--vignette-edge": "rgba(8, 18, 38, 0.75)",
        "--surface-light": "#eef3fb",
        "--surface-subtle": "#dde6f5",
        "--ink-primary": "#0c234b",
        "--ink-secondary": "#334d7a",
        "--ink-muted": "#5c75a1",
        "--border-hairline": "rgba(12, 35, 75, 0.14)",
        "--dot-inactive": "rgba(12, 35, 75, 0.22)",
        "--dot-hover": "rgba(12, 35, 75, 0.48)",
        "--kinetic-text": "rgba(147, 197, 253, 0.08)"
      }
    }
  ];

  let currentFontIndex = 0;
  let currentColorIndex = 0;

  toggleFontBtn.addEventListener("click", () => {
    currentFontIndex = (currentFontIndex + 1) % fontThemes.length;
    const theme = fontThemes[currentFontIndex];
    root.style.setProperty("--font-display", theme.display);
    root.style.setProperty("--font-body", theme.body);
    root.style.setProperty("--font-mono", theme.mono);
    fontLabel.textContent = `Fuente: ${theme.name}`;
  });

  toggleColorBtn.addEventListener("click", () => {
    currentColorIndex = (currentColorIndex + 1) % colorThemes.length;
    const theme = colorThemes[currentColorIndex];
    Object.entries(theme.vars).forEach(([prop, value]) => {
      root.style.setProperty(prop, value);
    });
    colorLabel.textContent = `Color: ${theme.name}`;
  });
})();