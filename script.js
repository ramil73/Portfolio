/* ============================================================
   Ramil Guerrero Portfolio — Interactive JavaScript
   ============================================================ */

const skillsData = [
  { name: 'HTML5', cat: 'frontend' },
  { name: 'CSS3', cat: 'frontend' },
  { name: 'JavaScript', cat: 'frontend' },
  { name: 'Responsive Web Design', cat: 'frontend' },
  { name: 'Figma (UI/UX)', cat: 'frontend' },
  { name: 'PHP (Basic)', cat: 'backend' },
  { name: 'MySQL', cat: 'backend' },
  { name: 'Supabase (Basic)', cat: 'backend' },
  { name: 'XAMPP & phpMyAdmin', cat: 'backend' },
  { name: 'Microsoft Excel', cat: 'tools' },
  { name: 'AI-Assisted Prototyping', cat: 'tools' },
  { name: 'Troubleshooting & Debugging', cat: 'tools' }
];

const certsData = [
  {
    id: 0,
    title: 'English for IT: Needs and Responsibilities',
    issuer: 'Cisco Networking Academy • OpenEDG',
    date: 'Completed Jun 4, 2026',
    img: 'images/english-for-it-needs.jpg'
  },
  {
    id: 1,
    title: 'HTML Essentials',
    issuer: 'Cisco Networking Academy • JS Institute',
    date: 'Completed May 6, 2026',
    img: 'images/html-essentials.jpg'
  },
  {
    id: 2,
    title: 'English for IT 1',
    issuer: 'Cisco Networking Academy • OpenEDG',
    date: 'Completed Dec 28, 2025',
    img: 'images/english-for-it-1.jpg'
  },
  {
    id: 3,
    title: 'Industrial Networking Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'Completed Aug 10, 2025',
    img: 'images/industrial-networking.jpg'
  },
  {
    id: 4,
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    date: 'Completed Feb 11, 2025',
    img: 'images/networking-basics.jpg'
  }
];

let activeCertId = 0;

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.add('hidden'), 2600);
}

function renderSkills(filter) {
  const grid = document.getElementById('skillsGrid');
  const items = filter === 'all' ? skillsData : skillsData.filter((s) => s.cat === filter);
  grid.innerHTML = items.map((s) => `
    <div class="skill-card">
      <span class="skill-dot"></span>
      <span>${s.name}</span>
    </div>
  `).join('');
}

function renderCerts() {
  const grid = document.getElementById('certGrid');
  grid.innerHTML = certsData.map((c) => `
    <button type="button" class="cert-card" data-cert-id="${c.id}">
      <div>
        <div class="cert-thumb">
          <img src="${c.img}" alt="${c.title} certificate" />
        </div>
        <span class="cert-issuer">${c.issuer}</span>
        <h3 class="cert-title">${c.title}</h3>
      </div>
      <div class="cert-footer">
        <span>${c.date}</span>
        <strong>View Full</strong>
      </div>
    </button>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderSkills('all');
  renderCerts();

  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Animated navigation click + scroll spy
  const navLinks = document.querySelectorAll('#desktopNav a, #mobileMenu a');
  const sections = document.querySelectorAll('main section[id]');
  const mobileMenu = document.getElementById('mobileMenu');

  function setActiveNav(id) {
    document.querySelectorAll('#desktopNav .nav-link').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      e.preventDefault();
      link.classList.add('nav-clicked');
      setTimeout(() => link.classList.remove('nav-clicked'), 180);

      const headerOffset = 80;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });

      targetEl.classList.remove('section-animate');
      void targetEl.offsetWidth;
      targetEl.classList.add('section-animate');
      setActiveNav(targetId);

      if (!mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
      }
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Theme toggle
  document.getElementById('themeToggle').addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
  });

  // Mobile menu toggle
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Skill filter tabs
  document.getElementById('skillFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.skill-tab');
    if (!btn) return;
    document.querySelectorAll('.skill-tab').forEach((tab) => tab.classList.remove('active'));
    btn.classList.add('active');
    renderSkills(btn.dataset.filter);
  });

  // Project modal
  const projectModal = document.getElementById('projectModal');
  document.getElementById('openProjectModalBtn').addEventListener('click', () => {
    projectModal.classList.remove('hidden');
  });
  document.getElementById('closeProjectModal').addEventListener('click', () => {
    projectModal.classList.add('hidden');
  });
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) projectModal.classList.add('hidden');
  });

  // Certificate modal
  const certModal = document.getElementById('certModal');
  function openCertModal(id) {
    activeCertId = Number(id);
    const cert = certsData[activeCertId];
    document.getElementById('certModalTitle').textContent = cert.title;
    document.getElementById('certModalMeta').textContent = `${cert.issuer} • ${cert.date}`;
    const previewImg = document.getElementById('certPreviewImg');
    previewImg.src = cert.img;
    certModal.classList.remove('hidden');
  }

  document.getElementById('certGrid').addEventListener('click', (e) => {
    const card = e.target.closest('.cert-card');
    if (card) openCertModal(card.dataset.certId);
  });

  const closeCert = () => certModal.classList.add('hidden');
  document.getElementById('closeCertModal').addEventListener('click', closeCert);
  document.getElementById('doneCertModal').addEventListener('click', closeCert);
  certModal.addEventListener('click', (e) => {
    if (e.target === certModal) closeCert();
  });

  // Copy email
  document.getElementById('copyEmailBtn').addEventListener('click', () => {
    const email = 'ramilguerrero06@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => showToast('Email copied to clipboard!'));
    } else {
      const tmp = document.createElement('textarea');
      tmp.value = email;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
      showToast('Email copied to clipboard!');
    }
  });

  // Contact form
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    e.target.reset();
    showToast(`Thanks ${name}! Your message preview was submitted.`);
  });
});
