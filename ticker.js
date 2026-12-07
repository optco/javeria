// Properties ticker — add <script src="ticker.js"></script> after config.js / javascript.js in index.html
(async function () {
  const bar = document.getElementById('ticker-bar');
  const track = document.getElementById('ticker-track');
  if (!bar || !track) return;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  let items = [];
  try {
    const res = await fetch('properties.json?v=' + Date.now(), { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      items = (data.properties || []).map(p => ({
        text: [p.title, p.suburb].filter(Boolean).join(' · '),
        price: p.price || '',
        url: p.url
      }));
    }
  } catch (e) { console.warn('ticker: properties.json not available', e); }

  // Fallback: use the listing links already in config.js
  if (!items.length && typeof AGENT_CONFIG !== 'undefined') {
    const L = AGENT_CONFIG.listings || {};
    if (L.forSale) items.push({ text: L.forSale.count + ' properties for sale', price: '', url: L.forSale.url });
    if (L.toRent)  items.push({ text: L.toRent.count + ' properties to rent',  price: '', url: L.toRent.url });
    if (L.evolate) items.push({ text: 'Full portfolio on Evolate',            price: '', url: L.evolate.url });
  }
  if (!items.length) { bar.hidden = true; return; }

  const html = items.map(p => `
    <a class="ticker-item" href="${esc(p.url)}" target="_blank" rel="noopener">
      <i class="fas fa-house"></i><span>${esc(p.text)}</span>
      ${p.price ? `<span class="tk-price">${esc(p.price)}</span>` : ''}
      <span class="tk-sep">◆</span>
    </a>`).join('');

  // Duplicate once so the -50% loop is seamless
  track.innerHTML = html + html;
  track.style.setProperty('--ticker-duration', Math.max(20, items.length * 6) + 's');
})();
