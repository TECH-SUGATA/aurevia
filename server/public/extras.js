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
  const secret = el(`<div class="card"><h2>Password</h2><p class="sub" style="margin:0 0 12px">Set a password to log in with your email. Forgot it, or only used Google? Tap Save with Google.</p>
    <form id="pwform" novalidate><input class="fld" id="pwold" type="password" autocomplete="current-password" placeholder="Current password" aria-label="Current password"><input class="fld" id="pwnew" type="password" autocomplete="new-password" maxlength="200" placeholder="New password (8 or more characters)" aria-label="New password"><button class="btn" id="pwsave">Save password</button><button type="button" class="btn ghost" id="pwgoogle">Save with Google</button></form></div>`);
  account.before(secret);
  const savePassword = async (current) => {
    const password = $('#pwnew').value;
    if (password.length < 8) return toast('Password must be at least 8 characters');
    try {
      let credential;
      if (!current) {
        if (!googleReady) return toast('Google sign-in is not ready. Type your current password.');
        // The popup must open straight from the click, so nothing is awaited before this line.
        const result = await firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider());
        credential = await result.user.getIdToken();
        await firebase.auth().signOut();
      }
      await call('/auth/password', 'POST', { password, current, credential });
      $('#pwnew').value = $('#pwold').value = ''; toast('Password saved. You can now log in with your email.');
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') toast(err.code ? 'Google sign-in failed (' + err.code + ')' : err.message === 'Current password is wrong' ? 'Current password is wrong. Tap Save with Google instead.' : err.message);
    }
  };
  $('#pwform').onsubmit = (e) => { e.preventDefault(); const current = $('#pwold').value; if (!current) return toast('Type your current password, or tap Save with Google'); savePassword(current); };
  $('#pwgoogle').onclick = () => savePassword(''); // ignores the box, which browsers often fill with an old password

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
    report.innerHTML = `<div class="row"><h2 style="margin:0">This week</h2><span><button class="pill" id="rpdf">PDF</button> <button class="pill" id="rshare">Share</button></span></div>
      <div class="stats">${stat('In healthy range', c.in_range, p.in_range, '%')}${stat('Avg moisture', c.moisture, p.moisture, '%')}${stat('Waterings', c.waterings, p.waterings, '')}</div>
      <p class="note">Average temperature ${c.temperature.toFixed(1)}°C · ${c.water_ml} ml of water. Arrows compare with the week before.</p>`;
    $('#rpdf').onclick = () => printReport(d);
    $('#rshare').onclick = async () => {
      const text = `${d.plant} this week: soil in healthy range ${Math.round(c.in_range)}% of the time, average moisture ${Math.round(c.moisture)}%, watered ${c.waterings} times. (Aurevia)`;
      try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); toast('Report copied'); } } catch (e) {}
    };
  }
  function drawCare(list, id) {
    careData = list;
    care.hidden = false;
    care.innerHTML = '<h2>Care reminders</h2><ul class="log">' + list.map((t) => {
      const d = t.due_in_days, when = d < 0 ? `Overdue by ${-d} d` : d === 0 ? 'Due today' : `In ${d} d`;
      return `<li style="align-items:center;justify-content:space-between"><div><b>${esc(t.label)}</b><div class="lbl"${d <= 0 ? ' style="color:var(--bad)"' : ''}>${when}</div></div><button class="pill" data-task="${esc(t.task)}" aria-label="Mark done: ${esc(t.label)}">Done</button></li>`;
    }).join('') + '</ul>';
    care.querySelectorAll('[data-task]').forEach((b) => { b.onclick = async () => {
      try { const next = await call(`/plants/${id}/care/${b.dataset.task}`, 'POST'); if (pid === id) drawCare(next, id); toast('Nice work'); } catch (e) { toast(e.message); }
    }; });
  }

  // ---- Plant picture and photo timeline ----
  let careData = [], avatars = {}, avatarUser = null;
  const day = (t) => new Date(t.replace(' ', 'T') + 'Z').toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  const photos = el('<div class="card" id="photos" hidden></div>'); after(care, photos);
  const pic = el('<button type="button" class="pic" id="pic" aria-label="Set plant picture" hidden></button>');
  $('#pn').closest('.row').prepend(pic);
  const avatarInput = el('<input type="file" accept="image/*" hidden>'), photoInput = el('<input type="file" accept="image/*" hidden>');
  const viewer = el('<div class="viewer" hidden role="dialog" aria-label="Plant photo"><img alt="Plant photo"><span class="lbl"></span><button class="btn del-acc" id="vdel">Delete photo</button><button class="btn ghost" id="vclose" style="color:#fff">Close</button></div>');
  document.body.append(avatarInput, photoInput, viewer);
  const jpegOf = async (file, max, quality) => { const img = await loadImage(file); return shrink(img, img.naturalWidth, img.naturalHeight, max).toDataURL('image/jpeg', quality); };

  function drawAvatar() {
    const src = avatars[pid];
    pic.hidden = !(user && pid);
    if (pic.dataset.src !== (src || '-')) { pic.dataset.src = src || '-'; pic.innerHTML = src ? `<img src="${esc(src)}" alt="">` : '📷'; }
    $$('#glist .garden').forEach((li) => {
      const a = avatars[li.dataset.id];
      if (a && !li.querySelector('.gpic')) li.firstElementChild.insertAdjacentHTML('beforebegin', `<img class="gpic" src="${esc(a)}" alt="">`);
    });
  }
  pic.onclick = () => avatarInput.click();
  avatarInput.onchange = async () => {
    const file = avatarInput.files[0], id = pid; avatarInput.value = '';
    if (!file) return;
    try {
      const image = await jpegOf(file, 192, 0.8);
      await call(`/plants/${id}/avatar`, 'PUT', { image }); avatars[id] = image;
      $$('#glist .gpic').forEach((g) => g.remove()); drawAvatar(); toast('Plant picture saved');
    } catch (e) { toast(e.message); }
  };

  function drawPhotos(list, id) {
    photos.hidden = false;
    photos.innerHTML = `<h2>Growth timeline</h2><p class="sub" style="margin:0">Add a photo each week to see your plant grow.</p>
      ${list.length ? `<div class="shots">${list.map((p) => `<button type="button" data-ph="${Number(p.id)}"><img src="${esc(p.thumb)}" alt="Photo from ${esc(day(p.created_at))}">${esc(day(p.created_at))}</button>`).join('')}</div>` : ''}
      <button class="btn ghost" id="addph">Add photo</button>`;
    $('#addph').onclick = () => { photoInput.dataset.id = id; photoInput.click(); };
    photos.querySelectorAll('[data-ph]').forEach((b) => { b.onclick = async () => {
      try {
        const { image } = await call(`/plants/${id}/photos/${b.dataset.ph}`);
        viewer.querySelector('img').src = image; viewer.querySelector('.lbl').textContent = b.textContent; viewer.hidden = false;
        $('#vdel').onclick = async () => {
          if (!confirm('Delete this photo?')) return;
          try { await call(`/plants/${id}/photos/${b.dataset.ph}`, 'DELETE'); viewer.hidden = true; await reloadPhotos(id); } catch (e) { toast(e.message); }
        };
      } catch (e) { toast(e.message); }
    }; });
  }
  const reloadPhotos = async (id) => { const list = await call(`/plants/${id}/photos`); if (pid === id) drawPhotos(list, id); };
  $('#vclose').onclick = () => { viewer.hidden = true; };
  photoInput.onchange = async () => {
    const file = photoInput.files[0], id = Number(photoInput.dataset.id); photoInput.value = '';
    if (!file) return;
    try {
      await call(`/plants/${id}/photos`, 'POST', { image: await jpegOf(file, 900, 0.75), thumb: await jpegOf(file, 160, 0.7) });
      await reloadPhotos(id); toast('Photo added');
    } catch (e) { toast(e.message); }
  };

  // ---- PDF report: fills a print-only page; the browser saves it as PDF ----
  const paper = el('<div id="printarea"></div>'); document.body.appendChild(paper);
  function printReport(d) {
    const c = d.current, p = d.previous, v = (x, unit, n = 0) => (x == null ? '–' : x.toFixed(n) + unit);
    const line = (name, key, unit, n) => `<tr><td>${name}</td><td>${v(c[key], unit, n)}</td><td>${v(p?.[key], unit, n)}</td></tr>`;
    paper.innerHTML = `${avatars[pid] ? `<img src="${esc(avatars[pid])}" alt="">` : ''}<h1>Aurevia plant report</h1><p><b>${esc(d.plant)}</b> · ${esc(new Date().toLocaleDateString())}</p>
      <table><tr><th>Measure</th><th>This week</th><th>Week before</th></tr>${line('In healthy range', 'in_range', '%')}${line('Average moisture', 'moisture', '%')}${line('Average temperature', 'temperature', ' °C', 1)}${line('Waterings', 'waterings', '')}${line('Water used', 'water_ml', ' ml')}</table>
      <h2>Care reminders</h2><table><tr><th>Task</th><th>Due in (days)</th></tr>${careData.map((t) => `<tr><td>${esc(t.label)}</td><td>${Number(t.due_in_days)}</td></tr>`).join('')}</table>`;
    setTimeout(() => window.print(), 150);
  }

  // ---- Install on the home screen ----
  const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const install = el('<div class="card" id="icard"><h2>Install app</h2><p class="sub" style="margin:0 0 12px">Add Aurevia to your home screen and open it like any other app.</p><button class="btn" id="ibtn">Install Aurevia</button><p class="note" id="ihelp" hidden></p></div>');
  if (!installed()) account.before(install);
  let prompt = null;
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); prompt = e; });
  addEventListener('appinstalled', () => install.remove());
  const askInstall = async (help) => {
    if (prompt) { prompt.prompt(); await prompt.userChoice; prompt = null; return; }
    help.hidden = false;
    help.textContent = /iphone|ipad|ipod/i.test(navigator.userAgent)
      ? 'In Safari, tap the Share button, then "Add to Home Screen".'
      : 'Open your browser menu, then choose "Install app" or "Add to Home screen".';
  };
  install.querySelector('#ibtn').onclick = () => askInstall(install.querySelector('#ihelp'));
  // The same thing on the login page, before anyone has an account.
  if (!installed()) {
    const get = el('<div style="margin-top:14px"><button type="button" class="btn ghost" id="dlbtn">⬇ Download app</button><p class="note" id="dlhelp" hidden></p></div>');
    $('#auth').appendChild(get);
    get.querySelector('#dlbtn').onclick = () => askInstall(get.querySelector('#dlhelp'));
    addEventListener('appinstalled', () => get.remove());
  }
  $('#auth').appendChild(el('<ul class="perks"><li>🌿 Live plant health</li><li>🍃 AI leaf scan</li><li>💧 Auto watering</li></ul>'));

  let shown = '', loadedAt = 0;
  async function refresh() {
    const onHome = $('#home').classList.contains('on');
    const key = user && pid ? `${user.id}:${pid}` : '';
    if (!key) { shown = ''; avatarUser = null; avatars = {}; report.hidden = care.hidden = photos.hidden = pic.hidden = viewer.hidden = true; paper.innerHTML = ''; return; }
    if (avatarUser !== user.id) { avatarUser = user.id; call('/avatars').then((a) => { avatars = a; }).catch(() => { avatarUser = null; }); }
    drawAvatar();
    if (!onHome) { shown = ''; return; }
    if (key === shown && Date.now() - loadedAt < 60000) return;
    if (key !== shown) report.hidden = care.hidden = photos.hidden = true;
    shown = key; loadedAt = Date.now();
    const id = pid;
    try {
      const [r, c, ph] = await Promise.all([call(`/plants/${id}/report`), call(`/plants/${id}/care`), call(`/plants/${id}/photos`)]);
      if (shown === key) { drawReport(r); drawCare(c, id); drawPhotos(ph, id); }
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
