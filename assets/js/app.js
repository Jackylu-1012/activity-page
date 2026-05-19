const shellConfig = {
  frontend: {
    brandSub: 'Event Registration System',
    links: [
      { href: 'index.html', label: '\u9996\u9801' },
      { href: 'index.html#events', label: '\u6d3b\u52d5\u5217\u8868' },
      { href: 'my-registrations.html', label: '\u6211\u7684\u5831\u540d' }
    ],
    actions: [
      { href: 'login.html', label: '\u6703\u54e1\u767b\u5165', type: 'quiet-button' },
      { href: 'register.html', label: '\u7acb\u5373\u5831\u540d', type: 'button secondary' }
    ]
  },
  admin: {
    brandSub: 'Admin Console',
    links: [
      { href: 'admin-dashboard.html', label: '\u5f8c\u53f0\u9996\u9801' },
      { href: 'admin-events.html', label: '\u6d3b\u52d5\u7ba1\u7406' },
      { href: 'admin-registrations.html', label: '\u5831\u540d\u540d\u55ae' }
    ],
    actions: [
      { href: 'admin-event-create.html', label: '\u65b0\u589e\u6d3b\u52d5', type: 'button secondary' },
      { href: 'admin-login.html', label: '\u767b\u51fa', type: 'quiet-button' }
    ]
  },
  'admin-auth': {
    brandSub: 'Admin Access',
    links: [{ href: 'index.html', label: '\u8fd4\u56de\u524d\u53f0' }],
    actions: [{ href: 'admin-login.html', label: '\u7ba1\u7406\u767b\u5165', type: 'button secondary' }]
  }
};

function getBrandMark(shellType) {
  if (shellType === 'admin') return '\u63a7';
  if (shellType === 'admin-auth') return '\u7ba1';
  return '\u6d3b';
}

function getHomeLink(shellType) {
  if (shellType === 'admin') return 'admin-dashboard.html';
  return 'index.html';
}

function renderShell() {
  const shellType = document.body.dataset.shell || 'frontend';
  const config = shellConfig[shellType];
  const header = document.querySelector('[data-render="header"]');
  const footer = document.querySelector('[data-render="footer"]');
  const currentPage = document.body.dataset.page || '';

  if (header) {
    header.innerHTML = `
      <div class="page-glow" aria-hidden="true"></div>
      <div class="nav-inner">
        <a class="brand" href="${getHomeLink(shellType)}" aria-label="\u6d3b\u52d5\u5831\u540d\u7cfb\u7d71\u9996\u9801">
          <span class="brand-mark">${getBrandMark(shellType)}</span>
          <span class="brand-copy">
            <strong>\u6d3b\u52d5\u5831\u540d\u7cfb\u7d71</strong>
            <small>${config.brandSub}</small>
          </span>
        </a>
        <button class="nav-toggle" type="button" aria-label="\u5207\u63db\u9078\u55ae" aria-expanded="false" data-nav-toggle>
          <span></span>
          <span></span>
        </button>
        <div class="menu-backdrop" data-menu-backdrop></div>
        <div class="nav-menu" data-nav-menu>
          <div class="nav-menu-head">
            <span class="eyebrow eyebrow-soft">Navigation</span>
            <button class="nav-close" type="button" aria-label="\u95dc\u9589\u9078\u55ae" data-nav-close>&times;</button>
          </div>
          <nav class="nav-links" aria-label="\u4e3b\u9078\u55ae">
            ${config.links
              .map(({ href, label }) => {
                const active = currentPage && href.indexOf(currentPage) >= 0 ? 'is-active' : '';
                return `<a class="nav-link ${active}" href="${href}"><span>${label}</span></a>`;
              })
              .join('')}
          </nav>
          <div class="nav-actions">
            ${config.actions
              .map(({ href, label, type }) => `<a class="${type}" href="${href}">${label}</a>`)
              .join('')}
          </div>
          <div class="nav-utility">
            <div class="nav-utility-card">
              <span class="micro-copy">\u4eca\u65e5\u72c0\u614b</span>
              <strong>Flow Ready</strong>
              <small>\u524d\u53f0\u8207\u5f8c\u53f0\u7684\u9801\u9762\u52d5\u7dda\u5df2\u540c\u6b65\u3002</small>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (footer) {
    footer.innerHTML = `
      <div class="footer-inner">
        <div class="footer-bar">
          <span>\u8ab2\u7a0b\u5c08\u6848\uff1a\u6848\u4f8b C \u6d3b\u52d5\u5831\u540d\u7cfb\u7d71</span>
          <span>\u806f\u7d61\u8cc7\u8a0a\uff1aservice@example.com</span>
          <span>&copy; 2026 EventFlow Studio</span>
        </div>
      </div>
    `;
  }
}

function setMenuState(isOpen) {
  const toggle = document.querySelector('[data-nav-toggle]');
  const menu = document.querySelector('[data-nav-menu]');
  const backdrop = document.querySelector('[data-menu-backdrop]');
  if (!toggle || !menu || !backdrop) return;

  menu.classList.toggle('is-open', isOpen);
  backdrop.classList.toggle('is-visible', isOpen);
  toggle.classList.toggle('is-active', isOpen);
  toggle.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
}

function setupNavToggle() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const close = document.querySelector('[data-nav-close]');
  const backdrop = document.querySelector('[data-menu-backdrop]');
  const menu = document.querySelector('[data-nav-menu]');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    setMenuState(!menu.classList.contains('is-open'));
  });

  if (close) close.addEventListener('click', () => setMenuState(false));
  if (backdrop) backdrop.addEventListener('click', () => setMenuState(false));

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenuState(false);
  });
}

function setupReveal() {
  const nodes = document.querySelectorAll('.reveal');
  if (!nodes.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach((entry, index) => {
        if (!entry.isIntersecting) return;
        entry.target.style.transitionDelay = `${Math.min(index * 40, 200)}ms`;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  nodes.forEach(node => observer.observe(node));
}

function pushToast(message, type = 'info') {
  let stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    document.body.appendChild(stack);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  stack.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add('is-leaving');
    window.setTimeout(() => toast.remove(), 220);
  }, 2600);
}

function setupDemoForms() {
  document.querySelectorAll('[data-reset-form]').forEach(button => {
    button.addEventListener('click', () => {
      const form = button.closest('form');
      if (form) form.reset();
      pushToast('\u6b04\u4f4d\u5df2\u6e05\u9664', 'info');
    });
  });

  document.querySelectorAll('[data-demo-submit]').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      const target = button.dataset.target;
      const notice = button.dataset.notice || '\u8cc7\u6599\u5df2\u66ab\u5b58';
      pushToast(notice, 'success');
      if (target) {
        window.setTimeout(() => {
          window.location.href = target;
        }, 480);
      }
    });
  });
}

function setupConfirmActions() {
  document.querySelectorAll('[data-confirm-message]').forEach(button => {
    button.addEventListener('click', event => {
      const ok = window.confirm(button.dataset.confirmMessage);
      if (!ok) {
        event.preventDefault();
        return;
      }

      const target = button.dataset.target;
      pushToast(button.dataset.notice || '\u64cd\u4f5c\u5df2\u5b8c\u6210', 'success');
      if (target) {
        event.preventDefault();
        window.setTimeout(() => {
          window.location.href = target;
        }, 480);
      }
    });
  });
}

function setupNoticeActions() {
  document.querySelectorAll('[data-notice]:not([data-demo-submit]):not([data-confirm-message])').forEach(button => {
    button.addEventListener('click', event => {
      if (button.tagName !== 'A') event.preventDefault();
      pushToast(button.dataset.notice, 'info');
    });
  });
}

function setupTodayStamp() {
  const targets = document.querySelectorAll('[data-today]');
  if (!targets.length) return;

  const today = new Intl.DateTimeFormat('zh-TW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short'
  }).format(new Date());

  targets.forEach(node => {
    node.textContent = today;
  });
}

function setupInteractiveSurfaces() {
  const targets = document.querySelectorAll('.surface-card, .info-panel, .table-card, .form-card, .hero-panel, .stat-card, .metric-card, .message-card, .auth-card');
  targets.forEach(node => {
    node.addEventListener('pointermove', event => {
      const rect = node.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      node.style.setProperty('--spot-x', `${x}%`);
      node.style.setProperty('--spot-y', `${y}%`);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderShell();
  setupNavToggle();
  setupReveal();
  setupDemoForms();
  setupConfirmActions();
  setupNoticeActions();
  setupTodayStamp();
  setupInteractiveSurfaces();
});
