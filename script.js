(() => {
  'use strict';

  const config = window.PORTFOLIO_CONFIG || {};
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const projects = [
    {
      id: 'distributed-commerce', categories: ['backend', 'distributed'], label: 'Distributed systems', accent: '#69e6c4',
      title: 'Distributed E-Commerce Microservices',
      summary: 'Independent order, inventory, payment, shipping, and notification services coordinated through asynchronous events and Saga workflows.',
      tags: ['Java', 'Spring Boot', 'Kafka', 'Redis', 'Eureka', 'API Gateway'],
      nodes: ['Client', 'API Gateway', 'Order Service', 'Kafka + Services'],
      challenge: 'Coordinate a business transaction across independently deployable services without relying on one tightly coupled database transaction.',
      solution: 'Separated business capabilities into services, used Kafka events and Saga handlers to coordinate state changes, and modeled rollback behavior for failed order steps.',
      highlights: ['Independent service scalability', 'Event-driven Saga coordination', 'Automated rollback paths', 'Redis-backed response optimization'],
      role: 'Backend and system design', repoUrl: config.repositoryUrls?.['distributed-commerce'] || ''
    },
    {
      id: 'aws-commerce', categories: ['backend', 'cloud'], label: 'Cloud architecture', accent: '#78a6ff',
      title: 'Scalable AWS E-Commerce Platform',
      summary: 'A highly available cloud architecture designed around elastic compute, managed data, edge delivery, secure configuration, and automated releases.',
      tags: ['AWS', 'Docker', 'ECS', 'RDS', 'CloudFront', 'GitHub Actions'],
      nodes: ['Browser', 'CloudFront + ALB', 'ECS Auto Scaling', 'RDS Multi-AZ'],
      challenge: 'Keep application delivery responsive and recoverable as traffic changes while protecting application and database configuration.',
      solution: 'Combined VPC networking, EC2 Auto Scaling, load balancing, CloudFront, RDS Multi-AZ, IAM, Secrets Manager, containerized services, and automated delivery workflows.',
      highlights: ['Elastic application capacity', 'Multi-AZ data availability', 'Managed secrets and access control', 'Automated deployment workflow'],
      role: 'Cloud architecture and delivery', repoUrl: config.repositoryUrls?.['aws-commerce'] || ''
    },
    {
      id: 'parcel-lifecycle', categories: ['backend', 'frontend', 'distributed', 'cloud', 'fullstack'], label: 'Operational product', accent: '#cf8cff',
      title: 'Parcel Lifecycle Management',
      summary: 'A campus operations platform connecting barcode intake, status changes, staff workflows, notifications, and reporting for more than 5,000 students.',
      tags: ['Spring Boot', 'React', 'PostgreSQL', 'SNS', 'SQS', 'REST'],
      nodes: ['React Staff UI', 'Spring REST API', 'PostgreSQL', 'SNS + SQS'],
      challenge: 'Replace repetitive manual package logging and fragmented notifications across campus service locations.',
      solution: 'Built barcode-based REST APIs, PostgreSQL workflows, staff-facing React interfaces, and asynchronous arrival and reminder notifications.',
      highlights: ['5,000+ students supported', '~60% manual logging reduction', 'Barcode-driven status updates', 'Asynchronous notification workflows'],
      role: 'Full-stack software development', repoUrl: ''
    },
    {
      id: 'cabconnect', categories: ['backend', 'frontend', 'fullstack'], label: 'Full-stack application', accent: '#ffb86b',
      title: 'CabConnect Ride Management',
      summary: 'An API-driven ride-booking application for reservations, account management, authorization, and trip-status visibility.',
      tags: ['Next.js', 'React', 'Redux', 'Spring Boot', 'PostgreSQL', 'JWT'],
      nodes: ['Next.js + Redux', 'Spring REST API', 'JWT + RBAC', 'PostgreSQL'],
      challenge: 'Create a unified and responsive flow for ride reservations, profiles, trip tracking, and role-aware access.',
      solution: 'Connected a Next.js and Redux interface to secured Spring Boot APIs with JWT authentication, role-based controls, and PostgreSQL persistence.',
      highlights: ['Responsive booking workflow', 'Role-based authorization', 'Centralized state management', 'API-driven frontend architecture'],
      role: 'Full-stack development', repoUrl: config.repositoryUrls?.['cabconnect'] || ''
    }
  ];

  function applyConfig() {
    const email = config.email || 'prasanthgkumar432@gmail.com';
    $$('[data-email-link]').forEach(el => el.href = `mailto:${email}`);
    $$('[data-email-text]').forEach(el => { el.href = `mailto:${email}`; el.textContent = email; });
    $$('[data-linkedin-link]').forEach(el => el.href = config.linkedInUrl || 'https://www.linkedin.com/in/gpk432/');
    $$('[data-resume-link]').forEach(el => el.href = config.resumeUrl || 'assets/Prasanth_Ganapavarapu_Resume.pdf');
    $$('[data-github-link]').forEach(el => {
      if (config.githubUrl) el.href = config.githubUrl;
      else el.hidden = true;
    });
  }

  function initTheme() {
    const root = document.documentElement;
    const saved = localStorage.getItem('pg-portfolio-theme');
    const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    root.dataset.theme = saved || preferred;
    $('.theme-toggle')?.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('pg-portfolio-theme', root.dataset.theme);
      drawNetwork();
    });
  }

  function initNavigation() {
    const header = $('.site-header');
    const toggle = $('.nav-toggle');
    const links = $('#nav-links');
    const progress = $('.scroll-progress span');
    const sections = $$('main section[id]');
    const navAnchors = $$('.nav-links a');

    const onScroll = () => {
      header?.classList.toggle('scrolled', window.scrollY > 18);
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
      let active = '';
      sections.forEach(section => { if (scrollY >= section.offsetTop - 170) active = section.id; });
      navAnchors.forEach(a => a.classList.toggle('active', a.hash === `#${active}`));
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });

    toggle?.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    navAnchors.forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    }));
  }

  function initRevealAndCounters() {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      $$('.reveal').forEach(el => el.classList.add('visible'));
      $$('[data-count]').forEach(el => el.textContent = `${el.dataset.count}${el.dataset.suffix || ''}`);
      return;
    }
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: .12 });
    $$('.reveal').forEach(el => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const duration = 1050;
      const start = performance.now();
      const tick = now => {
        const p = Math.min((now - start) / duration, 1);
        const value = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = `${value.toLocaleString()}${el.dataset.suffix || ''}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    }), { threshold: .7 });
    $$('[data-count]').forEach(el => counterObserver.observe(el));
  }

  function initTyping() {
    const el = $('#typed-role');
    if (!el || reducedMotion) return;
    const roles = ['distributed systems', 'cloud-native services', 'full-stack products', 'reliable APIs'];
    let role = 0, index = roles[0].length, deleting = true;
    const loop = () => {
      const word = roles[role];
      index += deleting ? -1 : 1;
      el.textContent = word.slice(0, index);
      let delay = deleting ? 42 : 72;
      if (!deleting && index === word.length) { deleting = true; delay = 1450; }
      if (deleting && index === 0) { deleting = false; role = (role + 1) % roles.length; delay = 280; }
      setTimeout(loop, delay);
    };
    setTimeout(loop, 1200);
  }

  let networkState = null;
  function drawNetwork() {
    const canvas = $('#network-canvas');
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    canvas.style.width = `${innerWidth}px`; canvas.style.height = `${innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const css = getComputedStyle(document.documentElement);
    const color = css.getPropertyValue('--muted-2').trim();
    const accent = css.getPropertyValue('--accent').trim();
    const count = Math.min(55, Math.floor(innerWidth / 24));
    const points = Array.from({ length: count }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - .5) * .15, vy: (Math.random() - .5) * .15 }));
    networkState = { ctx, points, color, accent, canvas };
  }
  function animateNetwork() {
    if (!networkState || reducedMotion) return;
    const { ctx, points, color, accent } = networkState;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    points.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > innerWidth) p.vx *= -1;
      if (p.y < 0 || p.y > innerHeight) p.vy *= -1;
      ctx.fillStyle = i % 8 === 0 ? accent : color;
      ctx.globalAlpha = i % 8 === 0 ? .45 : .22;
      ctx.beginPath(); ctx.arc(p.x, p.y, i % 8 === 0 ? 1.8 : 1.1, 0, Math.PI * 2); ctx.fill();
      for (let j = i + 1; j < points.length; j++) {
        const q = points[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
        if (d < 125) {
          ctx.strokeStyle = color; ctx.globalAlpha = (1 - d / 125) * .11; ctx.lineWidth = .7;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(animateNetwork);
  }

  async function initVideo() {
    const section = $('#introduction');
    const container = $('#intro-video-container');
    if (!section || !container) return;
    let url = (config.introVideoUrl || '').trim();
    if (!url && location.protocol !== 'file:') {
      try {
        const response = await fetch('assets/introduction.mp4', { method: 'HEAD', cache: 'no-store' });
        if (response.ok) url = 'assets/introduction.mp4';
      } catch (_) { /* section remains hidden */ }
    }
    if (!url) return;
    const isYouTube = /youtu\.be|youtube\.com/.test(url);
    const isVimeo = /vimeo\.com/.test(url);
    if (isYouTube || isVimeo) {
      let embed = url;
      if (isYouTube) {
        const match = url.match(/(?:v=|youtu\.be\/)([\w-]{6,})/);
        if (match) embed = `https://www.youtube-nocookie.com/embed/${match[1]}`;
      } else {
        const match = url.match(/vimeo\.com\/(\d+)/);
        if (match) embed = `https://player.vimeo.com/video/${match[1]}`;
      }
      container.innerHTML = `<iframe src="${embed}" title="Introduction video by Prasanth Ganapavarapu" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      const poster = config.introVideoPoster ? ` poster="${config.introVideoPoster}"` : '';
      container.innerHTML = `<video controls preload="metadata" playsinline${poster}><source src="${url}">Your browser does not support HTML video.</video>`;
    }
    section.hidden = false;
    requestAnimationFrame(() => $$('.reveal', section).forEach(el => el.classList.add('visible')));
  }


  function initExperience() {
    $$('.experience-tab').forEach(tab => tab.addEventListener('click', () => {
      const id = tab.dataset.experience;
      $$('.experience-tab').forEach(t => { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
      $$('.experience-panel').forEach(panel => { const active = panel.dataset.panel === id; panel.hidden = !active; panel.classList.toggle('active', active); });
    }));
  }

  function projectVisual(project, large = false) {
    return `<div class="${large ? 'dialog-architecture' : 'project-visual'}" style="--project-accent:${project.accent}">
      ${project.nodes.map(n => `<span class="arch-node">${n}</span>`).join('')}
      <i class="arch-line a"></i><i class="arch-line b"></i><i class="arch-line c"></i><i class="arch-line d"></i>
    </div>`;
  }

  function renderProjects() {
    const grid = $('#project-grid');
    if (!grid) return;
    grid.innerHTML = projects.map(project => `<article class="project-card reveal" tabindex="0" role="button" aria-label="View details for ${project.title}" data-project="${project.id}" data-categories="${project.categories.join(' ')}" style="--project-accent:${project.accent}">
      <div class="project-topline"><span class="project-category">${project.label}</span></div>
      <h3>${project.title}</h3><p>${project.summary}</p>${projectVisual(project)}
      <div class="project-footer"><div class="project-tags">${project.tags.slice(0, 4).map(tag => `<span>${tag}</span>`).join('')}</div><span class="project-open"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></div>
    </article>`).join('');
    $$('.project-card', grid).forEach(card => {
      card.addEventListener('click', () => openProject(card.dataset.project));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(card.dataset.project); } });
    });
    if (reducedMotion) $$('.reveal', grid).forEach(el => el.classList.add('visible'));
    else {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .1 });
      $$('.reveal', grid).forEach(el => observer.observe(el));
    }
  }

  function openProject(id) {
    const project = projects.find(p => p.id === id);
    const dialog = $('#project-dialog');
    if (!project || !dialog) return;
    const repositoryAction = project.repoUrl
      ? `<a class="repository-button" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">View source on GitHub <span>↗</span></a>`
      : '';
    $('#project-dialog-content').innerHTML = `<div class="dialog-hero" style="--dialog-accent:${project.accent}"><p class="eyebrow">${project.label}</p><h2>${project.title}</h2><p>${project.summary}</p><div class="project-tags">${project.tags.map(t => `<span>${t}</span>`).join('')}</div>${repositoryAction}</div>
      <div class="dialog-body"><div><h3>Engineering challenge</h3><p>${project.challenge}</p><h3>Approach</h3><p>${project.solution}</p><p class="architecture-note">Simplified architecture showing the main request and data flow.</p>${projectVisual(project, true)}</div><aside><h3>Selected highlights</h3><ul>${project.highlights.map(h => `<li>${h}</li>`).join('')}</ul><div class="dialog-fact"><strong>Primary contribution</strong><span>${project.role}</span></div></aside></div>`;
    dialog.showModal();
  }

  function initProjectControls() {
    $$('.filter-button').forEach(button => button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      $$('.filter-button').forEach(b => b.classList.toggle('active', b === button));
      $$('.project-card').forEach(card => {
        const categories = (card.dataset.categories || '').split(/\s+/).filter(Boolean);
        card.hidden = filter !== 'all' && !categories.includes(filter);
      });
    }));
    $('.dialog-close')?.addEventListener('click', () => $('#project-dialog').close());
    $('#project-dialog')?.addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
  }

  function initSkills() {
    $$('.skill-item button').forEach(button => button.addEventListener('click', () => {
      const item = button.closest('.skill-item');
      const open = !item.classList.contains('open');
      $$('.skill-item').forEach(other => { other.classList.remove('open'); $('button', other).setAttribute('aria-expanded', 'false'); });
      if (open) { item.classList.add('open'); button.setAttribute('aria-expanded', 'true'); }
    }));
  }

  const chatIntents = [
    {
      id: 'intro',
      patterns: [/\b(who are you|tell me about yourself|introduce yourself|profile|summary)\b/],
      answer: () => 'Hi, I’m <strong>Prasanth</strong>—a software engineer focused on Java, Spring Boot, distributed systems, AWS, and full-stack product development. I enjoy taking a feature from an unclear workflow to a reliable service and a polished user experience. <a class="chat-link" href="#about">See how I work →</a>'
    },
    {
      id: 'projects',
      patterns: [/\b(project|projects|built|build|portfolio)\b/],
      answer: () => 'I’ve built a <strong>distributed e-commerce platform</strong>, a scalable AWS deployment architecture, a parcel lifecycle product used in campus operations, and CabConnect, a full-stack ride-management application. Each project page explains the engineering challenge, architecture, and my contribution. <a class="chat-link" href="#projects">Explore the projects →</a>'
    },
    {
      id: 'frontend',
      patterns: [/\b(frontend|ui|ux|react|nextjs|typescript|javascript|redux|tailwind|css|responsive|accessibility|fullstack)\b/],
      answer: () => 'Yes—I work beyond the API layer. My frontend stack includes <strong>React, Next.js, TypeScript, JavaScript, Redux Toolkit, Tailwind CSS, Material UI, HTML, and CSS</strong>. I’ve built staff-facing workflows, booking interfaces, responsive layouts, state-managed experiences, accessible dialogs, filters, theme controls, and the interactive behavior on this portfolio. <a class="chat-link" href="#skills">View my frontend and full-stack skills →</a>'
    },
    {
      id: 'backend',
      patterns: [/\b(backend|java|spring|springboot|api|apis|microservice|microservices|hibernate|jpa|security|oauth|jwt|database|postgresql|mysql|nosql)\b/],
      answer: () => 'My strongest backend work is in <strong>Java and Spring Boot</strong>: REST APIs, Spring Security, OAuth2/JWT, JPA/Hibernate, PostgreSQL, Kafka, Redis, and automated testing. I’ve worked on transaction-heavy services, asynchronous communication, database tuning, and secure role-based access. <a class="chat-link" href="#experience">See my backend experience →</a>'
    },
    {
      id: 'distributed',
      patterns: [/\b(distributed|kafka|event|events|saga|asynchronous|async|sns|sqs|redis|queue|messaging|fault tolerant|resilient)\b/],
      answer: () => 'My distributed-systems experience includes <strong>Kafka event flows, Saga-style coordination, SNS/SQS messaging, Redis caching, asynchronous processing, retries, and failure-aware service integration</strong>. I focus on keeping services independently deployable while making cross-service workflows observable and recoverable.'
    },
    {
      id: 'cloud',
      patterns: [/\b(aws|cloud|devops|docker|kubernetes|ecs|eks|lambda|rds|dynamodb|cloudwatch|iam|ci cd|deployment|deploy)\b/],
      answer: () => 'I’ve worked with <strong>AWS EC2, ECS, EKS, Lambda, S3, RDS, DynamoDB, CloudFront, CloudWatch, IAM, Docker, Kubernetes, GitHub Actions, and CI/CD</strong>. My cloud work covers containerized delivery, managed data, access control, monitoring, and scalable deployment patterns.'
    },
    {
      id: 'epam',
      patterns: [/\b(epam|professional experience|job experience|work experience)\b/],
      answer: () => 'At <strong>EPAM Systems</strong>, I developed Java and Spring Boot services, REST APIs, PostgreSQL integrations, Kafka-based communication, AWS deployments, security controls, and automated test suites. I also participated in reviews, releases, defect resolution, and cross-functional delivery. <a class="chat-link" href="#experience">Open the experience timeline →</a>'
    },
    {
      id: 'buffalo',
      patterns: [/\b(university at buffalo|ub|parcel|campus|student assistant)\b/],
      answer: () => 'At the <strong>University at Buffalo</strong>, I worked on parcel-lifecycle software for campus operations. I built Spring Boot and PostgreSQL workflows, barcode-based APIs, React interfaces, and SNS/SQS notifications while collaborating directly with operations stakeholders.'
    },
    {
      id: 'impact',
      patterns: [/\b(impact|metric|metrics|result|results|performance|scale|outcome|outcomes|achievement|achievements)\b/],
      answer: () => 'My resume includes measured outcomes such as supporting <strong>5,000+ students</strong>, reducing manual package logging, improving transaction performance and peak throughput, expanding regression coverage, and contributing to high service availability. I keep those figures only where I can explain the baseline and how the result was measured.'
    },
    {
      id: 'education',
      patterns: [/\b(education|degree|masters|master s|gpa|cgpa|college|university|graduate|graduation)\b/],
      answer: () => 'I earned an <strong>M.S. in Computer Science and Engineering from the University at Buffalo with a 3.97/4.0 CGPA</strong>. I also hold a B.Tech in Information Technology with a 9.2/10 CGPA. <a class="chat-link" href="#education">View education →</a>'
    },
    {
      id: 'repository',
      patterns: [/\b(github|git hub|code|source|repository|repositories|repo|repos)\b/],
      answer: () => {
        const configured = Object.values(config.repositoryUrls || {}).some(Boolean);
        if (configured) return 'Public project repositories are linked directly from their project detail pages. Each link opens the relevant source code, README, setup instructions, and implementation history—not just a generic profile.';
        if (config.githubUrl) return 'My GitHub profile is available from the header. Project-specific repository buttons will also appear inside each project when those URLs are added.';
        return 'Project links appear only when a real public repository URL is configured. Until then, the site simply omits the button instead of displaying “planned,” an empty profile, or private employer code.';
      }
    },
    {
      id: 'contact',
      patterns: [/\b(contact|email|linkedin|hire|hiring|available|availability|relocate|location|reach)\b/],
      answer: () => `I’m ${config.availability || 'open to software engineering opportunities across the United States'}. You can email me at <strong>${config.email || 'prasanthgkumar432@gmail.com'}</strong> or connect with me on LinkedIn. <a class="chat-link" href="#contact">Open contact options →</a>`
    },
    {
      id: 'resume',
      patterns: [/\b(resume|résumé|cv|download)\b/],
      answer: () => 'You can open my ATS-friendly software engineering résumé from the <strong>View résumé</strong> button at the top of the page.'
    },
    {
      id: 'video',
      patterns: [/\b(video|introduction video|intro video|watch)\b/],
      answer: () => 'My introduction video section is conditional. It stays completely hidden until I add a video, then appears automatically without leaving an empty placeholder beforehand.'
    },
    {
      id: 'skills',
      patterns: [/\b(skill|skills|technology|technologies|stack|tool|tools)\b/],
      answer: () => 'My core stack covers <strong>Java, Spring Boot, REST APIs, Kafka, PostgreSQL, AWS, Docker, CI/CD, React, Next.js, TypeScript, Redux Toolkit, and automated testing</strong>. I use those tools together to build complete products rather than treating frontend, backend, and delivery as separate concerns. <a class="chat-link" href="#skills">Explore the full skill set →</a>'
    },
    {
      id: 'quality',
      patterns: [/\b(test|testing|junit|mockito|mockmvc|quality|monitoring|observability|troubleshooting|debugging)\b/],
      answer: () => 'I use <strong>JUnit, Mockito, MockMvc, integration testing, API testing, structured logging, CloudWatch, and production troubleshooting</strong> to catch problems early and make services easier to operate after release.'
    },
    {
      id: 'fit',
      patterns: [/\b(why hire|good fit|strength|strengths|what makes you|candidate|role fit|fit)\b/],
      answer: () => 'I bring a combination of <strong>backend depth, full-stack delivery, cloud experience, and production-minded problem solving</strong>. I can discuss an API, data model, asynchronous workflow, deployment path, test strategy, and user experience as parts of the same product—not isolated tasks.'
    }
  ];

  const suggestions = [
    'What have you built?',
    'Tell me about your frontend work',
    'What is your backend experience?',
    'How do you use AWS?',
    'Can I see your code?',
    'How can I contact you?'
  ];

  const chatStopWords = new Set([
    'a', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'but', 'by', 'can', 'could', 'did', 'do', 'does',
    'for', 'from', 'give', 'has', 'have', 'he', 'her', 'his', 'how', 'i', 'im', 'in', 'is', 'it', 'me',
    'my', 'of', 'on', 'or', 'please', 'she', 'show', 'so', 'tell', 'that', 'the', 'their', 'them', 'they',
    'this', 'to', 'us', 'was', 'we', 'were', 'what', 'when', 'where', 'which', 'who', 'why', 'with', 'would',
    'you', 'your'
  ]);

  const chatVocabulary = [
    'about', 'yourself', 'introduce', 'profile', 'summary', 'project', 'projects', 'built', 'build', 'portfolio',
    'application', 'applications', 'system', 'systems', 'front', 'end', 'back', 'full', 'stack', 'frontend', 'ui', 'ux', 'react', 'nextjs', 'typescript',
    'javascript', 'redux', 'tailwind', 'css', 'responsive', 'accessibility', 'fullstack', 'backend', 'java',
    'spring', 'springboot', 'api', 'apis', 'microservice', 'microservices', 'hibernate', 'jpa', 'security',
    'oauth', 'jwt', 'distributed', 'kafka', 'event', 'events', 'saga', 'asynchronous', 'async', 'sns', 'sqs',
    'redis', 'queue', 'messaging', 'fault', 'tolerant', 'resilient', 'aws', 'cloud', 'devops', 'docker',
    'kubernetes', 'ecs', 'eks', 'lambda', 'rds', 'dynamodb', 'cloudwatch', 'iam', 'deployment', 'deploy',
    'epam', 'professional', 'experience', 'job', 'work', 'university', 'buffalo', 'parcel', 'campus', 'student',
    'assistant', 'impact', 'metric', 'metrics', 'result', 'results', 'performance', 'scale', 'outcome', 'achievement',
    'education', 'degree', 'masters', 'gpa', 'cgpa', 'college', 'graduate', 'graduation', 'github', 'code', 'source',
    'repository', 'repositories', 'repo', 'contact', 'email', 'linkedin', 'hire', 'hiring', 'available',
    'availability', 'relocate', 'location', 'reach', 'resume', 'cv', 'download', 'video', 'introduction', 'watch',
    'strength', 'strengths', 'candidate', 'role', 'fit', 'testing', 'test', 'monitoring', 'database', 'postgresql',
    'mysql', 'nosql', 'dynamo', 'skills', 'technology', 'technologies', 'stack', 'tool', 'tools'
  ];

  function normalizeChatQuery(value) {
    return value
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[’']/g, '')
      .replace(/c\+\+/g, 'cplusplus')
      .replace(/c#/g, 'csharp')
      .replace(/[-_/]+/g, ' ')
      .replace(/[^a-z0-9+.#\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function editDistance(a, b) {
    const rows = a.length + 1;
    const cols = b.length + 1;
    const matrix = Array.from({ length: rows }, () => Array(cols).fill(0));
    for (let i = 0; i < rows; i++) matrix[i][0] = i;
    for (let j = 0; j < cols; j++) matrix[0][j] = j;
    for (let i = 1; i < rows; i++) {
      for (let j = 1; j < cols; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j - 1] + cost
        );
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          matrix[i][j] = Math.min(matrix[i][j], matrix[i - 2][j - 2] + cost);
        }
      }
    }
    return matrix[a.length][b.length];
  }

  function typoLimit(length) {
    if (length <= 4) return 1;
    if (length <= 8) return 2;
    return 3;
  }

  function correctChatToken(token) {
    if (token.length < 3 || /^\d+$/.test(token) || chatStopWords.has(token) || chatVocabulary.includes(token)) return token;
    let best = token;
    let bestDistance = Infinity;
    let bestPrefix = false;
    for (const candidate of chatVocabulary) {
      const limit = typoLimit(Math.max(token.length, candidate.length));
      if (Math.abs(token.length - candidate.length) > limit) continue;
      const distance = editDistance(token, candidate);
      if (distance > limit) continue;
      const prefix = token[0] === candidate[0];
      if (distance < bestDistance || (distance === bestDistance && prefix && !bestPrefix)) {
        best = candidate;
        bestDistance = distance;
        bestPrefix = prefix;
      }
    }
    return best;
  }

  function makeChatQueryVariants(value) {
    const normalized = normalizeChatQuery(value)
      .replace(/\bfront\s+end\b/g, 'frontend')
      .replace(/\bback\s+end\b/g, 'backend')
      .replace(/\bfull\s+stack\b/g, 'fullstack')
      .replace(/\bnext\s+js\b/g, 'nextjs')
      .replace(/\bspring\s+boot\b/g, 'springboot')
      .replace(/\blinked\s+in\b/g, 'linkedin')
      .replace(/\bci\s+cd\b/g, 'cicd');

    const corrected = normalized
      .split(' ')
      .map(correctChatToken)
      .join(' ')
      .replace(/\bfront\s+end\b/g, 'frontend')
      .replace(/\bback\s+end\b/g, 'backend')
      .replace(/\bfull\s+stack\b/g, 'fullstack')
      .replace(/\bnext\s+js\b/g, 'nextjs')
      .replace(/\bspring\s+boot\b/g, 'springboot')
      .replace(/\blinked\s+in\b/g, 'linkedin');

    return [...new Set([normalized, corrected])];
  }

  function getChatAnswer(query) {
    const variants = makeChatQueryVariants(query);
    const scored = chatIntents.map(intent => {
      let hits = 0;
      for (const pattern of intent.patterns) {
        let matched = false;
        for (const variant of variants) {
          pattern.lastIndex = 0;
          if (pattern.test(variant)) { matched = true; break; }
        }
        if (matched) hits += 1;
      }
      const priority = {
        distributed: 3, frontend: 2, backend: 2, cloud: 2, quality: 2,
        education: 2, contact: 2, repository: 2, epam: 2, buffalo: 2,
        projects: 0, skills: -1
      }[intent.id] || 0;
      return { intent, hits, score: hits * 10 + priority };
    }).filter(item => item.hits > 0).sort((a, b) => b.score - a.score);

    if (!scored.length) {
      return 'I may not have enough context for that exact question yet. I can still help with my <strong>projects, frontend and backend work, Java/Spring Boot, AWS, distributed systems, education, résumé, GitHub, or contact details</strong>. You can write naturally—even with small spelling mistakes—such as “Tell me about your React experiance” or “What did you bild with Kafka?”';
    }
    const answer = scored[0].intent.answer;
    return typeof answer === 'function' ? answer() : answer;
  }

  function initChat() {
    const panel = $('#chat-panel'), backdrop = $('.chat-backdrop'), messages = $('#chat-messages'), form = $('#chat-form'), input = $('#chat-input');
    if (!panel) return;
    const addMessage = (text, type) => { const node = document.createElement('div'); node.className = `chat-message ${type}`; node.innerHTML = text; messages.appendChild(node); messages.scrollTop = messages.scrollHeight; return node; };
    const showSuggestions = () => { $('#chat-suggestions').innerHTML = suggestions.map(s => `<button type="button">${s}</button>`).join(''); $$('#chat-suggestions button').forEach(b => b.addEventListener('click', () => ask(b.textContent))); };
    const ask = text => {
      if (!text.trim()) return;
      addMessage(text.replace(/[<>]/g, ''), 'user'); input.value = '';
      const typing = addMessage('<span class="typing-indicator"><i></i><i></i><i></i></span>', 'bot');
      setTimeout(() => { typing.remove(); addMessage(getChatAnswer(text), 'bot'); }, reducedMotion ? 0 : 420);
    };
    const open = () => { panel.classList.add('open'); panel.setAttribute('aria-hidden', 'false'); backdrop.hidden = false; document.body.classList.add('chat-open'); setTimeout(() => input.focus(), 120); };
    const close = () => { panel.classList.remove('open'); panel.setAttribute('aria-hidden', 'true'); backdrop.hidden = true; document.body.classList.remove('chat-open'); };
    $$('.ask-trigger').forEach(b => b.addEventListener('click', open));
    $('.chat-close')?.addEventListener('click', close); backdrop?.addEventListener('click', close);
    form?.addEventListener('submit', e => { e.preventDefault(); ask(input.value); });
    messages?.addEventListener('click', e => {
      const link = e.target.closest('.chat-link');
      if (!link) return;
      close();
    });
    showSuggestions();
    addMessage('Hi! I can walk you through my work just as I would in an introductory conversation. Ask about a project, a technology, my experience, or how to reach me—and small spelling mistakes are okay.', 'bot');
  }

  function initCommandPalette() {
    const dialog = $('#command-dialog'), input = $('#command-input'), results = $('#command-results');
    const commands = [
      { label: 'About', detail: 'Engineering approach and principles', action: () => go('#about'), icon: 'PG' },
      { label: 'Experience', detail: 'Professional impact and technologies', action: () => go('#experience'), icon: '↗' },
      { label: 'Projects', detail: 'Architecture and project details', action: () => go('#projects'), icon: '</>' },
      { label: 'Skills', detail: 'Backend, cloud, frontend, and testing', action: () => go('#skills'), icon: '{}' },
      { label: 'Education', detail: 'Degrees and academic results', action: () => go('#education'), icon: 'MS' },
      { label: 'Contact', detail: 'Email and LinkedIn', action: () => go('#contact'), icon: '↗' },
      { label: 'Open résumé', detail: 'View the PDF resume', action: () => window.open(config.resumeUrl || 'assets/Prasanth_Ganapavarapu_Resume.pdf', '_blank'), icon: 'PDF' },
      { label: 'Ask portfolio assistant', detail: 'Open the interactive portfolio guide', action: () => $('.ask-trigger').click(), icon: 'AI' },
      { label: 'Switch theme', detail: 'Toggle light and dark appearance', action: () => $('.theme-toggle').click(), icon: '◐' }
    ];
    let filtered = commands, selected = 0;
    const go = hash => { dialog.close(); document.querySelector(hash)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }); };
    const render = () => { results.innerHTML = filtered.map((c, i) => `<button class="command-item ${i === selected ? 'selected' : ''}" type="button" data-index="${i}"><span class="command-icon">${c.icon}</span><span><strong>${c.label}</strong><small>${c.detail}</small></span><span>↵</span></button>`).join('') || '<p style="padding:20px;color:var(--muted)">No matching action.</p>'; $$('.command-item', results).forEach(b => b.addEventListener('click', () => { filtered[Number(b.dataset.index)].action(); dialog.close(); })); };
    const open = () => { filtered = commands; selected = 0; input.value = ''; render(); dialog.showModal(); setTimeout(() => input.focus(), 30); };
    $('.command-trigger')?.addEventListener('click', open);
    addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dialog.open ? dialog.close() : open(); }
      if (!dialog.open) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); selected = Math.min(selected + 1, filtered.length - 1); render(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); selected = Math.max(selected - 1, 0); render(); }
      if (e.key === 'Enter' && filtered[selected]) { e.preventDefault(); filtered[selected].action(); dialog.close(); }
    });
    input?.addEventListener('input', () => { const q = input.value.toLowerCase(); filtered = commands.filter(c => `${c.label} ${c.detail}`.toLowerCase().includes(q)); selected = 0; render(); });
  }

  function initHeroTilt() {
    const card = $('.hero-console');
    if (!card || reducedMotion || matchMedia('(pointer: coarse)').matches) return;
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(1200px) rotateY(${x * 5}deg) rotateX(${y * -4}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = 'perspective(1200px) rotateY(-3deg) rotateX(1deg)');
  }

  function initMisc() {
    $('#year').textContent = new Date().getFullYear();
    addEventListener('resize', () => { clearTimeout(window.__networkResize); window.__networkResize = setTimeout(drawNetwork, 180); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && $('#chat-panel')?.classList.contains('open')) $('.chat-close').click();
    });
  }

  applyConfig(); initTheme(); initNavigation(); initRevealAndCounters(); initTyping(); drawNetwork(); animateNetwork();
  initVideo(); initExperience(); renderProjects(); initProjectControls(); initSkills(); initChat(); initCommandPalette(); initHeroTilt(); initMisc();
})();
