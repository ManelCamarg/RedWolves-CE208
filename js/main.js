/* ============================================================
   RED WOLVES — Lógica do site
   Renderiza o conteúdo definido em js/data.js.
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Navbar ---------- */
  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ---------- Animação de entrada ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- Escape HTML ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function emptyState(message) {
    return '<div class="empty-state">' + escapeHtml(message) + '</div>';
  }

  /* Espaço reservado para fotos reais (preenchido depois em assets/images/) */
  const IMG_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ' +
    'stroke-linecap="round" stroke-linejoin="round" style="width:30px;height:30px;opacity:.5;">' +
    '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/>' +
    '<path d="m21 17-4.5-4.5L7 20"/></svg>';

  function imagePlaceholder(label) {
    return (
      '<div class="img-placeholder" role="img" aria-label="' + escapeHtml(label || 'Espaço reservado para imagem') + '">' +
      IMG_ICON +
      '<span>' + escapeHtml(label || 'Imagem') + '</span>' +
      '</div>'
    );
  }

  /* ---------- Hero / Sobre ---------- */
  const heroTitle = document.querySelector('[data-site-name]');
  if (heroTitle) heroTitle.textContent = SITE.nomeCompleto;

  const heroTagline = document.querySelector('[data-site-tagline]');
  if (heroTagline) heroTagline.textContent = SITE.tagline;

  const heroDesc = document.querySelector('[data-site-desc]');
  if (heroDesc) heroDesc.textContent = SITE.descricao;

  const sobreTextos = document.querySelector('[data-sobre-textos]');
  if (sobreTextos) {
    sobreTextos.innerHTML = SOBRE.texto
      .map((p) => '<p style="margin-bottom:1.25rem;">' + escapeHtml(p) + '</p>')
      .join('');
  }

  const sobreValores = document.querySelector('[data-sobre-valores]');
  if (sobreValores) {
    sobreValores.innerHTML = SOBRE.valores
      .map((v) => '<span class="value-chip">' + escapeHtml(v) + '</span>')
      .join('');
  }

  /* ---------- O Que Fazemos ---------- */
  const areasGrid = document.querySelector('[data-areas]');
  if (areasGrid) {
    areasGrid.innerHTML = AREAS.map((area) => {
      const icons = [
        '<svg viewBox="0 0 24 24"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/></svg>',
        '<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
        '<svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/></svg>',
        '<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M12 8V4M8 4h8"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/></svg>',
        '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/></svg>',
        '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.7 1 1.5 1 2.5h6c0-1 .2-1.8 1-2.5A6 6 0 0 0 12 3z"/></svg>',
        '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/></svg>',
        '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6L5 19a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 19l-5-10V3"/></svg>',
        '<svg viewBox="0 0 24 24"><path d="M12 2c3 3 5 7 5 11a5 5 0 0 1-10 0c0-4 2-8 5-11z"/><path d="M12 18v4"/></svg>',
        '<svg viewBox="0 0 24 24"><path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/></svg>',
      ];
      return (
        '<article class="card reveal">' +
        '<div class="card-icon">' + icons[AREAS.indexOf(area) % icons.length] + '</div>' +
        '<h3>' + escapeHtml(area.titulo) + '</h3>' +
        '<p>' + escapeHtml(area.descricao) + '</p>' +
        '</article>'
      );
    }).join('');
    // Re-observar elementos criados dinamicamente
    observeReveals();
  }

  /* ---------- Projeto em destaque ---------- */
  const destaqueWrap = document.querySelector('[data-destaque]');
  if (destaqueWrap) {
    const p = PROJETOS.find((item) => item.destaque);
    if (p) {
      const img = p.imagem
        ? '<img src="assets/images/' + escapeHtml(p.imagem) + '" alt="' + escapeHtml(p.imagemAlt || p.nome) + '" loading="lazy">'
        : imagePlaceholder('Foto do projeto');
      destaqueWrap.innerHTML =
        '<article class="featured-project reveal">' +
        '<div class="featured-visual">' + img + '</div>' +
        '<div class="featured-body">' +
        '<span class="project-status">Projeto em destaque</span>' +
        '<h3>' + escapeHtml(p.nome) + '</h3>' +
        '<p>' + escapeHtml(p.resumo || p.descricao || '') + '</p>' +
        '<div class="featured-actions">' +
        (p.linkExterno
          ? '<a class="btn btn-primary" href="' + escapeHtml(p.linkExterno) + '" target="_blank" rel="noopener noreferrer">Conhecer o projeto</a>'
          : '') +
        '<a class="link-more" href="' + escapeHtml(p.slug) + '.html">Ver detalhes do projeto &rarr;</a>' +
        '</div>' +
        '</div>' +
        '</article>';
      observeReveals();
    }
  }

  /* ---------- Projetos (cards na home) ---------- */
  const projetosGrid = document.querySelector('[data-projetos]');
  if (projetosGrid) {
    projetosGrid.innerHTML = PROJETOS.map((p) => {
      const img = p.imagem
        ? '<img src="assets/images/' + escapeHtml(p.imagem) + '" alt="' + escapeHtml(p.imagemAlt || p.nome) + '" loading="lazy">'
        : imagePlaceholder('Foto do projeto');
      return (
        '<article class="project-card reveal">' +
        '<div class="card-image-wrap">' + img + '</div>' +
        '<div class="project-body">' +
        '<span class="project-status">' + escapeHtml(p.status || 'Projeto') + '</span>' +
        '<h3>' + escapeHtml(p.nome) + '</h3>' +
        '<p>' + escapeHtml(p.resumo || p.descricao || '') + '</p>' +
        '<div class="card-footer">' +
        (p.linkExterno
          ? '<a class="btn btn-primary btn-sm" href="' + escapeHtml(p.linkExterno) + '" target="_blank" rel="noopener noreferrer">Conhecer o projeto</a>'
          : '<a class="link-more" href="' + escapeHtml(p.slug) + '.html">Ver detalhes &rarr;</a>') +
        '</div>' +
        '</div>' +
        '</article>'
      );
    }).join('');
    observeReveals();
  }

  /* ---------- Competições e Eventos ---------- */
  const eventosList = document.querySelector('[data-eventos]');
  if (eventosList) {
    eventosList.innerHTML = EVENTOS.map((e) => {
      const ano = e.ano ? e.ano : '—';
      const resultado = e.resultado
        ? '<p><strong>Resultado:</strong> ' + escapeHtml(e.resultado) + '</p>'
        : '';
      return (
        '<article class="event-card reveal">' +
        '<div class="event-year">' + escapeHtml(ano) + '</div>' +
        '<div>' +
        '<span class="event-type">' + escapeHtml(TIPOS_EVENTO[e.tipo] || e.tipo) + '</span>' +
        '<h3>' + escapeHtml(e.nome) + '</h3>' +
        '<p>' + escapeHtml(e.descricao) + '</p>' +
        resultado +
        '</div>' +
        (e.categoria ? '<span class="event-badge">' + escapeHtml(e.categoria) + '</span>' : '') +
        '</article>'
      );
    }).join('');
    observeReveals();
  }

  /* ---------- Trajetória ---------- */
  const trajetoriaWrap = document.querySelector('[data-trajetoria]');
  if (trajetoriaWrap) {
    trajetoriaWrap.innerHTML =
      '<div class="timeline">' +
      TRAJETORIA.map((t) => {
        const itens = t.itens
          .map((item) => {
            const texto = /^\*\*(.+?)\*\*(.*)$/.exec(item);
            if (texto) {
              return '<li><strong>' + escapeHtml(texto[1]) + '</strong>' + escapeHtml(texto[2]) + '</li>';
            }
            return '<li>' + escapeHtml(item) + '</li>';
          })
          .join('');
        return (
          '<div class="timeline-item reveal">' +
          '<div class="timeline-year">' + escapeHtml(t.ano) + '</div>' +
          '<ul class="timeline-list">' + itens + '</ul>' +
          '</div>'
        );
      }).join('') +
      '</div>';
    observeReveals();
  }

  /* ---------- Galeria ---------- */
  const galleryFilters = document.querySelector('[data-gallery-filters]');
  const galleryGrid = document.querySelector('[data-gallery]');
  const lightbox = document.querySelector('[data-lightbox]');
  const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
  const lightboxCaption = lightbox ? lightbox.querySelector('.lightbox-caption') : null;

  function renderGallery(filter) {
    if (!galleryGrid) return;
    const itens = filter === 'todas' ? GALERIA : GALERIA.filter((g) => g.categoria === filter);
    if (!itens.length) {
      // Espaços reservados por categoria enquanto não há fotos
      const cats = filter === 'todas' ? Object.keys(GALERIA_CATEGORIAS) : [filter];
      galleryGrid.innerHTML = cats
        .map(
          (cat) =>
            '<figure class="gallery-item gallery-placeholder reveal visible">' +
            '<div class="img-placeholder">' + IMG_ICON +
            '<span>' + escapeHtml(GALERIA_CATEGORIAS[cat] || 'Fotos') + '</span>' +
            '<small>em breve</small></div>' +
            '</figure>'
        )
        .join('');
      return;
    }
    galleryGrid.innerHTML = itens
      .map(
        (g) =>
          '<figure class="gallery-item reveal visible" data-src="assets/images/' + escapeHtml(g.src) + '" data-caption="' + escapeHtml(g.legenda || '') + '">' +
          '<img src="assets/images/' + escapeHtml(g.src) + '" alt="' + escapeHtml(g.legenda || 'Foto da equipe Red Wolves') + '" loading="lazy">' +
          '<figcaption class="gallery-caption">' + escapeHtml(g.legenda || '') + '</figcaption>' +
          '</figure>'
      )
      .join('');

    galleryGrid.querySelectorAll('.gallery-item').forEach((item) => {
      item.addEventListener('click', () => {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = item.dataset.src;
        if (lightboxCaption) lightboxCaption.textContent = item.dataset.caption || '';
        lightbox.classList.add('open');
      });
    });
  }

  if (galleryFilters && galleryGrid) {
    galleryFilters.innerHTML =
      '<button class="filter-btn active" data-filter="todas">Todas</button>' +
      Object.entries(GALERIA_CATEGORIAS)
        .map(
          ([key, label]) =>
            '<button class="filter-btn" data-filter="' + key + '">' + escapeHtml(label) + '</button>'
        )
        .join('');

    galleryFilters.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        galleryFilters.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderGallery(btn.dataset.filter);
      });
    });

    renderGallery('todas');
  }

  if (lightbox) {
    const close = () => lightbox.classList.remove('open');
    lightbox.querySelector('.lightbox-close').addEventListener('click', close);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  /* ---------- Equipe ---------- */
  const equipeGrid = document.querySelector('[data-equipe]');
  if (equipeGrid) {
    const todos = [...EQUIPE.integrantes, ...EQUIPE.orientadores];
    equipeGrid.innerHTML = todos.length
      ? todos
          .map((m) => {
            const iniciais = (m.nome || '?')
              .split(' ')
              .filter(Boolean)
              .slice(0, 2)
              .map((n) => n[0])
              .join('')
              .toUpperCase();
            return (
              '<article class="member-card reveal">' +
              '<div class="member-avatar">' + escapeHtml(iniciais) + '</div>' +
              '<h3>' + escapeHtml(m.nome) + '</h3>' +
              '<span class="member-role">' + escapeHtml(m.papel || '') + '</span>' +
              '</article>'
            );
          })
          .join('')
      : emptyState('Os integrantes da equipe serão apresentados aqui em breve.');
    observeReveals();
  }

  /* ---------- Contato ---------- */
  const contatoGrid = document.querySelector('[data-contato]');
  if (contatoGrid) {
    const cards = [];
    if (CONTATO.email) {
      cards.push(
        '<div class="contact-card reveal"><h3>E-mail</h3><p><a href="mailto:' + escapeHtml(CONTATO.email) + '">' + escapeHtml(CONTATO.email) + '</a></p></div>'
      );
    }
    if (CONTATO.instagram) {
      cards.push(
        '<div class="contact-card reveal"><h3>Instagram</h3><p><a href="https://instagram.com/' + escapeHtml(CONTATO.instagram.replace('@', '')) + '" target="_blank" rel="noopener">' + escapeHtml(CONTATO.instagram) + '</a></p></div>'
      );
    }
    CONTATO.outros.forEach((c) => {
      cards.push(
        '<div class="contact-card reveal"><h3>' + escapeHtml(c.rotulo) + '</h3><p>' + escapeHtml(c.valor) + '</p></div>'
      );
    });
    contatoGrid.innerHTML = cards.length
      ? cards.join('')
      : emptyState('Canais de contato serão divulgados aqui em breve.');
    observeReveals();
  }

  /* ---------- Página de projeto (drol.html e futuras) ---------- */
  const projetoWrap = document.querySelector('[data-projeto]');
  if (projetoWrap) {
    const slug = projetoWrap.dataset.projeto || 'drol';
    const p = PROJETOS.find((item) => item.slug === slug);

    if (!p) {
      projetoWrap.innerHTML = emptyState('Projeto não encontrado. Verifique o arquivo js/data.js.');
    } else {
      document.querySelectorAll('[data-projeto-nome]').forEach((el) => {
        el.textContent = p.nome;
      });

      const statusEl = document.querySelector('[data-projeto-status]');
      if (statusEl) statusEl.textContent = p.status || 'Projeto';

      const resumoEl = document.querySelector('[data-projeto-resumo]');
      if (resumoEl) resumoEl.textContent = p.resumo || '';

      const descEl = document.querySelector('[data-projeto-descricao]');
      if (descEl) descEl.textContent = p.descricao || '';

      const imgEl = document.querySelector('[data-projeto-imagem]');
      const phEl = document.querySelector('[data-projeto-placeholder]');
      if (p.imagem && imgEl) {
        imgEl.src = 'assets/images/' + p.imagem;
        imgEl.alt = p.imagemAlt || p.nome;
        imgEl.style.display = '';
        if (phEl) phEl.style.display = 'none';
      } else if (phEl) {
        phEl.style.display = '';
      }

      const extLink = document.querySelector('[data-projeto-link-externo]');
      if (extLink) {
        if (p.linkExterno) {
          extLink.href = p.linkExterno;
          extLink.style.display = '';
          const txt = extLink.querySelector('span');
          if (txt && p.linkExternoTexto) txt.textContent = p.linkExternoTexto;
        } else {
          extLink.style.display = 'none';
        }
      }

      const objetivoEl = document.querySelector('[data-projeto-objetivo]');
      if (objetivoEl) objetivoEl.textContent = p.objetivo || 'Em breve.';

      const funcionaEl = document.querySelector('[data-projeto-funciona]');
      if (funcionaEl) funcionaEl.textContent = p.comoFunciona || 'Em breve.';

      const techWrap = document.querySelector('[data-projeto-tecnologias]');
      if (techWrap) {
        techWrap.innerHTML = p.tecnologias && p.tecnologias.length
          ? p.tecnologias.map((t) => '<span class="tech-tag">' + escapeHtml(t) + '</span>').join('')
          : '<p class="text-muted">Tecnologias a serem divulgadas.</p>';
      }

      const etapasWrap = document.querySelector('[data-projeto-etapas]');
      if (etapasWrap) {
        etapasWrap.innerHTML = p.etapas && p.etapas.length
          ? '<ol class="steps-list">' + p.etapas.map((e) => '<li>' + escapeHtml(e) + '</li>').join('') + '</ol>'
          : '<p class="text-muted">Etapas de desenvolvimento a serem registradas.</p>';
      }

      const eventosWrap = document.querySelector('[data-projeto-eventos]');
      if (eventosWrap) {
        eventosWrap.innerHTML = p.eventos && p.eventos.length
          ? p.eventos
              .map(
                (ev) =>
                  '<div class="event-card" style="grid-template-columns:1fr auto;">' +
                  '<div><h3 style="font-size:0.95rem;">' + escapeHtml(ev.nome) + '</h3></div>' +
                  '<span class="event-year" style="font-size:1.1rem;">' + escapeHtml(ev.ano || '') + '</span>' +
                  '</div>'
              )
              .join('')
          : '<p class="text-muted">Participações e apresentações serão registradas aqui.</p>';
      }
    }
  }

  /* ---------- Observa elementos .reveal criados dinamicamente ---------- */
  function observeReveals() {
    const novos = document.querySelectorAll('.reveal:not(.visible)');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      novos.forEach((el) => observer.observe(el));
    } else {
      novos.forEach((el) => el.classList.add('visible'));
    }
  }
})();
