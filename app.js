(function () {
  'use strict';

  const ICONS = {
    book: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    tablet: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>',
    text: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="17" y1="10" x2="3" y2="10"></line><line x1="21" y1="6" x2="3" y2="6"></line><line x1="21" y1="14" x2="3" y2="14"></line><line x1="17" y1="18" x2="3" y2="18"></line></svg>',
    eye: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>',
    link: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>'
  };

  const CHEVRON = '<svg class="link-chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';

  const linksContainer = document.getElementById('linksContainer');
  const pageTitleImage = document.getElementById('pageTitleImage');
  const pageFooterImage = document.getElementById('pageFooterImage');
  const bgSpiral = document.getElementById('bgSpiral');

  const synopsisModal = document.getElementById('synopsisModal');
  const synopsisModalTitle = document.getElementById('synopsisModalTitle');
  const synopsisModalBody = document.getElementById('synopsisModalBody');

  const visorModal = document.getElementById('visorModal');
  const visorModalTitle = document.getElementById('visorModalTitle');
  const visorFrame = document.getElementById('visorFrame');
  const visorExternalLink = document.getElementById('visorExternalLink');

  let lastFocusedElement = null;

  function openModal(modalEl) {
    lastFocusedElement = document.activeElement;
    modalEl.classList.remove('hidden');
    document.body.classList.add('modal-open');
    const closeBtn = modalEl.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.classList.contains('hidden')) return;
    modalEl.classList.add('hidden');
    document.body.classList.remove('modal-open');
    if (modalEl === visorModal) {
      visorFrame.removeAttribute('src');
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function openSynopsis(item) {
    synopsisModalTitle.textContent = item.modalTitle || item.label || 'Sinopsis';
    synopsisModalBody.innerHTML = '';

    if (item.quote) {
      const blockquote = document.createElement('blockquote');
      blockquote.className = 'synopsis-quote';
      blockquote.textContent = item.quote;
      synopsisModalBody.appendChild(blockquote);
    }

    if (Array.isArray(item.paragraphs)) {
      item.paragraphs.forEach((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        synopsisModalBody.appendChild(p);
      });
    }

    openModal(synopsisModal);
  }

  function openVisor(item) {
    visorModalTitle.textContent = item.modalTitle || item.label || 'Visor';
    visorExternalLink.href = item.url;
    visorFrame.src = item.url;
    openModal(visorModal);
  }

  function createButtonElement(item) {
    const isLink = item.type === 'link';
    const el = document.createElement(isLink ? 'a' : 'button');
    el.className = 'link-btn' + (item.variant === 'primary' ? ' link-btn--primary' : '');

    if (isLink) {
      el.href = item.url;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    } else {
      el.type = 'button';
      el.addEventListener('click', () => {
        if (item.type === 'modal') {
          openSynopsis(item);
        } else if (item.type === 'visor') {
          openVisor(item);
        }
      });
    }

    const iconWrap = document.createElement('span');
    iconWrap.className = 'link-icon';
    iconWrap.innerHTML = ICONS[item.icon] || ICONS.link;

    const textWrap = document.createElement('span');
    textWrap.className = 'link-text';

    const labelEl = document.createElement('span');
    labelEl.className = 'link-label';
    labelEl.textContent = item.label || '';
    textWrap.appendChild(labelEl);

    if (item.sublabel) {
      const subEl = document.createElement('span');
      subEl.className = 'link-sublabel';
      subEl.textContent = item.sublabel;
      textWrap.appendChild(subEl);
    }

    el.appendChild(iconWrap);
    el.appendChild(textWrap);
    el.insertAdjacentHTML('beforeend', CHEVRON);
    return el;
  }

  function renderConfig(data) {
    const meta = data.meta || {};
    if (meta.titleImage && pageTitleImage) {
      pageTitleImage.src = meta.titleImage;
    }
    if (meta.footerImage && pageFooterImage) {
      pageFooterImage.src = meta.footerImage;
    }

    if (meta.backgroundUrl && bgSpiral && bgSpiral.getAttribute('src') !== meta.backgroundUrl) {
      bgSpiral.setAttribute('src', meta.backgroundUrl);
    }

    linksContainer.innerHTML = '';
    const buttons = Array.isArray(data.buttons) ? data.buttons : [];
    buttons.forEach((item) => {
      linksContainer.appendChild(createButtonElement(item));
    });
  }

  function bindModalEvents() {
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-close-modal');
        closeModal(document.getElementById(targetId));
      });
    });

    [synopsisModal, visorModal].forEach((modal) => {
      modal.addEventListener('click', (event) => {
        if (event.target === modal) {
          closeModal(modal);
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeModal(synopsisModal);
        closeModal(visorModal);
      }
    });
  }

  async function init() {
    bindModalEvents();
    try {
      const response = await fetch('./links.json', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error('HTTP ' + response.status);
      }
      const data = await response.json();
      renderConfig(data);
    } catch (err) {
      linksContainer.innerHTML = '';
      const errBox = document.createElement('div');
      errBox.className = 'error-state';
      errBox.textContent = 'No se pudo cargar links.json. Abrí la página desde un servidor HTTP.';
      linksContainer.appendChild(errBox);
      console.error('Error cargando links.json:', err);
    }
  }

  init();
})();
