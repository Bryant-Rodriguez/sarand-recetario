(() => {
  const normalize = (value) => value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

  const search = document.querySelector('#recipe-search');
  const cards = [...document.querySelectorAll('.catalog-card')];
  if (search && cards.length) {
    const clear = document.querySelector('#clear-search');
    const status = document.querySelector('#recipe-status');
    const empty = document.querySelector('#no-recipes');
    let category = 'todas';
    const update = () => {
      const query = normalize(search.value);
      let visible = 0;
      cards.forEach((card) => {
        const matchesCategory = category === 'todas' || card.dataset.category === category;
        const haystack = normalize(`${card.dataset.search || ''} ${card.textContent}`);
        const matchesQuery = !query || haystack.includes(query);
        card.hidden = !(matchesCategory && matchesQuery);
        if (!card.hidden) visible += 1;
      });
      status.textContent = `Mostrando ${visible} ${visible === 1 ? 'receta' : 'recetas'}.`;
      empty.hidden = visible !== 0;
      clear.hidden = !search.value;
    };
    search.addEventListener('input', update);
    clear.addEventListener('click', () => { search.value = ''; search.focus(); update(); });
    document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => {
      category = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      update();
    }));
    update();
  }

  const photoLinks = [...document.querySelectorAll('[data-photo-viewer]')];
  if (photoLinks.length && typeof HTMLDialogElement !== 'undefined') {
    const dialog = document.createElement('dialog');
    dialog.className = 'photo-viewer';
    dialog.setAttribute('aria-label', 'Visor de imagen');
    dialog.innerHTML = '<button class="viewer-close" type="button" aria-label="Cerrar imagen">×</button><figure><img alt=""><figcaption></figcaption></figure>';
    document.body.append(dialog);
    const image = dialog.querySelector('img');
    const caption = dialog.querySelector('figcaption');
    const close = dialog.querySelector('.viewer-close');
    let opener;
    photoLinks.forEach((link) => link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      const source = link.querySelector('img');
      image.src = link.href;
      image.alt = source?.alt || 'Imagen ampliada';
      caption.textContent = source?.alt || '';
      dialog.showModal();
      close.focus();
    }));
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => opener?.focus());
  }

  const start = document.querySelector('[data-start-cooking]');
  const mode = document.querySelector('.cooking-mode');
  if (start && mode) {
    const steps = [...document.querySelectorAll('.recipe-steps li')];
    const text = mode.querySelector('[data-cooking-step]');
    const count = mode.querySelector('[data-cooking-count]');
    const progress = mode.querySelector('[data-cooking-progress]');
    const previous = mode.querySelector('[data-cooking-prev]');
    const next = mode.querySelector('[data-cooking-next]');
    let current = 0;
    const render = () => {
      text.textContent = steps[current]?.textContent || '';
      count.textContent = `Paso ${current + 1} de ${steps.length}`;
      progress.max = steps.length;
      progress.value = current + 1;
      previous.disabled = current === 0;
      next.textContent = current === steps.length - 1 ? 'Terminar ✓' : 'Siguiente →';
      steps.forEach((step, index) => index === current ? step.setAttribute('aria-current', 'step') : step.removeAttribute('aria-current'));
    };
    const leaveCookingMode = () => {
      mode.hidden = true;
      document.querySelector('.recipe-steps').hidden = false;
      start.hidden = false;
      steps.forEach((step) => step.removeAttribute('aria-current'));
      start.focus();
    };
    start.addEventListener('click', () => {
      current = 0;
      render();
      document.querySelector('.recipe-steps').hidden = true;
      start.hidden = true;
      mode.hidden = false;
      mode.scrollIntoView({ behavior: 'smooth', block: 'center' });
      next.focus();
    });
    previous.addEventListener('click', () => { if (current > 0) { current -= 1; render(); next.focus(); } });
    next.addEventListener('click', () => {
      if (current < steps.length - 1) { current += 1; render(); next.focus(); }
      else leaveCookingMode();
    });
    mode.querySelector('[data-cooking-exit]').addEventListener('click', leaveCookingMode);
  }
})();
