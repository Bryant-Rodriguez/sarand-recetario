(() => {
  const featured = document.querySelector('[data-featured-cards]');
  const featuredTemplate = document.querySelector('#featured-recipes');
  const featuredControls = document.querySelector('[data-featured-controls]');
  if (featured && featuredTemplate && featuredControls) {
    const cards = [...featuredTemplate.content.children];
    const section = featured.closest('.home-collection');
    const previous = featuredControls.querySelector('[data-featured-prev]');
    const next = featuredControls.querySelector('[data-featured-next]');
    const pause = featuredControls.querySelector('[data-featured-pause]');
    const position = featuredControls.querySelector('[data-featured-position]');
    const announcement = featuredControls.querySelector('[data-featured-announcement]');
    const groupSize = 3;
    const groups = Math.ceil(cards.length / groupSize);
    if (section && groups > 1) {
      let group = 0;
      let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let visible = !('IntersectionObserver' in window);
      let hovered = false;
      let timeout = null;
      const stop = () => { if (timeout !== null) clearTimeout(timeout); timeout = null; };
      const schedule = () => {
        stop();
        if (paused || !visible || document.hidden || hovered || section.contains(document.activeElement)) return;
        timeout = setTimeout(() => { show((group + 1) % groups, false); schedule(); }, 12000);
      };
      const show = (index, announce) => {
        group = (index + groups) % groups;
        const selection = Array.from({ length: groupSize }, (_, i) => cards[(group * groupSize + i) % cards.length].cloneNode(true));
        featured.replaceChildren(...selection);
        position.textContent = 'Grupo ' + (group + 1) + ' de ' + groups;
        if (announce) announcement.textContent = position.textContent;
      };
      const updatePause = () => {
        pause.textContent = paused ? 'Reanudar rotación' : 'Pausar rotación';
        pause.setAttribute('aria-pressed', String(paused));
      };
      featuredControls.hidden = false;
      position.textContent = 'Grupo 1 de ' + groups;
      updatePause();
      previous.addEventListener('click', () => { show(group - 1, true); schedule(); });
      next.addEventListener('click', () => { show(group + 1, true); schedule(); });
      pause.addEventListener('click', () => { paused = !paused; updatePause(); schedule(); });
      section.addEventListener('mouseenter', () => { hovered = true; stop(); });
      section.addEventListener('mouseleave', () => { hovered = false; schedule(); });
      section.addEventListener('focusin', stop);
      section.addEventListener('focusout', event => { if (!section.contains(event.relatedTarget)) schedule(); });
      document.addEventListener('visibilitychange', schedule);
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
          visible = entries[0].isIntersecting;
          schedule();
        });
        observer.observe(section);
      } else schedule();
    }
  }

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

  // Las cantidades se calculan siempre desde el texto original.
  const ingredients = document.querySelector('.ingredients[data-base-yield]');
  if (ingredients) {
    const base = Number(ingredients.dataset.baseYield);
    const items = [...ingredients.querySelectorAll('li')].map(el => ({ el, original: el.textContent }));
    const format = n => new Intl.NumberFormat('es', { maximumFractionDigits: 2 }).format(n);
    const scaleText = (original, factor) => {
      const match = original.match(/^(\d+(?:[,.]\d+)?|½)(?=\s)(.*)$/);
      if (!match || /baño María|para las manos|para la sartén/i.test(original)) return original;
      const number = match[1] === '½' ? 0.5 : Number(match[1].replace(',', '.'));
      const amount = Math.round(number * factor * 100) / 100;
      let tail = match[2].replace(/(unos? )?(\d+(?:[,.]\d+)?)\s*(g|ml)\b/g, (_, prefix, value, unit) =>
        (prefix || '') + format(Number(value.replace(',', '.')) * factor) + ' ' + unit);
      const units = { huevos: 'huevo', hojas: 'hoja', dientes: 'diente', fresas: 'fresa', porciones: 'porción', litros: 'litro' };
      if (amount === 1) tail = tail.replace(/^ (huevos|hojas|dientes|fresas|porciones|litros)\b/, (_, word) => ' ' + units[word]);
      if (amount > 1) tail = tail.replace(/^ (huevo|hoja|diente|fresa|porción|litro|zanahoria|cebollín|cucharadita)\b/, (_, word) => ' ' + ({ huevo:'huevos', hoja:'hojas', diente:'dientes', fresa:'fresas', 'porción':'porciones', litro:'litros', zanahoria:'zanahorias', 'cebollín':'cebollines', cucharadita:'cucharaditas' }[word]));
      if (amount === 1) tail = tail.replace(/^( huevo| fresa| zanahoria) (grandes|pequeñas|medianas)\b/, (_, noun, adjective) => noun + ' ' + ({ grandes:'grande', pequeñas:'pequeña', medianas:'mediana' }[adjective]));
      if (amount > 1) tail = tail.replace(/^( zanahorias) mediana\b/, '$1 medianas');
      return format(amount) + tail;
    };
    const controls = document.createElement('div');
    controls.className = 'portion-controls';
    controls.innerHTML = '<span class="portion-label">Porciones o unidades</span><div class="portion-buttons"><button type="button" data-minus aria-label="Reducir cantidad">−</button><output aria-live="polite"></output><button type="button" data-plus aria-label="Aumentar cantidad">+</button></div><button class="text-link portion-reset" type="button">Restaurar cantidades</button><p class="portion-note" hidden>Los ingredientes se ajustan de forma orientativa. Las cifras escritas en los pasos corresponden a la receta original. Los tiempos pueden variar.</p>';
    ingredients.querySelector('h2').after(controls);
    const minus = controls.querySelector('[data-minus]');
    const plus = controls.querySelector('[data-plus]');
    const reset = controls.querySelector('.portion-reset');
    const note = controls.querySelector('.portion-note');
    let quantity = base;
    const update = () => {
      controls.querySelector('output').textContent = quantity;
      minus.disabled = quantity <= 1;
      plus.disabled = quantity >= 24;
      reset.hidden = quantity === base;
      note.hidden = quantity === base;
      items.forEach(({ el, original }) => { el.textContent = quantity === base ? original : scaleText(original, quantity / base); });
      const cookingNote = document.querySelector('[data-portion-cooking-note]');
      if (cookingNote) cookingNote.hidden = quantity === base;
    };
    minus.addEventListener('click', () => { if (quantity > 1) quantity--; update(); });
    plus.addEventListener('click', () => { if (quantity < 24) quantity++; update(); });
    reset.addEventListener('click', () => { quantity = base; update(); plus.focus(); });
    update();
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
    const portionNote = document.createElement('p');
    portionNote.className = 'portion-note';
    portionNote.dataset.portionCookingNote = '';
    portionNote.hidden = true;
    portionNote.textContent = 'Consulta la lista de ingredientes ajustada. Las cantidades escritas en este paso corresponden a la receta original.';
    text.after(portionNote);
    let current = 0;
    const timer = document.createElement('div');
    timer.className = 'cooking-timer';
    timer.hidden = true;
    timer.innerHTML = '<p class="timer-label"></p><div class="timer-display" role="timer" aria-live="off">00:00</div><div class="timer-controls"><button type="button" class="button" data-timer-toggle>Iniciar</button><button type="button" class="button button-secondary" data-timer-reset>Reiniciar</button></div><p class="timer-status" role="status" aria-live="polite"></p><p class="timer-help">Al cambiar de paso, el temporizador se pausa. Mantén la página abierta para recibir el aviso.</p>';
    mode.querySelector('.cooking-controls').before(timer);
    const timerLabel = timer.querySelector('.timer-label');
    const display = timer.querySelector('.timer-display');
    const toggle = timer.querySelector('[data-timer-toggle]');
    const resetTimer = timer.querySelector('[data-timer-reset]');
    const timerStatus = timer.querySelector('.timer-status');
    const states = new Map();
    let active = null;
    let interval = null;
    let audio = null;
    const prepareAudio = () => {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!audio && AudioContextClass) audio = new AudioContextClass();
        if (audio?.state === 'suspended') audio.resume().catch(() => {});
      } catch (_) { /* El aviso visual sigue disponible. */ }
    };
    const ring = () => {
      try {
        if (audio?.state === 'running') {
          [0, 0.28, 0.56].forEach(delay => {
            const oscillator = audio.createOscillator();
            const gain = audio.createGain();
            const at = audio.currentTime + delay;
            oscillator.frequency.value = 740;
            gain.gain.setValueAtTime(0.0001, at);
            gain.gain.exponentialRampToValueAtTime(0.12, at + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.2);
            oscillator.connect(gain);
            gain.connect(audio.destination);
            oscillator.start(at);
            oscillator.stop(at + 0.21);
          });
        }
      } catch (_) { /* El aviso visual sigue disponible. */ }
    };
    const showTime = () => {
      const seconds = Math.ceil((active?.remaining || 0) / 1000);
      const pad = n => String(n).padStart(2, '0');
      display.textContent = (seconds >= 3600 ? pad(Math.floor(seconds / 3600)) + ':' : '') + pad(Math.floor(seconds / 60) % 60) + ':' + pad(seconds % 60);
    };
    const stopTick = () => { if (interval !== null) clearInterval(interval); interval = null; };
    const pauseTimer = () => {
      if (active?.deadline) {
        active.remaining = Math.max(0, active.deadline - Date.now());
        active.deadline = null;
      }
      stopTick();
      toggle.textContent = active?.remaining < active?.duration ? 'Continuar' : 'Iniciar';
      showTime();
    };
    const tick = () => {
      if (!active?.deadline) return;
      active.remaining = Math.max(0, active.deadline - Date.now());
      showTime();
      if (!active.remaining) {
        active.deadline = null;
        stopTick();
        toggle.textContent = 'Iniciar de nuevo';
        timerStatus.textContent = 'Tiempo cumplido. Comprueba la preparación antes de continuar.';
        ring();
      }
    };
    const renderTimer = () => {
      pauseTimer();
      active = null;
      const seconds = Number(steps[current]?.dataset.timerSeconds);
      timer.hidden = !seconds;
      timerStatus.textContent = '';
      if (!seconds) return;
      if (!states.has(current)) states.set(current, { duration: seconds * 1000, remaining: seconds * 1000, deadline: null });
      active = states.get(current);
      timerLabel.textContent = 'Temporizador · ' + steps[current].dataset.timerLabel;
      toggle.textContent = active.remaining === 0 ? 'Iniciar de nuevo' : active.remaining < active.duration ? 'Continuar' : 'Iniciar';
      showTime();
    };
    toggle.addEventListener('click', () => {
      if (!active) return;
      if (active.deadline) { pauseTimer(); return; }
      prepareAudio();
      if (!active.remaining) active.remaining = active.duration;
      timerStatus.textContent = '';
      active.deadline = Date.now() + active.remaining;
      toggle.textContent = 'Pausar';
      stopTick();
      interval = setInterval(tick, 250);
      tick();
    });
    resetTimer.addEventListener('click', () => {
      if (!active) return;
      pauseTimer();
      active.remaining = active.duration;
      toggle.textContent = 'Iniciar';
      timerStatus.textContent = '';
      showTime();
    });
    const render = () => {
      renderTimer();
      text.textContent = steps[current]?.textContent || '';
      count.textContent = `Paso ${current + 1} de ${steps.length}`;
      progress.max = steps.length;
      progress.value = current + 1;
      previous.hidden = current === 0;
      next.textContent = current === steps.length - 1 ? 'Terminar ✓' : 'Siguiente →';
      steps.forEach((step, index) => index === current ? step.setAttribute('aria-current', 'step') : step.removeAttribute('aria-current'));
    };
    const leaveCookingMode = () => {
      pauseTimer();
      active = null;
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
