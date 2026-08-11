// =============================================================
// PORTFOLIO CONTENT — Edit this object to update the site
// =============================================================
const CONTENT = {
  name: "Ihsan Anshary",
  fullName: "Ihsan Anshary Dhiya'ulhaq",
  title: "Informatics Student | AI & Data Science Enthusiast",
  tagline: "I build data-driven and intelligent systems using machine learning and modern technology.",
  subTagline: "Currently focused on becoming an AI Engineer by building real-world projects.",
  university: "Telkom University",
  focus: "AI Engineering & Data Science",
  openTo: "Open to Opportunities",

  about: {
    paragraphs: [
      "I am a first-year Informatics student with a strong foundation in analytical thinking and problem solving.",
      "My background in Geography Olympiads trained me to analyze data, recognize patterns, and solve complex problems.",
      "Now, I am transitioning into AI, Data Science, and software development, actively building projects and improving my skills step by step."
    ],
    highlights: [
      { icon: "🎓", label: "Telkom University", sub: "Informatics — Class of 2024", img: "assets/icons/telkom-university.svg" },
      { icon: "🤖", label: "AI & Data Science", sub: "Machine Learning · Big Data", img: null },
      { icon: "🏆", label: "Olympiad Alumni", sub: "Geography · Science · Informatics", img: null },
      { icon: "🚀", label: "Growth-Oriented", sub: "Building real-world projects", img: null }
    ]
  },

  skills: [
    {
      category: "Programming",
      icon: "💻",
      items: [
        { name: "Python", icon: "assets/icons/python.svg" },
        { name: "JavaScript", icon: "assets/icons/javascript.svg" },
        { name: "HTML & CSS", icon: "assets/icons/html.svg" },
        { name: "Golang", icon: "assets/icons/golang.svg" },
        { name: "R", icon: "assets/icons/r.svg" }
      ]
    },
    {
      category: "AI & Data",
      icon: "🧠",
      items: [
        { name: "Machine Learning", icon: "assets/icons/ml.svg" },
        { name: "Pandas & NumPy", icon: "assets/icons/pandas.svg" },
        { name: "Data Visualization", icon: "assets/icons/dataviz.svg" }
      ]
    },
    {
      category: "Tools",
      icon: "🛠️",
      items: [
        { name: "Git & GitHub", icon: "assets/icons/github.svg" },
        { name: "Vercel", icon: "assets/icons/vercel.svg" },
        { name: "Streamlit", icon: "assets/icons/streamlit.svg" }
      ]
    },
    {
      category: "Soft Skills",
      icon: "✨",
      items: [
        { name: "Analytical Thinking", icon: null },
        { name: "Problem Solving", icon: null },
        { name: "Fast Learner", icon: null },
        { name: "Adaptability", icon: null }
      ]
    }
  ],

  projects: [
    {
      id: 1,
      title: "AI Student Analyzer",
      short: "ML model to predict student performance based on behavioral data.",
      overview: "A machine learning pipeline that analyzes student behavioral patterns and academic indicators to predict performance outcomes, helping educators intervene early.",
      problem: "Students at risk of underperforming often go unnoticed until it's too late. There's a need for a data-driven early warning system.",
      approach: "Collected and cleaned behavioral dataset, applied feature engineering, and trained classification models (Random Forest, Logistic Regression) with cross-validation.",
      tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
      status: "ongoing",
      statusLabel: "Ongoing",
      future: "Improve model accuracy, expand dataset size, and build a Streamlit dashboard for visualization.",
      github: null,
      demo: null
    },
    {
      id: 2,
      title: "Personal Portfolio Website",
      short: "Responsive site to showcase projects, skills, and growth.",
      overview: "A fully responsive personal portfolio built with HTML, CSS, and vanilla JavaScript featuring smooth animations and interactive sections.",
      problem: "Needed a professional online presence to showcase work to recruiters and the tech community.",
      approach: "Designed mobile-first with a dark color palette, AOS scroll animations, tsParticles hero background, and a content-driven JS data object for easy updates.",
      tech: ["HTML", "CSS", "JavaScript", "AOS", "tsParticles"],
      status: "ongoing",
      statusLabel: "Ongoing",
      future: "Add blog section, improve accessibility, add project demos with screenshots.",
      github: null,
      demo: null
    },
    {
      id: 3,
      title: "Upcoming AI/Data Project",
      short: "Planned project using real-world data — recommendation system, dashboard, or AI tool.",
      overview: "An upcoming project leveraging real-world datasets to build a practical AI-powered application with measurable impact.",
      problem: "To be defined based on a real problem worth solving with data.",
      approach: "Will follow an end-to-end pipeline: data collection, EDA, modeling, and deployment.",
      tech: ["Python", "TBD"],
      status: "planned",
      statusLabel: "Planned",
      future: "This is the project itself — full scope to be defined.",
      github: null,
      demo: null
    }
  ],

  achievements: [
    { year: "2025", title: "1st Place", event: "Banjar Science Olympiad Geography", place: 1 },
    { year: "2025", title: "2nd Place", event: "OSN-P Geography 2025", place: 2 },
    { year: "2025", title: "2nd Place", event: "OMI Geography 2025", place: 2 },
    { year: "2024", title: "2nd Place", event: "OSK Geography 2024", place: 2 },
    { year: "2025", title: "Honorable Mention", event: "KOSSMI Geography 2025", place: 0 }
  ],

  experience: [
    {
      role: "Grand Ambassador Division",
      org: "OSIM MAN IC Sambas",
      desc: "Represented and led initiatives as part of the Grand Ambassador program, developing leadership and communication skills."
    },
    {
      role: "Scholarship Awardee",
      org: "IDCloudHost Scholarship 2026",
      desc: "Selected as a scholarship recipient by IDCloudHost, recognizing academic potential and commitment to technology."
    }
  ],

  contact: {
    headline: "Let's Build Something Together",
    sub: "Open for collaboration, internship opportunities, and tech projects.",
    items: [
      { type: "email", label: "Email", value: "ihsananshary6@gmail.com", href: "mailto:ihsananshary6@gmail.com", icon: "email" },
      { type: "whatsapp", label: "WhatsApp", value: "+62 821-9979-5531", href: "https://wa.me/6282199795531", icon: "whatsapp" },
      { type: "instagram", label: "Instagram", value: "@iisanshry", href: "https://instagram.com/iisanshry", icon: "instagram" },
      { type: "linkedin", label: "LinkedIn", value: "sanndhi", href: "https://linkedin.com/in/sanndhi", icon: "linkedin" }
    ]
  }
};

// =============================================================
// INIT — runs after DOM is loaded
// =============================================================
document.addEventListener('DOMContentLoaded', () => {
  console.log('Portfolio loaded for:', CONTENT.fullName);
  renderAbout();
  renderSkills();
  renderProjects();
  renderAchievements();
  renderExperience();
  renderContact();
  initNavbar();
  initParticles();
  initAOS();
  initModal();
  initToast();
  updateFooterYear();
});

// =============================================================
// RENDER: About Section
// =============================================================
function renderAbout() {
  const paras = document.getElementById('aboutParagraphs');
  const highlights = document.getElementById('aboutHighlights');
  if (!paras || !highlights) return;

  paras.innerHTML = CONTENT.about.paragraphs
    .map(p => `<p>${p}</p>`)
    .join('');

  highlights.innerHTML = CONTENT.about.highlights
    .map(h => `
      <div class="highlight-chip">
        <span class="highlight-chip__icon">
          ${h.img
            ? `<img src="${h.img}" alt="${h.label}" width="36" height="18" style="border-radius:4px;object-fit:contain;" />`
            : h.icon
          }
        </span>
        <span class="highlight-chip__text">
          <span class="highlight-chip__label">${h.label}</span>
          <span class="highlight-chip__sub">${h.sub}</span>
        </span>
      </div>
    `).join('');
}

// =============================================================
// RENDER: Skills Section
// =============================================================
function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;

  grid.innerHTML = CONTENT.skills.map((cat, ci) => `
    <div class="skill-category" data-aos="fade-up" data-aos-delay="${ci * 80}">
      <div class="skill-category__header">
        <span class="skill-category__icon">${cat.icon}</span>
        <span class="skill-category__title">${cat.category}</span>
      </div>
      <div class="skill-items">
        ${cat.items.map(item => `
          <span class="skill-item">
            ${item.icon ? `<img src="${item.icon}" alt="${item.name}" loading="lazy" onerror="this.style.display='none'">` : ''}
            ${item.name}
          </span>
        `).join('')}
      </div>
    </div>
  `).join('');
}

// =============================================================
// RENDER: Projects Section
// =============================================================
function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = CONTENT.projects.map((p, i) => {
    const githubBtn = p.github
      ? `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn-sm btn-ghost" onclick="event.stopPropagation()">↗ GitHub</a>`
      : `<span class="btn btn-sm btn-ghost disabled" data-tooltip="Link coming soon" onclick="event.stopPropagation()">↗ GitHub</span>`;

    const demoBtn = p.demo
      ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-sm btn-primary" onclick="event.stopPropagation()">▶ Live Demo</a>`
      : `<span class="btn btn-sm btn-primary disabled" data-tooltip="Demo coming soon" onclick="event.stopPropagation()">▶ Live Demo</span>`;

    return `
      <div class="project-card" data-aos="fade-up" data-aos-delay="${i * 100}" data-project-id="${p.id}" role="button" tabindex="0" aria-label="View details for ${p.title}">
        <div class="project-card__header">
          <h3 class="project-card__title">${p.title}</h3>
          <span class="status-badge status-badge--${p.status}">${p.statusLabel}</span>
        </div>
        <p class="project-card__desc">${p.short}</p>
        <div class="project-card__tech">
          ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        <div class="project-card__actions">
          ${githubBtn}
          ${demoBtn}
        </div>
        <p class="project-card__hint">Click card for details →</p>
      </div>
    `;
  }).join('');

  // Keyboard accessibility
  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openModal(parseInt(card.dataset.projectId));
    });
    card.addEventListener('click', () => openModal(parseInt(card.dataset.projectId)));
  });
}

// =============================================================
// RENDER: Achievements & Experience
// =============================================================
function renderAchievements() {
  const list = document.getElementById('achievementsList');
  if (!list) return;

  list.innerHTML = CONTENT.achievements.map((a, i) => {
    let dotClass = 'timeline-dot--mention';
    let dotLabel = 'HM';
    if (a.place === 1)  { dotClass = 'timeline-dot--gold';   dotLabel = '1st'; }
    if (a.place === 2)  { dotClass = 'timeline-dot--silver'; dotLabel = '2nd'; }

    return `
      <div class="timeline-item" data-aos="fade-right" data-aos-delay="${i * 80}">
        <div class="timeline-line"></div>
        <div class="timeline-dot ${dotClass}">${dotLabel}</div>
        <div class="timeline-body">
          <div class="timeline-title">${a.title}</div>
          <div class="timeline-event">${a.event}</div>
          <div class="timeline-year">${a.year}</div>
        </div>
      </div>
    `;
  }).join('');
}

function renderExperience() {
  const list = document.getElementById('experienceList');
  if (!list) return;

  list.innerHTML = CONTENT.experience.map((e, i) => `
    <div class="exp-card" data-aos="fade-left" data-aos-delay="${i * 100}">
      <div class="exp-role">${e.role}</div>
      <div class="exp-org">${e.org}</div>
      <div class="exp-desc">${e.desc}</div>
    </div>
  `).join('');
}

// =============================================================
// RENDER: Contact Section
// =============================================================
function renderContact() {
  const headline = document.getElementById('contactHeadline');
  const sub = document.getElementById('contactSub');
  const grid = document.getElementById('contactGrid');
  if (!headline || !sub || !grid) return;

  headline.innerHTML = CONTENT.contact.headline.replace(
    /(Together)/,
    '<span>$1</span>'
  );
  sub.textContent = CONTENT.contact.sub;

  // Inline SVG paths for brand icons (so currentColor works)
  const svgPaths = {
    email: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></svg>`,
    whatsapp: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
    instagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
    linkedin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`
  };

  // Brand colors per platform
  const iconColors = {
    email:     '#6366F1',
    whatsapp:  '#25D366',
    instagram: '#E1306C',
    linkedin:  '#0A66C2'
  };

  grid.innerHTML = CONTENT.contact.items.map((item, i) => {
    const isDisabled = !item.href;
    const tag = isDisabled ? 'div' : 'a';
    const hrefAttr = item.href ? `href="${item.href}" target="_blank" rel="noopener"` : '';
    const disabledClass = isDisabled ? 'contact-card--disabled' : '';
    const copyAttr = item.type === 'email' ? `data-email="${item.value}"` : '';
    const color = iconColors[item.type] || 'var(--primary)';

    return `
      <${tag} class="contact-card ${disabledClass}" ${hrefAttr} ${copyAttr}
        data-aos="fade-up" data-aos-delay="${i * 80}"
        ${item.type === 'email' ? 'id="emailCard"' : ''}
        ${isDisabled ? 'aria-disabled="true"' : ''}
      >
        <div class="contact-card__icon" style="color:${color}; border-color: ${color}33; background: ${color}18;">
          ${svgPaths[item.type] || ''}
        </div>
        <div class="contact-card__label">${item.label}</div>
        <div class="contact-card__value">${item.value}</div>
      </${tag}>
    `;
  }).join('');
}

// =============================================================
// NAVBAR: scroll + hamburger + active link
// =============================================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Scroll frosted glass
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Hamburger
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Active section highlight
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}

// =============================================================
// PARTICLES
// =============================================================
function initParticles() {
  if (typeof tsParticles === 'undefined') return;

  tsParticles.load('particles-js', {
    fpsLimit: 60,
    particles: {
      number: { value: 50, density: { enable: true, value_area: 800 } },
      color: { value: ['#6366F1', '#06B6D4', '#818CF8'] },
      shape: { type: 'circle' },
      opacity: { value: 0.35, random: true, animation: { enable: true, speed: 0.8, minimumValue: 0.1, sync: false } },
      size: { value: 2, random: true },
      links: {
        enable: true,
        distance: 140,
        color: '#6366F1',
        opacity: 0.18,
        width: 1
      },
      move: {
        enable: true,
        speed: 0.6,
        direction: 'none',
        random: true,
        straight: false,
        outModes: { default: 'out' }
      }
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'grab' },
        resize: true
      },
      modes: {
        grab: { distance: 140, links: { opacity: 0.4 } }
      }
    },
    detectRetina: true
  });
}

// =============================================================
// AOS
// =============================================================
function initAOS() {
  if (typeof AOS === 'undefined') return;
  AOS.init({
    duration: 650,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80
  });
}

// =============================================================
// MODAL
// =============================================================
function initModal() {
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
  closeBtn.addEventListener('click', closeModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

function openModal(projectId) {
  const project = CONTENT.projects.find(p => p.id === projectId);
  if (!project) return;

  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');

  const githubBtn = project.github
    ? `<a href="${project.github}" target="_blank" rel="noopener" class="btn btn-ghost">↗ GitHub</a>`
    : `<span class="btn btn-ghost disabled" data-tooltip="Link coming soon">↗ GitHub</span>`;

  const demoBtn = project.demo
    ? `<a href="${project.demo}" target="_blank" rel="noopener" class="btn btn-primary">▶ Live Demo</a>`
    : `<span class="btn btn-primary disabled" data-tooltip="Demo coming soon">▶ Live Demo</span>`;

  content.innerHTML = `
    <h2 class="modal__title" id="modalTitle">${project.title}</h2>
    <div class="modal__status">
      <span class="status-badge status-badge--${project.status}">${project.statusLabel}</span>
    </div>
    <div class="modal__section">
      <div class="modal__section-label">Overview</div>
      <p>${project.overview}</p>
    </div>
    <div class="modal__section">
      <div class="modal__section-label">The Problem</div>
      <p>${project.problem}</p>
    </div>
    <div class="modal__section">
      <div class="modal__section-label">Approach</div>
      <p>${project.approach}</p>
    </div>
    <div class="modal__section">
      <div class="modal__section-label">Tech Stack</div>
      <div class="modal__tech">
        ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
      </div>
    </div>
    <div class="modal__section">
      <div class="modal__section-label">Future Improvements</div>
      <p>${project.future}</p>
    </div>
    <div class="modal__actions">
      ${githubBtn}
      ${demoBtn}
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// =============================================================
// TOAST
// =============================================================
function initToast() {
  const emailCard = document.getElementById('emailCard');
  if (!emailCard) return;

  emailCard.addEventListener('click', e => {
    e.preventDefault();
    const email = emailCard.dataset.email;
    if (!email) return;

    navigator.clipboard.writeText(email)
      .then(() => showToast('Email copied to clipboard!'))
      .catch(() => {
        window.location.href = `mailto:${email}`;
      });
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// =============================================================
// FOOTER YEAR
// =============================================================
function updateFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = `© ${new Date().getFullYear()} Ihsan Anshary`;
}
