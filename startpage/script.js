// Clock & Date
function tick() {
  const now = new Date();
  document.getElementById('clock').textContent =
    String(now.getHours()).padStart(2,'0') + ':' +
    String(now.getMinutes()).padStart(2,'0');
  const days   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  document.getElementById('date').textContent =
    days[now.getDay()] + ' ' + now.getDate() + ' ' +
    months[now.getMonth()] + ' ' + now.getFullYear();
}

function scheduleNext() {
  const now = new Date();
  const ms = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();
  setTimeout(() => { tick(); scheduleNext(); }, ms);
}

tick();
scheduleNext();

// Greeter
(function greeter() {
  const h = new Date().getHours();
  const msg = h < 12 ? 'Good morning'
            : h < 18 ? 'Good afternoon'
            :           'Good evening';
  document.getElementById('greeter').textContent = msg;
})();

// Search engines
const engines = {
  'gh ':  'https://github.com/search?q=',
  'yt ':  'https://youtube.com/results?search_query=',
  'ddg ': 'https://duckduckgo.com/?q=',
  'nix ': 'https://search.nixos.org/packages?query=',
  'tr ':  'https://translate.google.com/?sl=auto&tl=vi&op=translate&text=',
  'od':   'https://wiki.osdev.org/',
  'lk':   'https://linkedin.com',
  'gm':   'https://mail.google.com',
  'di':   'https://discord.com/app',
  're':   'https://www.reddit.com',
  'cd':   'https://claude.ai',
  'ch':   'https://chatgpt.com',
  'va':   'https://vim-adventures.com',
};
const def = 'https://duckduckgo.com/?q=';

const hints = {
  'gh ':  'GitHub Search',
  'yt ':  'YouTube',
  'ddg ': 'DuckDuckGo',
  'nix ': 'NixOS Packages',
  'tr ':  'Translate → VI',
};

const input  = document.getElementById('search');
const hintEl = document.getElementById('search-hint');

input.addEventListener('input', () => {
  const val = input.value;
  let shown = '';
  for (const [p, label] of Object.entries(hints)) {
    if (val.startsWith(p)) {
      shown = label;
      break;
    }
    if (val.length > 0 && p.startsWith(val)) {
      shown = p.trimEnd() + ' — ' + label;
      break;
    }
  }
  hintEl.textContent = shown;
});

input.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const val = input.value.trim();
  if (!val) return;
  let url = null;
  for (const [p, b] of Object.entries(engines)) {
    if (val.startsWith(p)) {
      const q = val.slice(p.length).trim();
      url = q ? b + encodeURIComponent(q) : b;
      break;
    }
  }
  if (!url) url = (val.includes('.') && !val.includes(' '))
    ? 'https://' + val
    : def + encodeURIComponent(val);
  window.location.href = url;
});
