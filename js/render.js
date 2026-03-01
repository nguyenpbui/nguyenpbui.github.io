/* ============================================================
   render.js — Reads data.js and builds the page HTML
   You should NOT need to edit this file.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const d = SITE_DATA;

  // ── HEAD / META ───────────────────────────────────────────
  document.title = `${d.name} | ${d.title}`;

  // ── NAV ───────────────────────────────────────────────────
  const nameParts = d.name.split(' ');
  const lastName = nameParts.pop();
  document.getElementById('nav-logo').innerHTML = `${nameParts.join(' ')} <span>${lastName}</span>`;

  // ── HERO ──────────────────────────────────────────────────
  document.getElementById('hero-title').innerHTML = `${nameParts.join(' ')}<br/><span>${lastName}</span>`;
  document.getElementById('hero-eyebrow').textContent = d.title;
  document.getElementById('hero-tagline').textContent = d.tagline;
  document.getElementById('hero-cv-btn').href = d.cv_file;

  const photoEl = document.getElementById('profile-photo');
  if (d.photo) {
    photoEl.innerHTML = `<img src="${d.photo}" alt="${d.name}" onerror="this.parentElement.innerHTML='👤'"/>`;
  } else {
    photoEl.textContent = '👤';
  }
  document.getElementById('card-name').textContent = d.name;
  document.getElementById('card-affil').textContent = d.affiliation;
  document.getElementById('card-tags').innerHTML = d.tags.map(t => `<span class="card-tag">${t}</span>`).join('');

  // ── STATS ─────────────────────────────────────────────────
  document.getElementById('stats-grid').innerHTML = d.stats.map(s => `
    <div class="stat-box">
      <div class="stat-num">${s.number.replace('+', '<span>+</span>')}</div>
      <div class="stat-lbl">${s.label}</div>
    </div>`).join('');

  // ── ABOUT ─────────────────────────────────────────────────
  document.getElementById('about-text').innerHTML = d.about.map(p => `<p>${p}</p>`).join('');

  // ── PUBLICATIONS ─────────────────────────────────────────
  function pubThumb(pub) {
    const fallbackYear = pub.year || '📄';
    const caption = pub.title;
    return `<div class="pub-thumb" onclick="openLightbox(this, event)" data-caption="${caption.replace(/"/g, '&quot;')}">
      <img src="${pub.image}" alt="${pub.title}"
           onerror="this.parentElement.innerHTML='<div class=pub-thumb-placeholder><div class=pub-thumb-year>${fallbackYear}</div><div class=pub-thumb-hint>Add image</div></div>'; this.parentElement.style.cursor='default';"/>
    </div>`;
  }

  function pubRow(pub, isPreprint) {
    const badge  = pub.badge ? `<span class="pub-badge oral"> · ${pub.badge}</span>` : '';
    const doi    = pub.doi   ? ` · <a href="${pub.doi}" target="_blank">DOI ↗</a>` : '';
    const typeLabel = isPreprint ? 'Preprint' : pub.type.charAt(0).toUpperCase() + pub.type.slice(1);
    const typeClass = isPreprint ? 'preprint' : pub.type;

    // Extra info shown on expand — edit "abstract" field in data.js to add abstracts
    const abstract = pub.abstract
      ? `<div class="pub-extra">
           <div class="pub-extra-label">Abstract</div>
           ${pub.abstract}
         </div>`
      : `<div class="pub-extra">
           <div class="pub-extra-label">Details</div>
           ${pub.venue || 'Under Review'}${pub.badge ? ' · ' + pub.badge : ''}
           ${pub.doi ? ` · <a href="${pub.doi}" target="_blank">View paper ↗</a>` : ''}
         </div>`;

    return `
      <div class="pub-row">
        ${pubThumb(pub)}
        <div class="pub-info">
          <h4>${pub.title}</h4>
          <p>${pub.authors} · <em>${pub.venue || 'Under Review'}</em>${badge}${doi}</p>
          ${abstract}
        </div>
        <span class="pub-type ${typeClass}">${typeLabel}</span>
        <span class="pub-expand-hint">Click to collapse ↑</span>
      </div>`;
  }

  document.getElementById('pub-list').innerHTML      = d.publications.map(p => pubRow(p, false)).join('');
  document.getElementById('preprint-list').innerHTML = d.preprints.map(p => pubRow(p, true)).join('');

  // ── PROJECTS ─────────────────────────────────────────────
  // document.getElementById('projects-grid').innerHTML = d.projects.map((p, i) => `
  //   <div class="proj-card reveal${i % 2 === 1 ? ' reveal-delay-1' : ''}" >
  //     <div class="proj-icon">${p.icon}</div>
  //     <h4>${p.title}</h4>
  //     <p>${p.description}</p>
  //     <a href="${p.link}" ${p.link.startsWith('http') ? 'target="_blank"' : ''} class="proj-link"
  //       >${p.linkText} →</a>
  //     <span class="zoom-hint">Click to collapse ↑</span>
  //   </div>`).join('');
  document.getElementById('projects-grid').innerHTML = d.projects.map((p, i) => {
  const caption = (p.title || '').replace(/"/g, '&quot;');
  const thumb = `<div class="proj-thumb" onclick="openLightbox(this, event)" data-caption="${caption}">
    <img src="${p.image || ''}" alt="${p.title}"
          onerror="this.parentElement.innerHTML='<div class=proj-thumb-placeholder><div class=proj-thumb-icon>${p.icon}</div><div class=proj-thumb-hint>images/proj_filename.jpg</div></div>'; this.parentElement.style.cursor='default';"/>
  </div>`;
  return `
    <div class="proj-card reveal${i % 2 === 1 ? ' reveal-delay-1' : ''}">
      ${thumb}
      <div class="proj-body">
        <h4>${p.title}</h4>
        <p>${p.description}</p>
        <a href="${p.link}" ${p.link.startsWith('http') ? 'target="_blank"' : ''} class="proj-link">${p.linkText} →</a>
      </div>
    </div>`;
}).join('');

  // ── CV — EDUCATION ───────────────────────────────────────
  document.getElementById('cv-education').innerHTML = d.education.map(e => `
    <div class="cv-item">
      <div class="cv-year">${e.years}</div>
      <div>
        <h4>${e.degree}</h4>
        <p>${e.institution}</p>
        ${(e.highlights || []).map(h => `<p class="cv-detail ${h.style}">${h.text}</p>`).join('')}
      </div>
    </div>`).join('');

  // ── CV — EXPERIENCE ──────────────────────────────────────
  document.getElementById('cv-experience').innerHTML = d.experience.map(e => `
    <div class="cv-item">
      <div class="cv-year">${e.years}</div>
      <div>
        <h4>${e.role}</h4>
        <p>${e.org}</p>
        ${e.detail ? `<p class="cv-detail sub">${e.detail}</p>` : ''}
      </div>
    </div>`).join('');

  // ── CV — AWARDS ──────────────────────────────────────────
  document.getElementById('cv-awards').innerHTML = d.awards.map(a => `
    <div class="cv-item">
      <div class="cv-year">${a.year}</div>
      <div>
        <h4>${a.title}</h4>
        ${a.org ? `<p>${a.org}</p>` : ''}
      </div>
    </div>`).join('');

  // ── CV — PATENTS ──────────────────────────────────────────
  document.getElementById('cv-patents').innerHTML = d.patents.map(a => `
    <div class="cv-item">
      <div class="cv-year">${a.year}</div>
      <div>
        <h4>${a.title}</h4>
        ${a.org ? `<p>${a.org}</p>` : ''}
      </div>
    </div>`).join('');

  // ── CV — ACTIVITIES ──────────────────────────────────────
  document.getElementById('cv-activities').innerHTML = d.activities.map(a => `
    <div class="cv-item">
      <div class="cv-year">${a.role}</div>
      <div>
        <h4>${a.title}</h4>
        ${a.detail ? `<p>${a.detail}</p>` : ''}
      </div>
    </div>`).join('');

  // ── CV — SKILLS & LANGUAGES ──────────────────────────────
  document.getElementById('cv-skills').innerHTML    = d.skills.map(s => `<span class="sk">${s}</span>`).join('');
  document.getElementById('cv-languages').innerHTML = d.languages.map(l => `<span class="sk">${l}</span>`).join('');
  document.getElementById('cv-download').href       = d.cv_file;

  // ── CONTACT ──────────────────────────────────────────────
  document.getElementById('contact-intro').textContent = d.contact_intro;
  document.getElementById('contact-links').innerHTML = d.contact_links.map(l => `
    <a href="${l.href}" ${l.href.startsWith('http') ? 'target="_blank"' : ''} class="c-link">
      <div class="c-link-icon">${l.icon}</div>
      <div>
        <div>${l.display}</div>
        <div class="c-link-label">${l.sublabel}</div>
      </div>
    </a>`).join('');

  // ── FOOTER ───────────────────────────────────────────────
  document.getElementById('footer-name').textContent = `© ${new Date().getFullYear()} ${d.name}. All rights reserved.`;
});
