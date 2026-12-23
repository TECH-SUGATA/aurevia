/* Weekly report, care reminders, disease library and account controls. Uses helpers from index.html. */
(() => {
  // General guidance for common houseplant problems.
  const DISEASES = [
    ['Powdery mildew', 'White, flour-like patches on leaves.', 'Remove the worst leaves, move to brighter, airier spot and keep leaves dry. Use a houseplant fungicide if it spreads.', 'Yes'],
    ['Root rot', 'Yellow, drooping leaves, soft stems, sour-smelling soil.', 'Stop watering, cut away brown mushy roots and repot in fresh, free-draining soil.', 'Through shared soil and tools'],
    ['Leaf spot', 'Brown or black spots, often with a yellow ring.', 'Remove spotted leaves, water the soil instead of the leaves and clean your scissors.', 'Yes'],
    ['Rust', 'Orange or brown powdery bumps under leaves.', 'Remove affected leaves, keep foliage dry and keep the plant apart from others.', 'Yes'],
    ['Grey mould (botrytis)', 'Fuzzy grey growth on leaves, stems or flowers.', 'Cut off affected parts, lower humidity and improve air flow.', 'Yes'],
    ['Spider mites', 'Tiny pale dots on leaves and fine webbing.', 'Rinse the leaves, then use insecticidal soap weekly until they are gone.', 'Yes'],
    ['Mealybugs', 'White cottony clumps where leaves join stems.', 'Dab them with rubbing alcohol on a cotton bud and check weekly.', 'Yes'],
    ['Scale', 'Small brown bumps stuck to stems and leaves.', 'Scrape them off gently and treat with horticultural oil.', 'Yes'],
    ['Fungus gnats', 'Small flies around damp soil.', 'Let the top of the soil dry out and use yellow sticky traps.', 'Yes'],
    ['Sunburn', 'Bleached or crispy patches on the side facing the sun.', 'Move out of harsh direct sun. Damaged patches will not turn green again.', 'No'],
  ];
  const el = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };
  const after = (ref, node) => ref.parentNode.insertBefore(node, ref.nextSibling);

  const report = el('<div class="card" id="report" hidden></div>'), care = el('<div class="card" id="care" hidden></div>');
  after($('#tasks').closest('.card'), report); after(report, care);
  const library = el(`<div class="card"><h2>Disease library</h2><input class="fld" id="dq" type="search" placeholder="Search a symptom, e.g. white patches" aria-label="Search plant problems"><div id="dres"></div></div>`);
  $('#scan').appendChild(library);
  const account = el(`<div class="card"><h2>Account</h2><button class="btn ghost" id="outall">Log out of all devices</button>
    <details class="danger"><summary>Delete my account</summary><p class="sub">This permanently removes your plants, readings, scans and devices. It cannot be undone.</p>
    <input class="fld" id="delmail" type="email" autocomplete="off" placeholder="Type your email to confirm" aria-label="Type your email to confirm"><button class="btn del-acc" id="delacc">Delete forever</button></details></div>`);
  $('#me').appendChild(account);

  function drawLibrary() {
    const q = $('#dq').value.trim().toLowerCase();
    const list = DISEASES.filter((d) => d.join(' ').toLowerCase().includes(q));
    $('#dres').innerHTML = list.length
      ? list.map(([name, signs, fix, spreads]) => `<details><summary>${esc(name)}</summary><p><b>Signs:</b> ${esc(signs)}</p><p><b>What to do:</b> ${esc(fix)}</p><p class="lbl">Can spread: ${esc(spreads)}</p></details>`).join('')
      : '<p class="sub">No match. Try a photo scan or ask the assistant.</p>';
  }
  $('#dq').oninput = drawLibrary; drawLibrary();

  const stat = (label, now, before, unit, digits = 0) => {
    const diff = before == null ? null : Number((now - before).toFixed(digits));
    return `<div><span class="lbl">${label}</span><b>${now.toFixed(digits)}${unit}</b><span class="lbl">${diff === null ? '&nbsp;' : diff === 0 ? 'no change' : (diff > 0 ? '▲ ' : '▼ ') + Math.abs(diff) + unit}</span></div>`;
  };
  function drawReport(d) {
    const c = d.current, p = d.previous || {};
    report.hidden = false;
    if (!c) { report.innerHTML = '<h2>This week</h2><p class="sub">Your report appears once the Pi has sent readings.</p>'; return; }
    report.innerHTML = `<div class="row"><h2 style="margin:0">This week</h2><button class="pill" id="rshare">Share</button></div>
      <div class="stats">${stat('In healthy range', c.in_range, p.in_range, '%')}${stat('Avg moisture', c.moisture, p.moisture, '%')}${stat('Waterings', c.waterings, p.waterings, '')}</div>
      <p class="note">Average temperature ${c.temperature.toFixed(1)}°C · ${c.water_ml} ml of water. Arrows compare with the week before.</p>`;
    $('#rshare').onclick = async () => {
      const text = `${d.plant} this week: soil in healthy range ${Math.round(c.in_range)}% of the time, average moisture ${Math.round(c.moisture)}%, watered ${c.waterings} times. (Aurevia)`;
      try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); toast('Report copied'); } } catch (e) {}
    };
  }
  function drawCare(list, id) {
    care.hidden = false;
    care.innerHTML = '<h2>Care reminders</h2><ul class="log">' + list.map((t) => {
      const d = t.due_in_days, when = d < 0 ? `Overdue by ${-d} d` : d === 0 ? 'Due today' : `In ${d} d`;
      return `<li style="align-items:center;justify-content:space-between"><div><b>${esc(t.label)}</b><div class="lbl"${d <= 0 ? ' style="color:var(--bad)"' : ''}>${when}</div></div><button class="pill" data-task="${esc(t.task)}" aria-label="Mark done: ${esc(t.label)}">Done</button></li>`;
    }).join('') + '</ul>';
    care.querySelectorAll('[data-task]').forEach((b) => { b.onclick = async () => {
      try { const next = await call(`/plants/${id}/care/${b.dataset.task}`, 'POST'); if (pid === id) drawCare(next, id); toast('Nice work'); } catch (e) { toast(e.message); }
    }; });
  }

  let shown = '', loadedAt = 0;
  async function refresh() {
    const onHome = $('#home').classList.contains('on');
    const key = user && pid ? `${user.id}:${pid}` : '';
    if (!key) { shown = ''; report.hidden = care.hidden = true; return; }
    if (!onHome) { shown = ''; return; }
    if (key === shown && Date.now() - loadedAt < 60000) return;
    if (key !== shown) report.hidden = care.hidden = true;
    shown = key; loadedAt = Date.now();
    const id = pid;
    try {
      const [r, c] = await Promise.all([call(`/plants/${id}/report`), call(`/plants/${id}/care`)]);
      if (shown === key) { drawReport(r); drawCare(c, id); }
    } catch (e) { shown = ''; }
  }
  setInterval(refresh, 1000);

  const leave = () => location.reload(); // start clean, with nothing from this account left on screen
  $('#outall').onclick = async () => {
    if (!confirm('Log out on every phone and computer, including this one?')) return;
    try { await dropPush().catch(() => {}); await call('/account/logout-all', 'POST'); location.hash = 'auth'; leave(); } catch (e) { toast(e.message); }
  };
  $('#delacc').onclick = async () => {
    if (!confirm('Delete your account and all of its data forever?')) return;
    try {
      await call('/account/delete', 'POST', { email: $('#delmail').value });
      try { localStorage.removeItem('aurevia_thumbs_' + user.id); localStorage.removeItem('aurevia_pid'); } catch (e) {}
      location.hash = 'auth'; leave();
    } catch (e) { toast(e.message); }
  };
})();
