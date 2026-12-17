// Sæt jeres Discord-invite eller profil-link her. '#' er en pladsholder.
const DISCORD_LINK = 'https://discord.gg/mAXAzWcegF';
const ORDER_DISCORD_LINK = 'https://discord.gg/FUgG5eAFzs';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function kroner(amount) {
  return new Intl.NumberFormat('da-DK').format(amount) + ' kr.';
}

function clean(value) {
  return value.replace(/\s+/g, ' ').trim();
}

function selected(kind) {
  return [...document.querySelectorAll(`input[data-kind="${kind}"]:checked`)].map((input) => ({
    label: input.dataset.label,
    price: Number(input.dataset.price),
  }));
}

function countLabel(featureCount, hasSetup) {
  if (featureCount === 0 && hasSetup) return 'Kun opsætning';
  if (featureCount === 0) return 'Ingen funktioner valgt';
  const base = featureCount === 1 ? '1 funktion' : featureCount + ' funktioner';
  return hasSetup ? base + ' + opsætning' : base;
}

function buildSummary() {
  const features = selected('feature');
  const addons = selected('addon');
  const discord = clean(document.getElementById('discord-name').value);
  const server = clean(document.getElementById('server-name').value);
  const total = [...features, ...addons].reduce((sum, item) => sum + item.price, 0);
  const lines = ['FiveBots-bestilling', '', 'Funktioner:'];

  if (features.length === 0) lines.push('- (ingen valgt)');
  features.forEach((item) => lines.push('- ' + item.label + ' (' + kroner(item.price) + ')'));

  if (addons.length > 0) {
    lines.push('', 'Tilvalg:');
    addons.forEach((item) => lines.push('- ' + item.label + ' (' + kroner(item.price) + ')'));
  }

  lines.push(
    '',
    'I alt: ' + kroner(total),
    '',
    'Discord-navn: ' + (discord || '—'),
    'Server: ' + (server || '—')
  );

  return { text: lines.join('\n'), total, features, addons, discord, server };
}

function render() {
  const state = buildSummary();
  document.getElementById('summary').textContent = state.text;
  document.getElementById('order-total').textContent = kroner(state.total);
  document.getElementById('dock-total').textContent = kroner(state.total);
  document.getElementById('dock-count').textContent = countLabel(state.features.length, state.addons.length > 0);

  const dockButton = document.getElementById('dock-go');
  if (state.features.length > 0) {
    dockButton.textContent = 'Bestil';
    dockButton.dataset.target = 'bestilling';
  } else {
    dockButton.textContent = 'Vælg funktioner';
    dockButton.dataset.target = 'funktioner';
  }
}

function showStatus(message, kind) {
  const status = document.getElementById('order-status');
  status.textContent = message;
  status.dataset.kind = kind;
}

function copyWithSelection(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.left = '-9999px';
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  if (!ok) throw new Error('copy failed');
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      copyWithSelection(text);
      return;
    }
  }

  copyWithSelection(text);
}

async function copyOrder() {
  const state = buildSummary();

  if (state.features.length === 0) {
    showStatus('Vælg mindst én funktion.', 'err');
    document.getElementById('funktioner').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    return;
  }

  if (!state.discord && !state.server) {
    showStatus('Skriv dit Discord-navn og servernavn.', 'err');
    document.getElementById('discord-name').focus();
    return;
  }

  if (!state.discord) {
    showStatus('Skriv dit Discord-navn.', 'err');
    document.getElementById('discord-name').focus();
    return;
  }

  if (!state.server) {
    showStatus('Skriv servernavnet.', 'err');
    document.getElementById('server-name').focus();
    return;
  }

  try {
    await copyText(state.text);
    showStatus('Bestillingen er kopieret. Send den til os på Discord, så svarer vi.', 'ok');
    const button = document.getElementById('copy-btn');
    button.textContent = 'Kopieret';
    window.setTimeout(() => {
      button.textContent = 'Kopiér bestilling';
    }, 1800);
  } catch (error) {
    showStatus('Kunne ikke kopiere automatisk. Markér opsummeringen, og kopiér den selv.', 'err');
  }
}

function setupDiscordLinks() {
  document.querySelectorAll('[data-discord-link]').forEach((link) => {
    const href = link.closest('#bestilling') ? ORDER_DISCORD_LINK : DISCORD_LINK;
    const realLink = /^https?:\/\//i.test(href);
    link.href = href;
    if (realLink) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      return;
    }
    link.classList.add('is-pending');
    link.addEventListener('click', (event) => event.preventDefault());
  });
}

function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('in'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -32px 0px' });

  items.forEach((item) => observer.observe(item));
}

document.getElementById('order-form').addEventListener('submit', (event) => {
  event.preventDefault();
  copyOrder();
});

document.getElementById('funktioner').addEventListener('change', render);
['discord-name', 'server-name'].forEach((id) => {
  document.getElementById(id).addEventListener('input', render);
});

document.getElementById('dock-go').addEventListener('click', () => {
  const target = document.getElementById(document.getElementById('dock-go').dataset.target);
  target.scrollIntoView({
    behavior: reduceMotion ? 'auto' : 'smooth',
    block: target.id === 'bestilling' ? 'center' : 'start',
  });
});

setupDiscordLinks();
setupReveal();
render();
