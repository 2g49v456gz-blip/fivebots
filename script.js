// Sæt jeres Discord-invite eller profil-link her. '#' er en pladsholder.
const DISCORD_LINK = 'https://discord.gg/mAXAzWcegF';
const ORDER_DISCORD_LINK = 'https://discord.gg/FUgG5eAFzs';

// Priser for Discord-servere, i kroner. Ret dem her.
// custom vises som "fra X kr." og tæller med som minimum i totalen.
const SERVER_PRICES = {
  community: 150,
  fivem: 200,
  gaming: 150,
  custom: 200,
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function kroner(amount) {
  return new Intl.NumberFormat('da-DK').format(amount) + ' kr.';
}

function priceLabel(amount, from) {
  return (from ? 'fra ' : '') + kroner(amount);
}

function clean(value) {
  return value.replace(/\s+/g, ' ').trim();
}

function cleanBlock(value) {
  return value
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function selected(kind) {
  return [...document.querySelectorAll(`input[data-kind="${kind}"]:checked`)].map((input) => ({
    label: input.dataset.label,
    price: Number(input.dataset.price),
  }));
}

function selectedServer() {
  const input = document.querySelector('#servere input[data-package]:checked');
  if (!input) return null;
  const id = input.dataset.package;
  const price = SERVER_PRICES[id];
  if (price == null) return null;
  return {
    id,
    label: input.dataset.label,
    price,
    from: id === 'custom',
  };
}

function countLabel(featureCount, hasSetup, hasServer) {
  if (!hasServer) {
    if (featureCount === 0 && hasSetup) return 'Kun opsætning';
    if (featureCount === 0) return 'Ingen funktioner valgt';
    const base = featureCount === 1 ? '1 funktion' : featureCount + ' funktioner';
    return hasSetup ? base + ' + opsætning' : base;
  }

  const parts = [];
  if (featureCount === 1) parts.push('1 funktion');
  else if (featureCount > 1) parts.push(featureCount + ' funktioner');
  if (hasSetup) parts.push('opsætning');
  parts.push('Discord-server');
  return parts.join(' + ');
}

function customDetails() {
  return {
    name: clean(document.getElementById('discord-server-name').value),
    type: clean(document.getElementById('discord-server-type').value),
    wishes: cleanBlock(document.getElementById('discord-server-wishes').value),
  };
}

function buildSummary() {
  const features = selected('feature');
  const addons = selected('addon');
  const server = selectedServer();
  const discord = clean(document.getElementById('discord-name').value);
  const serverName = clean(document.getElementById('server-name').value);
  const details = server && server.from ? customDetails() : null;
  const total = [...features, ...addons].reduce((sum, item) => sum + item.price, 0) + (server ? server.price : 0);
  const from = Boolean(server && server.from);
  const lines = ['FiveBots-bestilling', '', 'Funktioner:'];

  if (features.length === 0) lines.push('- (ingen valgt)');
  features.forEach((item) => lines.push('- ' + item.label + ' (' + kroner(item.price) + ')'));

  if (addons.length > 0) {
    lines.push('', 'Tilvalg:');
    addons.forEach((item) => lines.push('- ' + item.label + ' (' + kroner(item.price) + ')'));
  }

  if (server) {
    lines.push('', 'Discord-server:');
    lines.push('- ' + server.label + ' (' + priceLabel(server.price, server.from) + ')');
    if (details) {
      lines.push('  Navn: ' + (details.name || '—'));
      lines.push('  Type: ' + (details.type || '—'));
      lines.push('  Ønsker: ' + (details.wishes ? details.wishes.replace(/\n/g, '\n  ') : '—'));
    }
  }

  lines.push(
    '',
    'I alt: ' + priceLabel(total, from),
    '',
    'Discord-navn: ' + (discord || '—'),
    'Server: ' + (serverName || '—')
  );

  if (from) {
    lines.push('', 'Fra-pris: den endelige pris kan være højere og bekræftes på Discord, før der betales.');
  }

  return { text: lines.join('\n'), total, from, features, addons, server, details, discord, serverName };
}

function render() {
  const state = buildSummary();
  const totalText = priceLabel(state.total, state.from);
  document.getElementById('summary').textContent = state.text;
  document.getElementById('order-total').textContent = totalText;
  document.getElementById('dock-total').textContent = totalText;
  document.getElementById('dock-count').textContent = countLabel(
    state.features.length,
    state.addons.length > 0,
    Boolean(state.server)
  );

  const dockButton = document.getElementById('dock-go');
  if (state.features.length > 0 || state.server) {
    dockButton.textContent = 'Bestil';
    dockButton.dataset.target = 'bestilling';
  } else {
    dockButton.textContent = 'Vælg funktioner';
    dockButton.dataset.target = 'funktioner';
  }

  document.getElementById('server-details').hidden = !(state.server && state.server.from);
  document.getElementById('clear-server').hidden = !state.server;

  const onlyReadyServer = state.server && !state.server.from && state.features.length === 0;
  document.getElementById('server-name').placeholder = onlyReadyServer
    ? 'Navnet på Discord-serveren'
    : 'Navnet på din FiveM-server';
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

function missingCustom(details) {
  if (!details.name) return { id: 'discord-server-name', message: 'Skriv navnet på Discord-serveren.' };
  if (!details.type) return { id: 'discord-server-type', message: 'Skriv, hvilken type server du vil have.' };
  if (!details.wishes) return { id: 'discord-server-wishes', message: 'Skriv, hvad serveren skal indeholde.' };
  return null;
}

async function copyOrder() {
  const state = buildSummary();

  if (state.features.length === 0 && !state.server) {
    showStatus('Vælg mindst én funktion eller en Discord-server.', 'err');
    document.getElementById('funktioner').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    return;
  }

  if (state.server && state.server.from) {
    const missing = missingCustom(state.details);
    if (missing) {
      showStatus(missing.message, 'err');
      const details = document.getElementById('server-details');
      details.hidden = false;
      details.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      document.getElementById(missing.id).focus();
      return;
    }
  }

  const needsServerName = state.features.length > 0 || (state.server && !state.server.from);

  if (!state.discord && needsServerName && !state.serverName) {
    showStatus('Skriv dit Discord-navn og servernavn.', 'err');
    document.getElementById('discord-name').focus();
    return;
  }

  if (!state.discord) {
    showStatus('Skriv dit Discord-navn.', 'err');
    document.getElementById('discord-name').focus();
    return;
  }

  if (needsServerName && !state.serverName) {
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

function applyServerPrices() {
  document.querySelectorAll('[data-server-price]').forEach((el) => {
    const id = el.dataset.serverPrice;
    const price = SERVER_PRICES[id];
    if (price == null) return;
    el.textContent = priceLabel(price, id === 'custom');
  });
  document.getElementById('custom-price-note').textContent =
    'Prisen starter ved ' + kroner(SERVER_PRICES.custom) + '. Vi bekræfter den endelige pris på Discord, før du betaler.';
}

function setupServerPicker() {
  document.getElementById('clear-server').addEventListener('click', () => {
    document.querySelectorAll('#servere input[data-package]').forEach((input) => {
      input.checked = false;
    });
    render();
  });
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
document.getElementById('servere').addEventListener('change', render);
document.getElementById('servere').addEventListener('input', render);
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

applyServerPrices();
setupServerPicker();
setupDiscordLinks();
setupReveal();
render();
