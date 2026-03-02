const projects = [
  {
    title: "Interactive Study Dashboard",
    description: "Personal study planner with progress stats and weekly goals.",
    year: 2025,
    tags: ["productivity", "student"],
    tech: ["Python", "Streamlit"],
    impact: "Helped track NSI and math revisions.",
    link: "https://github.com/yourname/study-dashboard",
  },
  {
    title: "Data Explorer",
    description: "Interactive charts and tables for small datasets.",
    year: 2024,
    tags: ["data", "visualization"],
    tech: ["Python", "Pandas"],
    impact: "Built for school data projects.",
    link: "https://github.com/yourname/data-explorer",
  },
  {
    title: "NSI Quiz Lab",
    description: "Logic and algorithm quizzes with instant feedback.",
    year: 2023,
    tags: ["education", "nsi"],
    tech: ["Python"],
    impact: "Shared with classmates for practice.",
    link: "https://github.com/yourname/nsi-quiz-lab",
  },
];

const skills = {
  Programming: {
    Python: "Strong",
    SQL: "Growing",
    "HTML/CSS": "Strong",
    JavaScript: "Growing",
    Shell: "Learning",
  },
  Data: {
    Pandas: "Strong",
    Charts: "Growing",
    "Data Modeling": "Learning",
  },
  Tools: {
    Git: "Growing",
    "VS Code": "Strong",
    Streamlit: "Strong",
  },
};

const timeline = [
  { year: 2020, event: "Started programming (Khan Academy)." },
  { year: 2023, event: "NSI competition participation." },
  { year: 2024, event: "Admitted to 42 School bootcamp (level 11)." },
  { year: 2025, event: "Started UPE2A and resumed music practice in France." },
];

const state = {
  activeTags: new Set(),
  query: "",
  view: "grid",
  autoTheme: false,
  activeTheme: "neon",
};

const themeOrder = ["neon", "sunset", "mint"];
let autoThemeTimer = null;

function uniqueTags(items) {
  return [...new Set(items.flatMap((p) => p.tags))].sort();
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderTagFilters() {
  const wrap = document.getElementById("project-tags");
  const tags = uniqueTags(projects);
  wrap.innerHTML = "";

  tags.forEach((tag) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = tag;
    chip.addEventListener("click", () => {
      if (state.activeTags.has(tag)) {
        state.activeTags.delete(tag);
      } else {
        state.activeTags.add(tag);
      }
      chip.classList.toggle("active");
      renderProjects();
    });
    wrap.appendChild(chip);
  });
}

function filteredProjects() {
  return projects.filter((p) => {
    const q = state.query.trim().toLowerCase();
    const matchesQuery =
      !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    const matchesTag =
      state.activeTags.size === 0 || p.tags.some((tag) => state.activeTags.has(tag));
    return matchesQuery && matchesTag;
  });
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  const list = filteredProjects().sort((a, b) => b.year - a.year);
  grid.classList.toggle("focus", state.view === "focus");

  if (list.length === 0) {
    grid.innerHTML = '<p class="card">No project matches the current filters.</p>';
    return;
  }

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="project-card">
        <h3>${p.title}</h3>
        <p class="meta">${p.year} | ${p.tech.join(", ")}</p>
        <p>${p.description}</p>
        <p class="meta">Impact: ${p.impact}</p>
        <div class="project-tags">
          ${p.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <p><a href="${p.link}" target="_blank" rel="noreferrer">Visit</a> | <a href="#" data-open="${escapeHtml(
          p.title
        )}" class="open-modal-link">Details</a></p>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".open-modal-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const title = event.currentTarget.getAttribute("data-open");
      const project = projects.find((item) => item.title === title);
      if (project) openProjectModal(project);
    });
  });

  grid.querySelectorAll(".project-card").forEach((card, index) => {
    card.addEventListener("click", (event) => {
      const isLink = event.target.tagName.toLowerCase() === "a";
      if (isLink) return;
      openProjectModal(list[index]);
    });
  });
}

function renderSkills() {
  const wrap = document.getElementById("skills-wrap");
  const widthByLevel = {
    Strong: "88%",
    Growing: "64%",
    Learning: "42%",
  };

  wrap.innerHTML = Object.entries(skills)
    .map(([group, entries]) => {
      const rows = Object.entries(entries)
        .map(
          ([name, level]) => `
          <div class="skill-row">
            <div class="skill-row-top">
              <span>${name}</span>
              <span>${level}</span>
            </div>
            <div class="bar"><span data-width="${widthByLevel[level] || "50%"}"></span></div>
          </div>
        `
        )
        .join("");

      return `<section class="skill-group"><h3>${group}</h3>${rows}</section>`;
    })
    .join("");
}

function renderTimeline() {
  const wrap = document.getElementById("timeline-wrap");
  wrap.innerHTML = timeline
    .map(
      (item) => `
      <article class="time-item">
        <strong>${item.year}</strong>
        <p>${item.event}</p>
      </article>
    `
    )
    .join("");
}

function setupSearch() {
  const input = document.getElementById("project-search");
  input.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderProjects();
  });
}

function openProjectModal(project) {
  const modal = document.getElementById("project-modal");
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-meta").textContent = `${project.year} | ${project.tech.join(", ")}`;
  document.getElementById("modal-description").textContent = project.description;
  document.getElementById("modal-impact").textContent = `Impact: ${project.impact}`;
  document.getElementById("modal-tags").innerHTML = project.tags.map((tag) => `<span>${tag}</span>`).join("");

  const modalLink = document.getElementById("modal-link");
  modalLink.href = project.link;
  modal.showModal();
}

function setupProjectViewTabs() {
  const tabs = document.querySelectorAll(".view-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((btn) => btn.classList.remove("active"));
      tab.classList.add("active");
      state.view = tab.dataset.view;
      renderProjects();
    });
  });
}

function setupModal() {
  const modal = document.getElementById("project-modal");
  const closeButton = document.getElementById("close-modal");

  closeButton.addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    const isBackdrop = event.target === modal;
    if (isBackdrop) modal.close();
  });
}

function setupThemeSwitch() {
  const buttons = document.querySelectorAll(".theme-btn");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      state.autoTheme = false;
      syncAutoThemeUi();
      applyTheme(button.dataset.theme);
    });
  });
}

function applyTheme(theme) {
  state.activeTheme = theme;
  document.body.dataset.theme = theme;
  document.querySelectorAll(".theme-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.theme === theme);
  });
}

function syncAutoThemeUi() {
  const status = document.getElementById("auto-theme-status");
  const toggle = document.getElementById("auto-theme-toggle");
  if (!status || !toggle) return;

  status.textContent = `Theme: ${state.autoTheme ? "Auto" : "Manual"}`;
  toggle.textContent = state.autoTheme ? "Stop Auto Theme" : "Start Auto Theme";
  toggle.classList.toggle("auto-on", state.autoTheme);
}

function setupAutoTheme() {
  const toggle = document.getElementById("auto-theme-toggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    state.autoTheme = !state.autoTheme;
    syncAutoThemeUi();
  });

  autoThemeTimer = setInterval(() => {
    if (!state.autoTheme) return;
    const nextIndex = (themeOrder.indexOf(state.activeTheme) + 1) % themeOrder.length;
    applyTheme(themeOrder[nextIndex]);
  }, 4500);
}

function setupCursorGlow() {
  const glow = document.getElementById("cursor-glow");
  if (!glow) return;

  window.addEventListener("pointermove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  });
}

function setupDynamicRole() {
  const role = document.getElementById("dynamic-role");
  if (!role) return;

  const phrases = [
    "creative developer",
    "problem solver",
    "community-minded builder",
    "curious technologist",
  ];
  let index = 0;

  setInterval(() => {
    index = (index + 1) % phrases.length;
    role.textContent = phrases[index];
  }, 2200);
}

function getFallbackAvatar() {
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 220'>
      <defs>
        <linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'>
          <stop offset='0%' stop-color='#2de2e6'/>
          <stop offset='50%' stop-color='#5d7cff'/>
          <stop offset='100%' stop-color='#ff5ca8'/>
        </linearGradient>
      </defs>
      <rect width='220' height='220' fill='url(#g)'/>
      <text x='50%' y='54%' text-anchor='middle' fill='#ffffff' font-size='72' font-family='Sora, Arial' font-weight='700'>TB</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function applyProfilePhoto(source) {
  document.querySelectorAll(".profile-photo").forEach((img) => {
    img.src = source;
  });
}

function setupPhotoUpload() {
  const input = document.getElementById("photo-input");
  const button = document.getElementById("change-photo-btn");
  const fallback = getFallbackAvatar();
  if (!input || !button) return;

  const saved = localStorage.getItem("portfolioPhoto");
  if (saved) applyProfilePhoto(saved);

  document.querySelectorAll(".profile-photo").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.src !== fallback) img.src = fallback;
    });
  });

  button.addEventListener("click", () => input.click());

  input.addEventListener("change", () => {
    const [file] = input.files || [];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      if (!dataUrl) return;
      applyProfilePhoto(dataUrl);
      localStorage.setItem("portfolioPhoto", dataUrl);
    };
    reader.readAsDataURL(file);
  });
}

function setupLiveClock() {
  const clock = document.getElementById("live-clock");
  if (!clock) return;
  const render = () => {
    const now = new Date();
    clock.textContent = `Time: ${now.toLocaleTimeString()}`;
  };
  render();
  setInterval(render, 1000);
}

function setupSpotlightAutomation() {
  const title = document.getElementById("spotlight-title");
  const text = document.getElementById("spotlight-text");
  const tech = document.getElementById("spotlight-tech");
  const open = document.getElementById("spotlight-open");
  if (!title || !text || !tech || !open) return;

  let index = 0;
  const render = () => {
    const p = projects[index];
    title.textContent = p.title;
    text.textContent = p.description;
    tech.textContent = `Stack: ${p.tech.join(" + ")}`;
    open.href = p.link;
    index = (index + 1) % projects.length;
  };

  render();
  setInterval(render, 3600);
}

function setupCreativeFeed() {
  const feed = document.getElementById("creative-feed");
  if (!feed) return;

  const lines = [
    "Exploring ideas. Turning notes into smooth interfaces.",
    "Building project experiences that feel alive and memorable.",
    "Mixing logic, motion, and storytelling into clean web apps.",
    "Iterating fast: test, polish, simplify, repeat.",
  ];
  let index = 0;

  feed.textContent = lines[index];
  setInterval(() => {
    index = (index + 1) % lines.length;
    feed.textContent = lines[index];
  }, 3200);
}

function setupScrollProgress() {
  const bar = document.getElementById("scroll-progress-bar");
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight <= 0 ? 0 : Math.min(100, (scrollTop / docHeight) * 100);
    bar.style.width = `${progress}%`;
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const note = document.getElementById("contact-note");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    note.textContent = "Thanks! Your message has been captured in this browser session.";
    form.reset();
  });
}

function setupRevealAnimation() {
  const sections = document.querySelectorAll(".reveal");
  const bars = document.querySelectorAll(".bar > span");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
      });
    },
    { threshold: 0.18 }
  );

  sections.forEach((section) => observer.observe(section));

  // Delay skill bar growth slightly so the section animation lands first.
  setTimeout(() => {
    bars.forEach((bar) => {
      bar.style.width = bar.dataset.width;
    });
  }, 300);
}

function setLastUpdated() {
  const stamp = document.getElementById("updated-at");
  const now = new Date();
  stamp.textContent = `Last updated: ${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(now.getDate()).padStart(2, "0")}`;
}

function init() {
  renderTagFilters();
  renderProjects();
  renderSkills();
  renderTimeline();
  setupSearch();
  setupProjectViewTabs();
  setupModal();
  applyTheme("neon");
  setupThemeSwitch();
  setupAutoTheme();
  setupCursorGlow();
  setupDynamicRole();
  setupPhotoUpload();
  setupLiveClock();
  setupSpotlightAutomation();
  setupCreativeFeed();
  setupScrollProgress();
  setupContactForm();
  setupRevealAnimation();
  setLastUpdated();
  syncAutoThemeUi();
}

init();
