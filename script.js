/* ═══════════════════════════════════════════════════════════
   MASHFI.TECH - SCRIPT.JS
   Fast, Accessible Portfolio Interactions
═══════════════════════════════════════════════════════════ */

'use strict';

const PROJECTS = [
  {
    title: 'ScheduleCraft AI',
    tags: ['Web App', 'AI'],
    desc: 'An AI-powered academic scheduling platform designed to help university students quickly generate conflict-free, printable weekly class timetables with automatic conflict detection and course color coding.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js'],
    challenges: [
      'Automated conflict detection and timetable optimization across course schedules',
      'Built printable, responsive weekly grid views with course legends and room details',
      'Structured Express.js backend service with CORS, Helmet, and Morgan middleware',
      'Deployed live production build on Vercel',
    ],
    gh: 'https://github.com/Mashfi19/ScheduleCraft-AI',
    live: 'https://schedulecraft-ai.vercel.app/',
    liveLabel: 'Live Demo',
    thumb: 'assets/projects/schedulecraft.webp',
  },
  {
    title: 'OpportunityHub',
    tags: ['Web App'],
    desc: 'A student-focused web application organizing internships, scholarships, hackathons, workshops, and competitions in one clean, searchable place.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
    challenges: [
      'Implemented category browsing, search, and filtering across opportunity types',
      'Built reusable App Router layouts, custom hooks, and responsive components',
      'Focused on fast navigation and clear opportunity detail views',
      'Deployed live production build on Vercel',
    ],
    gh: 'https://github.com/Mashfi19/OpportunityHub',
    live: 'https://opportunityhub-three.vercel.app/',
    liveLabel: 'Live Demo',
    thumb: 'assets/projects/opportunityhub.webp',
  },
  {
    title: 'PropManage',
    tags: ['Full Stack', 'Web Technologies'],
    desc: 'A PHP and MySQL property management web application featuring property listings, booking and rent requests, maintenance tracking, and separate dashboards for tenants, landlords, and administrators.',
    stack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Figma'],
    challenges: [
      'Designed UI/UX system in Figma before implementing responsive frontend views',
      'Built separate role-based portals for tenants, landlords, and administrators',
      'Implemented authentication flows including registration, login, and password recovery',
      'Integrated MySQL persistence for properties, bookings, payments, and maintenance',
    ],
    gh: 'https://github.com/Mashfi19/PropManage',
    live: 'https://www.figma.com/design/dSEydGPVjJsU5xm0P44zPO/Home-Rental-Website?node-id=0-1&p=f',
    liveLabel: 'Figma Design',
    thumb: 'assets/projects/propmanage.webp',
  },
  {
    title: 'ChargeMate',
    tags: ['Web App', 'UI/UX'],
    desc: 'An electric vehicle charging platform UI uniting interactive charging station mapping, smart charging scheduling, vehicle garage management, digital wallet UI, and live charging telemetry views.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    challenges: [
      'Engineered an interactive station map with city support, speed, and pricing details',
      'Designed a telemetry dashboard tracking battery monitoring, energy usage, and sessions',
      'Built hardware showcase, product customization, and vehicle garage views in Vanilla JS',
      'Prioritized responsive layout and accessible UI interactions',
      'Published live via GitHub Pages',
    ],
    gh: 'https://github.com/Mashfi19/ChargeMate',
    live: 'https://mashfi19.github.io/ChargeMate/',
    liveLabel: 'Live Demo',
    thumb: 'assets/projects/chargemate.webp',
  },
  {
    title: 'Home Rental Management System',
    tags: ['Desktop', 'AIUB OOP II'],
    desc: 'A desktop application built for the Object-Oriented Programming II (C#) course at AIUB, bringing landlords, tenants, managers, and administrators together for property rentals, bookings, payments, and maintenance.',
    stack: ['C#', '.NET Framework', 'Windows Forms', 'SQL Server', 'ADO.NET'],
    challenges: [
      'Implemented role-based access control across Admin, Landlord, Tenant, and Manager roles',
      'Built property listing, booking request, and rental payment workflows',
      'Integrated SQL Server persistence via ADO.NET',
      'Designed clean Windows Forms dashboards to replace manual recordkeeping',
    ],
    gh: 'https://github.com/Mashfi19/Home-Rental-Management-System',
    live: '',
    liveLabel: '',
    thumb: 'assets/projects/home-rental.webp',
  },
  {
    title: 'TripVisor',
    tags: ['Desktop', 'OOP II'],
    desc: 'A desktop Travel Agency Management System built with C# Windows Forms, MetroModernUI, and SQL Server enabling customers to browse packages and book hotels while admins manage destinations and bookings.',
    stack: ['C#', '.NET Framework', 'Windows Forms', 'SQL Server', 'MetroModernUI'],
    challenges: [
      'Built separate workflows for Owner, Manager, Employee, and Customer roles',
      'Implemented package exploration, hotel booking, payment management, and booking history',
      'Designed modern desktop interfaces using MetroModernUI controls',
      'Integrated centralized SQL Server database storage for agencies and customers',
    ],
    gh: 'https://github.com/Mashfi19/TripVisor',
    live: '',
    liveLabel: '',
    thumb: 'assets/projects/tripvisor.webp',
  },
  {
    title: "Jashore to Cox's Bazar Tour",
    tags: ['C++', 'Computer Graphics'],
    desc: "A 2D Computer Graphics course project built with C++, OpenGL, and GLUT/FreeGLUT presenting an animated tour story across three scenes with moving trains, birds, campfire controls, and looping WAV audio.",
    stack: ['C++', 'OpenGL', 'GLUT / FreeGLUT', 'WinMM Audio'],
    challenges: [
      'Crafted three distinct 2D scenes (meetup, train arrival, campfire) with OpenGL primitives',
      'Animated train arrival sequences, passenger/door motion, and flying birds',
      'Added keyboard scene switching and mouse-driven campfire interaction',
      'Integrated looping background WAV audio via Windows multimedia APIs',
    ],
    gh: 'https://github.com/Mashfi19/Jashore-to-Coxs-Bazar-Tour',
    live: '',
    liveLabel: '',
    thumb: 'assets/projects/coxs-bazar-tour.webp',
  },
  {
    title: 'Personal Portfolio (Mashfi.Tech)',
    tags: ['Web App', 'Portfolio'],
    desc: 'Personal developer portfolio website engineered for fast loading, clean accessibility, cached live GitHub metrics, and dark/light theming.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub API', 'SessionStorage'],
    challenges: [
      'Eliminated render-blocking icon fonts and optimized portrait and avatar image payloads',
      'Integrated sessionStorage-cached GitHub repository and language statistics',
      'Built keyboard-accessible modals, theme persistence, and reflowing category filters',
      'Published live via GitHub Pages',
    ],
    gh: 'https://github.com/Mashfi19/Portfolio',
    live: 'https://mashfi19.github.io/Portfolio/',
    liveLabel: 'Live Demo',
    thumb: 'assets/projects/portfolio.webp',
  },
];

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─── Toast Helper ─── */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ─── Theme Toggle ─── */
(function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  function syncThemeColor(theme) {
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#f8fafc' : '#090d16');
  }
  const saved = localStorage.getItem('mashfi_theme');
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
    syncThemeColor(saved);
  }
  btn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('mashfi_theme', next);
    syncThemeColor(next);
  });
})();

/* ─── Navbar & Scroll Spy (Passive + IntersectionObserver) ─── */
(function initNavigation() {
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  let ticking = false;
  let wasScrolled = false;
  let wasTopShown = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const scrolled = y > 24;
      const topShown = y > 420;
      if (scrolled !== wasScrolled) {
        wasScrolled = scrolled;
        navbar?.classList.toggle('scrolled', scrolled);
      }
      if (topShown !== wasTopShown) {
        wasTopShown = topShown;
        backToTop?.classList.toggle('show', topShown);
      }
      ticking = false;
    });
  }, { passive: true });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
  });

  function closeMenu() {
    toggle?.classList.remove('open');
    navLinks?.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  }

  toggle?.addEventListener('click', () => {
    const open = navLinks?.classList.toggle('open');
    toggle.classList.toggle('open', Boolean(open));
    toggle.setAttribute('aria-expanded', String(Boolean(open)));
  });

  links.forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks?.classList.contains('open')) closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 720 && navLinks?.classList.contains('open')) closeMenu();
  }, { passive: true });

  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((l) => {
          l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach((s) => spy.observe(s));
  }
})();

/* ─── Subtle Role Rotation (Verified Tracks) ─── */
(function initRoleRotation() {
  const el = document.getElementById('roleDynamic');
  if (!el || REDUCED_MOTION) return;
  const focuses = ['Python, R & SQL', 'Data Analytics', 'Next.js & TypeScript', 'PHP, MySQL & C#'];
  let idx = 0;

  setInterval(() => {
    if (document.hidden) return;
    el.style.opacity = '0';
    setTimeout(() => {
      idx = (idx + 1) % focuses.length;
      el.textContent = focuses[idx];
      el.style.opacity = '1';
    }, 200);
  }, 3200);
})();

/* ─── Filter Helper (Skills & Projects) ─── */
function initFilterGroup(buttonAttr, itemSelector, itemAttr) {
  const buttons = document.querySelectorAll(`[${buttonAttr}]`);
  const items = document.querySelectorAll(itemSelector);
  if (!buttons.length || !items.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute(buttonAttr);
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      items.forEach((item) => {
        const match = value === 'all' || item.getAttribute(itemAttr) === value;
        item.hidden = !match;
      });
    });
  });
}

initFilterGroup('data-skill-filter', '.skill-card', 'data-skill-cat');
initFilterGroup('data-project-filter', '.project-card', 'data-cat');

/* ─── GitHub API (Lazy + Cached in sessionStorage + Safe DOM) ─── */
(function initGitHub() {
  const USER = 'Mashfi19';
  const CACHE_KEY = 'mashfi_gh_cache_v2';
  const CACHE_TTL_MS = 10 * 60 * 1000;
  const LANG_COLORS = {
    JavaScript: '#f7df1e',
    HTML: '#e34f26',
    CSS: '#264de4',
    'C++': '#f34b7d',
    'C#': '#178600',
    PHP: '#777bb4',
    TypeScript: '#3178c6',
    Python: '#3572a5',
    R: '#198ce7',
  };

  function renderGitHub(user, repos) {
    document.getElementById('ghName').textContent = user.name || 'Mashfi Rahman';
    document.getElementById('ghBio').textContent = user.bio || 'BSc in CSE || AIUB';
    document.getElementById('ghRepos').textContent = user.public_repos ?? '14';
    document.getElementById('ghFollowers').textContent = user.followers ?? '7';
    document.getElementById('ghFollowing').textContent = user.following ?? '6';

    const stars = Array.isArray(repos)
      ? repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
      : 0;
    document.getElementById('ghStars').textContent = String(stars);

    const reposGrid = document.getElementById('githubRepos');
    reposGrid.textContent = '';

    if (!Array.isArray(repos) || repos.length === 0) {
      const msg = document.createElement('p');
      msg.style.color = 'var(--text-muted)';
      msg.textContent = 'No public repositories found.';
      reposGrid.appendChild(msg);
      return;
    }

    repos.slice(0, 6).forEach((r) => {
      const card = document.createElement('a');
      card.href = r.html_url;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      card.className = 'gh-repo-card';

      const name = document.createElement('div');
      name.className = 'gh-repo-name';
      name.textContent = r.name;

      const desc = document.createElement('div');
      desc.className = 'gh-repo-desc';
      desc.textContent = r.description || 'Repository on GitHub.';

      const meta = document.createElement('div');
      meta.className = 'gh-repo-meta';

      const langSpan = document.createElement('span');
      const dot = document.createElement('span');
      dot.className = 'gh-lang-dot';
      dot.style.background = LANG_COLORS[r.language] || 'var(--accent)';
      langSpan.appendChild(dot);
      langSpan.appendChild(document.createTextNode(r.language || 'Repository'));

      const starsSpan = document.createElement('span');
      starsSpan.textContent = `★ ${r.stargazers_count || 0}`;

      const forksSpan = document.createElement('span');
      forksSpan.textContent = `⑂ ${r.forks_count || 0}`;

      meta.append(langSpan, starsSpan, forksSpan);
      card.append(name, desc, meta);
      reposGrid.appendChild(card);
    });

    const langMap = {};
    repos.forEach((r) => {
      if (r.language) langMap[r.language] = (langMap[r.language] || 0) + 1;
    });
    const total = Object.values(langMap).reduce((a, b) => a + b, 0);
    const sorted = Object.entries(langMap).sort((a, b) => b[1] - a[1]).slice(0, 6);

    const langContainer = document.getElementById('githubLanguages');
    langContainer.textContent = '';

    sorted.forEach(([lang, count]) => {
      const pct = total ? ((count / total) * 100).toFixed(1) : '0.0';
      const row = document.createElement('div');
      row.className = 'gh-lang-row';

      const nameEl = document.createElement('span');
      nameEl.className = 'gh-lang-name';
      nameEl.textContent = lang;

      const track = document.createElement('div');
      track.className = 'gh-lang-track';
      const fill = document.createElement('div');
      fill.className = 'gh-lang-fill';
      fill.style.width = `${pct}%`;
      fill.style.background = LANG_COLORS[lang] || 'var(--accent)';
      track.appendChild(fill);

      const pctEl = document.createElement('span');
      pctEl.className = 'gh-lang-pct';
      pctEl.textContent = `${pct}%`;

      row.append(nameEl, track, pctEl);
      langContainer.appendChild(row);
    });
  }

  async function loadGitHub() {
    try {
      const cachedRaw = sessionStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (Date.now() - cached.ts < CACHE_TTL_MS) {
          renderGitHub(cached.user, cached.repos);
          return;
        }
      }
    } catch (_) { /* ignore storage errors */ }

    try {
      const [userRes, repoRes] = await Promise.all([
        fetch(`https://api.github.com/users/${USER}`),
        fetch(`https://api.github.com/users/${USER}/repos?per_page=30&sort=updated`),
      ]);
      if (!userRes.ok || !repoRes.ok) throw new Error('GitHub API unavailable');
      const user = await userRes.json();
      const repos = await repoRes.json();
      renderGitHub(user, repos);
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), user, repos }));
      } catch (_) { /* ignore quota errors */ }
    } catch (_) {
      const reposGrid = document.getElementById('githubRepos');
      const langContainer = document.getElementById('githubLanguages');
      reposGrid.textContent = '';
      langContainer.textContent = '';

      const fallback = document.createElement('p');
      fallback.style.color = 'var(--text-muted)';
      fallback.style.fontSize = '0.9rem';
      fallback.appendChild(document.createTextNode('Live GitHub API limit reached. '));
      const link = document.createElement('a');
      link.href = `https://github.com/${USER}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.color = 'var(--accent)';
      link.textContent = 'View @Mashfi19 directly on GitHub →';
      fallback.appendChild(link);
      reposGrid.appendChild(fallback);
    }
  }

  const ghSection = document.getElementById('github');
  if ('IntersectionObserver' in window && ghSection) {
    const obs = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        obs.disconnect();
        loadGitHub();
      }
    }, { rootMargin: '250px 0px' });
    obs.observe(ghSection);
  } else {
    loadGitHub();
  }
})();

/* ─── Accessible Modal (Projects) & CV Feedback ─── */
(function initModals() {
  const projectModal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  let lastFocused = null;

  function openModal(modal) {
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn?.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    lastFocused?.focus();
  }

  function renderProjectModal(idx) {
    const p = PROJECTS[idx];
    if (!p || !modalBody) return;
    modalBody.textContent = '';

    let thumbWrap = null;
    if (p.thumb) {
      thumbWrap = document.createElement('div');
      thumbWrap.className = 'modal-thumb';
      const img = document.createElement('img');
      img.src = p.thumb;
      img.alt = `${p.title} preview`;
      img.width = 640;
      img.height = 360;
      img.decoding = 'async';
      thumbWrap.appendChild(img);
    }

    const tags = document.createElement('div');
    tags.className = 'tag-row';
    tags.style.marginBottom = '10px';
    p.tags.forEach((t) => {
      const s = document.createElement('span');
      s.textContent = t;
      tags.appendChild(s);
    });

    const title = document.createElement('h2');
    title.className = 'modal-title';
    title.id = 'modalTitle';
    title.textContent = p.title;

    const desc = document.createElement('p');
    desc.className = 'modal-desc';
    desc.textContent = p.desc;

    const stackHeading = document.createElement('h3');
    stackHeading.className = 'modal-subhead';
    stackHeading.textContent = 'Tech Stack';

    const stackRow = document.createElement('div');
    stackRow.className = 'tag-row';
    p.stack.forEach((s) => {
      const span = document.createElement('span');
      span.textContent = s;
      stackRow.appendChild(span);
    });

    const chHeading = document.createElement('h3');
    chHeading.className = 'modal-subhead';
    chHeading.textContent = 'Key Highlights';

    const chList = document.createElement('ul');
    chList.className = 'modal-list';
    p.challenges.forEach((c) => {
      const li = document.createElement('li');
      li.textContent = c;
      chList.appendChild(li);
    });

    const links = document.createElement('div');
    links.className = 'modal-links';

    const ghLink = document.createElement('a');
    ghLink.href = p.gh;
    ghLink.target = '_blank';
    ghLink.rel = 'noopener noreferrer';
    ghLink.className = 'btn btn-primary';
    ghLink.textContent = 'View on GitHub';
    links.appendChild(ghLink);

    if (p.live) {
      const liveLink = document.createElement('a');
      liveLink.href = p.live;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.className = 'btn btn-secondary';
      liveLink.textContent = p.liveLabel || 'Live Demo';
      links.appendChild(liveLink);
    }

    if (thumbWrap) {
      modalBody.append(thumbWrap, tags, title, desc, stackHeading, stackRow, chHeading, chList, links);
    } else {
      modalBody.append(tags, title, desc, stackHeading, stackRow, chHeading, chList, links);
    }
    openModal(projectModal);
  }

  document.querySelectorAll('.btn-project-detail').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderProjectModal(Number(btn.dataset.projectIdx));
    });
  });

  document.getElementById('downloadCvBtn')?.addEventListener('click', () => {
    showToast('Downloading Mashfi_Rahman_CV.pdf');
  });

  document.getElementById('modalClose')?.addEventListener('click', () => closeModal(projectModal));

  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeModal(projectModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(projectModal);
    }
  });
})();

/* ─── Fast Reveal + Counter Animations ─── */
(function initObservers() {
  const revealTargets = document.querySelectorAll(
    '.section-header, .skill-card, .service-card, .project-card, .gh-stat-card, .timeline-item'
  );

  if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  revealTargets.forEach((el) => el.classList.add('reveal'));

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

  revealTargets.forEach((el) => revealObs.observe(el));

  const counters = document.querySelectorAll('[data-counter]');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.counter);
      const suffix = el.dataset.suffix || '';
      const dur = 750;
      const start = performance.now();

      function tick(now) {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(eased * target)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach((el) => counterObs.observe(el));
})();

/* ─── Contact Actions (Copy Email + Mailto Form) ─── */
(function initContact() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied ${text}`);
      } catch (_) {
        showToast(text);
      }
    });
  });

  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const copyDraftBtn = document.getElementById('copyDraftBtn');

  function getFormData() {
    return {
      name: document.getElementById('formName')?.value.trim() || '',
      email: document.getElementById('formEmail')?.value.trim() || '',
      subject: document.getElementById('formSubject')?.value.trim() || '',
      message: document.getElementById('formMessage')?.value.trim() || '',
    };
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const { name, email, subject, message } = getFormData();
    const body = `From: ${name} (${email})\n\n${message}`;
    const mailto = `mailto:mashfiamio@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    if (feedback) {
      feedback.textContent = 'Opening your email app with the pre-filled message. You can also click "Copy Message" to paste it manually.';
      feedback.classList.add('show');
    }
  });

  copyDraftBtn?.addEventListener('click', async () => {
    const { name, email, subject, message } = getFormData();
    if (!subject && !message) {
      showToast('Enter a subject or message first');
      return;
    }
    const draft = `To: mashfiamio@gmail.com\nSubject: ${subject}\nFrom: ${name} <${email}>\n\n${message}`;
    try {
      await navigator.clipboard.writeText(draft);
      showToast('Message draft copied to clipboard');
    } catch (_) {
      showToast('Copy failed. Please copy manually.');
    }
  });
})();
