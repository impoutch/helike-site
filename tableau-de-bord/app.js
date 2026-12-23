globalThis.JRI18n={lang:'fr',locale:()=>'fr-CA',t:(k)=>({'filters.none':'Aucun','count.none':'non détecté','filter.subjects':'Sujet du thésaurus','ai.base':'Outil IA','pin.and':'et'}[k]||k)};
/* Formats d'export : CSV (Excel français), annexe (éléments PRISMA-S, Markdown), sauvegarde JSON. */
(function () {
  'use strict';

  const pad = (n) => String(n).padStart(2, '0');
  const T = (k, ...a) => (globalThis.JRI18n ? globalThis.JRI18n.t(k, ...a) : k);
  const LOC = () => (globalThis.JRI18n ? globalThis.JRI18n.locale() : 'fr-CA');

  function fmtDate(iso) {
    const d = new Date(iso);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function fmtFilters(filters) {
    if (!filters || !filters.length) return T('filters.none');
    // ponctuation selon la langue de l'interface : « Langue : English ; … » en français, « Langue: English; … » en anglais
    const fr = !(globalThis.JRI18n && globalThis.JRI18n.lang === 'en');
    return filters.map((f) => `${f.label}${fr ? ' :' : ':'} ${f.value}`).join(fr ? ' ; ' : '; ');
  }

  // ProQuest écrit les sujets choisis dans le thésaurus ou les facettes en syntaxe de champ :
  // MAINSUBJECT.EXACT("Teaching Methods"), SU.EXPLODE("Reading"), MESH.EXACT(…).
  // Affichage : seulement les mots-clés dans l'équation, les sujets du thésaurus en filtre.
  // L'équation exacte de ProQuest reste enregistrée telle quelle (equationRaw).
  function splitSubjects(eq) {
    const terms = [];
    const equation = String(eq || '').replace(
      /\b(?:MAINSUBJECT|MJSUB|SU|SUBJECT|MESH|MJMESH)\.(?:EXACT|EXPLODE)(?:\.EXPLODE)?\(\s*("[^"]+"|[^()]+?)\s*\)/gi,
      (_, t) => {
        const term = t.replace(/^"|"$/g, '').trim();
        if (!terms.includes(term)) terms.push(term);
        return /\s/.test(term) ? `"${term}"` : term;
      });
    return { equation, terms };
  }
  // Pour les exports (annexe, CSV, PRISMA) : l'équation exacte de la base, qui relance la même recherche ;
  // les sujets du thésaurus y sont déjà, on ne les répète pas en filtre.
  const exactEq = (e) => e.equationRaw || e.equation;
  const exactFilters = (e) => (e.equationRaw ? (e.filters || []).filter((f) => !/^thesaurus=/.test(f.raw || '')) : e.filters);

  function fmtCount(e) {
    if (e.count == null) return T('count.none');
    return e.count.toLocaleString(LOC()) + (/environ|about|plus de|more than/i.test(e.countRaw || '') ? ' (approx.)' : '');
  }

  function csvCell(v) {
    let s = v == null ? '' : String(v);
    // Excel lit = + - @ en début de cellule comme une formule : une apostrophe force le texte
    if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }

  /*
   * Remet une recherche dans la forme attendue avant affichage ou restauration.
   * Une sauvegarde abîmée ou modifiée à la main ne doit jamais bloquer l'affichage du journal.
   * Renvoie null si la recherche est inutilisable (pas d'identifiant, de date ou de plateforme).
   */
  // Entrée encore sans icône (téléchargement pas fini ou page quittée trop vite) :
  // on montre l'icône d'une autre recherche de la même plateforme
  // « Outil IA » est enregistré en français dans la base des outils IA : affiché dans la langue de l'interface
  function baseLabel(e) {
    const b = (e && e.base) || '';
    return e && e.ai ? b.replace(/^Outil IA/, T('ai.base')) : b;
  }

  // « Plateforme — base » quand la base diffère de la plateforme (ProQuest — ERIC), sinon la plateforme seule
  function platformBase(e) {
    const b = baseLabel(e);
    return b && b !== e.platform ? `${e.platform} — ${b}` : e.platform;
  }

  function shareIcons(list) {
    const byPlatform = {};
    for (const e of list) if (e.icon && !byPlatform[e.platform]) byPlatform[e.platform] = e.icon;
    for (const e of list) if (!e.icon && byPlatform[e.platform]) e.icon = byPlatform[e.platform];
    return list;
  }

  // Érudit ajoute à l'adresse tous les champs vides de la recherche avancée et ses réglages par défaut :
  // on les retire pour garder une adresse lisible, qui relance exactement la même recherche.
  function tidyUrl(url) {
    if (!/^https?:\/\/(www\.)?erudit\.org\//i.test(url) || url.indexOf('?') < 0) return url;
    const [base, query] = url.split('?');
    const parts = query.split('&').filter(Boolean);
    const has = (k) => parts.some((p) => p.split('=')[0] === k && p.split('=')[1]);
    const kept = parts.filter((p) => {
      const [k, v] = p.split('=');
      const m = k.match(/^advanced_search_(operator|field)(\d+)$/);
      if (m) return has('advanced_search_term' + m[2]);
      if (k === 'basic_search_field' && v === 'all') return false;
      if (k === 'sort_by' && v === 'relevance') return false;
      if (k === 'page_size') return false;
      return true;
    });
    return base + (kept.length ? '?' + kept.join('&') : '');
  }

  function normalizeEntry(e) {
    if (!e || typeof e !== 'object' || Array.isArray(e)) return null;
    const str = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v));
    const out = Object.assign({}, e);
    if (out.id == null || out.id === '') return null;
    out.id = str(out.id).slice(0, 64);
    if (typeof out.createdAt !== 'string' || Number.isNaN(Date.parse(out.createdAt))) return null;
    if (typeof out.updatedAt !== 'string') out.updatedAt = out.createdAt;
    ['project', 'platform', 'base', 'equation', 'countRaw', 'note', 'signature', 'capture'].forEach((k) => { out[k] = str(out[k]); });
    // recherches ProQuest déjà notées avec les enveloppes noft(…) ajoutées par ProQuest
    if (out.platform === 'ProQuest') out.equation = out.equation.replace(/\bnoft\(([^()]*)\)/gi, '$1').replace(/\s+/g, ' ').trim();
    if (!out.platform) return null;
    if (typeof out.url === 'string') out.url = tidyUrl(out.url);
    // « Recherche finale » : seule une valeur true compte (l'ancien statut « retenue » n'est pas repris)
    out.final = out.final === true;
    delete out.status;
    if (typeof out.count === 'string' && /^\d+$/.test(out.count.trim())) out.count = parseInt(out.count, 10);
    if (typeof out.count !== 'number' || !Number.isFinite(out.count)) out.count = null;
    out.filters = Array.isArray(out.filters)
      ? out.filters.filter((f) => f && typeof f === 'object' && !Array.isArray(f))
        .map((f) => Object.assign({}, f, { label: str(f.label), value: str(f.value) }))
      : [];
    // outils IA notés jusqu'à la 0.31.1 avec « ? » quand le mode n'était pas affiché : on retire le « ? »
    if (out.ai) {
      out.base = out.base.replace(/\s*·\s*\?$/, '');
      out.filters = out.filters.filter((f) => !(f.label === 'Mode' && f.value === '?'));
    }
    if (out.platform === 'ProQuest') {
      const s = splitSubjects(out.equation);
      if (s.terms.length) {
        out.equationRaw = out.equation;
        out.equation = s.equation;
        out.filters = [{ label: T('filter.subjects'), value: s.terms.join(' ; '), raw: 'thesaurus=' + s.terms.join('+') }].concat(out.filters);
      }
    }
    if (typeof out.url !== 'string' || !/^https?:\/\//i.test(out.url)) out.url = '';
    if (typeof out.icon !== 'string' || !/^data:image\//.test(out.icon)) out.icon = '';
    if (out.ai != null && (typeof out.ai !== 'object' || Array.isArray(out.ai))) delete out.ai;
    if (out.ai) {
      // listes des outils IA : une valeur d'un autre type est ignorée plutôt que de bloquer l'affichage
      out.ai = Object.assign({}, out.ai);
      const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
      const txt = (v) => (typeof v === 'string' ? v : '');
      ['tool', 'mode', 'convTitle', 'convId', 'rewritten'].forEach((k) => { out.ai[k] = txt(out.ai[k]); });
      ['position', 'included', 'eligible', 'retrieved'].forEach((k) => { out.ai[k] = num(out.ai[k]); });
      out.ai.queries = (Array.isArray(out.ai.queries) ? out.ai.queries : [])
        .filter((q) => q && typeof q === 'object' && typeof q.q === 'string')
        .map((q) => Object.assign({}, q, { hits: num(q.hits), where: Array.isArray(q.where) ? q.where.filter((w) => typeof w === 'string') : [] }));
      out.ai.directions = Array.isArray(out.ai.directions) ? out.ai.directions.map(str) : [];
      out.ai.steps = Array.isArray(out.ai.steps) ? out.ai.steps.filter((x) => typeof x === 'string') : [];
    }
    return out;
  }

  function toCSV(entries) {
    const head = T('csv.head');
    const rows = entries.map((e) => [
      e.final ? T('csv.final') : '', e.project, fmtDate(e.createdAt), e.platform, baseLabel(e), exactEq(e),
      fmtFilters(exactFilters(e)), e.count == null ? '' : e.count, e.countRaw, e.note, e.url, e.id,
    ]);
    // BOM + point-virgule : s'ouvre correctement dans Excel configuré en français
    return '﻿' + [head, ...rows].map((r) => r.map(csvCell).join(';')).join('\r\n');
  }

  function mdCell(s) {
    return String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  }

  function toPrismaMarkdown(entries, project) {
    const list = [...entries].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const out = [];
    out.push('# Annexe — Stratégies de recherche documentaire');
    out.push('');
    if (project) out.push(`**Projet :** ${project}  `);
    out.push(`**Exporté le :** ${fmtDate(new Date().toISOString())}  `);
    out.push(`**Nombre de recherches :** ${list.length}`);
    out.push('');
    out.push('## Sommaire');
    out.push('');
    out.push('| # | Date | Plateforme | Base | Résultats |');
    out.push('|---|---|---|---|---|');
    list.forEach((e, i) => out.push(`| ${i + 1} | ${fmtDate(e.createdAt)} | ${mdCell(e.platform)} | ${mdCell(baseLabel(e))} | ${mdCell(fmtCount(e))} |`));
    out.push('');
    out.push('## Détail des recherches');
    list.forEach((e, i) => {
      out.push('');
      out.push(`### Recherche ${i + 1} — ${e.platform}`);
      out.push('');
      out.push(`- **Plateforme / interface :** ${e.platform}`);
      out.push(`- **Base ou instance :** ${baseLabel(e) || '—'}`);
      out.push(`- **Date de la recherche :** ${fmtDate(e.createdAt)}`);
      out.push('- **Équation exacte :**');
      out.push('');
      out.push('  ```');
      out.push('  ' + exactEq(e));
      out.push('  ```');
      out.push('');
      out.push(`- **Limites et filtres :** ${fmtFilters(exactFilters(e))}`);
      out.push(`- **Nombre de résultats :** ${fmtCount(e)}`);
      if (e.note) out.push(`- **Note :** ${e.note}`);
      out.push(`- **URL :** <${e.url}>`);
    });
    out.push('');
    return out.join('\n');
  }

  const fmtDay = (iso) => fmtDate(iso).slice(0, 10);
  const isApprox = (e) => /environ|about|plus de|more than/i.test(e.countRaw || '');
  const fmtNum = (n) => n.toLocaleString(LOC());

  /* Même recherche = même plateforme, base, équation et filtres (hors filtres lus dans la page) */
  function sigOf(e) {
    if (e.signature) return e.signature;
    const filters = (e.filters || []).filter((f) => !f.dom).map((f) => f.raw || `${f.label}=${f.value}`).sort();
    return JSON.stringify([e.platform, e.base, (e.equation || '').trim(), filters]);
  }

  /* Relances : pour chaque capture, la précédente, la première et la dernière exécution de la même recherche */
  function runs(all) {
    const groups = new Map();
    all.forEach((e) => {
      const k = sigOf(e);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(e);
    });
    const info = new Map();
    groups.forEach((g) => {
      g.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      g.forEach((e, i) => info.set(e.id, { index: i, n: g.length, prev: g[i - 1] || null, first: g[0], last: g[g.length - 1] }));
    });
    return info;
  }

  /* Écart entre deux captures, ex. « 473 → 481 (+8) » */
  function fmtDelta(prev, e) {
    if (prev.count == null || e.count == null) return '';
    const d = e.count - prev.count;
    return `${fmtNum(prev.count)} → ${fmtNum(e.count)} (${d > 0 ? '+' : d < 0 ? '−' : '±'}${fmtNum(Math.abs(d))})`;
  }

  // Clé de comparaison des équations : sans majuscules ni espaces en trop
  const eqKey = (e) => String(e.equation || '').trim().replace(/\s+/g, ' ').toLowerCase();
  // Autres recherches finales du même projet, sur la même base, avec la même équation (elles se recoupent)
  const sameFinal = (entry, all) => all.filter((o) => o.id !== entry.id && o.final === true && !o.ai &&
    o.platform === entry.platform && (o.project || '') === (entry.project || '') && eqKey(o) === eqKey(entry));

  /* Totaux PRISMA (notices repérées) : par plateforme, somme des recherches finales ; total = somme des plateformes.
     Les doublons (entre recherches d'une même base et entre bases) s'éliminent ensuite, hors de Helike. */
  function totals(entries) {
    const byPf = new Map();
    // les outils IA ne comptent pas dans les notices repérées (pas de résultats reproductibles)
    entries.filter((e) => e.final === true && !e.ai).forEach((e) => {
      if (!byPf.has(e.platform)) byPf.set(e.platform, []);
      byPf.get(e.platform).push(e);
    });
    const rows = [...byPf.entries()].sort((a, b) => a[0].localeCompare(b[0], 'fr')).map(([platform, g]) => {
      g.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      const counted = g.filter((e) => e.count != null);
      return {
        platform,
        entries: g,
        count: counted.length ? counted.reduce((a, e) => a + e.count, 0) : null,
        approx: counted.some(isApprox),
        missing: g.length - counted.length, // recherches finales sans nombre de résultats (exclues de la somme)
      };
    });
    // Même équation sur une même base (ex. une version filtrée et une version élargie) : ces recherches se
    // recoupent, l'addition compte certains résultats deux fois. On le signale sans rien retirer.
    return {
      rows,
      total: rows.reduce((a, r) => a + (r.count || 0), 0),
      approx: rows.some((r) => r.approx),
      missing: rows.filter((r) => r.missing).map((r) => r.platform),
      overlap: rows.filter((r) => new Set(r.entries.map(eqKey)).size < r.entries.length).map((r) => r.platform),
    };
  }
  // Somme d'une ligne des totaux, ex. « 1 234 (approx.) »
  const fmtRowCount = (r) => (r.count == null ? T('count.none') : fmtNum(r.count) + (r.approx ? ' (approx.)' : ''));

  const aiCounts = (e) => {
    const a = e.ai || {}; const f = (n) => (n == null ? null : fmtNum(n));
    if (a.tool === 'LeapSpace') return T('ai.counts.leap', f(a.included), f(a.retrieved));
    return T('ai.counts', f(a.included), f(a.eligible), f(a.retrieved));
  };
  // Requête générée : « texte (nombre) » ou « texte [résumés + texte intégral] »
  const aiQuery = (q) => `${q.q}${q.hits != null ? ' (' + fmtNum(q.hits) + ')' : ''}${q.where && q.where.length ? ' [' + q.where.map((w) => T('ai.where.' + w)).join(' + ') + ']' : ''}`;
  // Conversation d'un outil IA : identifiant gardé, ou tiré de la signature [plateforme, "conversation/question"]
  const convKey = (e) => {
    if (!e.ai) return null;
    let id = e.ai.convId;
    if (!id) { try { const s = JSON.parse(e.signature); id = String(s[1]).split('/')[0]; } catch (_) { id = e.id; } }
    return e.platform + '|' + id;
  };
  /* Regroupe les questions d'une même conversation IA.
     Renvoie [{ group: null, entries: [e] } | { group: {platform, title, n}, entries: [...] }]
     Les questions d'un groupe sont dans l'ordre où elles ont été posées ; les groupes et les recherches
     classiques gardent l'ordre de la liste reçue (le groupe prend la place de sa question la plus récente
     si newestFirst, de sa première question sinon). */
  function groupConversations(list, newestFirst) {
    const groups = new Map(); const out = [];
    list.forEach((e) => {
      const k = convKey(e);
      if (!k) { out.push({ group: null, entries: [e] }); return; }
      if (!groups.has(k)) { const g = { group: { platform: e.platform, title: '', n: 0 }, entries: [] }; groups.set(k, g); out.push(g); }
      const g = groups.get(k); g.entries.push(e);
      if (!g.group.title && e.ai.convTitle) g.group.title = e.ai.convTitle;
    });
    groups.forEach((g) => { g.entries.sort((a, b) => a.createdAt.localeCompare(b.createdAt)); g.group.n = g.entries.length; });
    return out;
  }
  globalThis.JRExport = { normalizeEntry, tidyUrl, shareIcons, baseLabel, platformBase, convKey, groupConversations, aiCounts, aiQuery, fmtDate, fmtDay, fmtFilters, exactEq, exactFilters, fmtCount, fmtNum, fmtDelta, toCSV, toPrismaMarkdown, runs, totals, fmtRowCount, sameFinal };
})();

/* Helike — textes épinglés : stockage, doublons, provenance et export RIS (Zotero, EndNote…).
   Un texte épinglé = { id, project, createdAt, updatedAt, meta, sources, exportedAt }.
   meta : ce qu'a lu src/biblio.js (titre, auteurs, revue, volume, pages, DOI, ISBN…).
   sources : les recherches qui ont mené au texte ({ entryId, platform, base, equation, at, guessed }). */
(function (root) {
  'use strict';

  const clean = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  const str = (s, max) => clean(s).slice(0, max || 2000);
  const TYPES = ['JOUR', 'BOOK', 'CHAP', 'THES', 'RPRT', 'CPAPER', 'GEN'];
  const META = ['title', 'journal', 'bookTitle', 'date', 'year', 'volume', 'issue', 'firstPage', 'lastPage', 'publisher',
    'institution', 'isbn', 'issn', 'language', 'keywords', 'doi'];

  // Clé de doublon : le DOI s'il existe, sinon le titre simplifié et l'année
  function keyOf(meta) {
    if (meta && meta.doi) return 'doi:' + meta.doi.toLowerCase();
    const t = clean(meta && meta.title).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    return 't:' + t + '|' + ((meta && meta.year) || '');
  }

  // Ne garde que des champs attendus, de taille raisonnable (lecture d'une page ou d'une sauvegarde)
  function cleanMeta(m) {
    m = m || {};
    const out = {};
    for (const k of META) out[k] = str(m[k], k === 'title' ? 600 : 300);
    out.abstract = str(m.abstract, 6000);
    out.authors = (Array.isArray(m.authors) ? m.authors : []).map((a) => str(a, 200)).filter(Boolean).slice(0, 500);
    out.type = TYPES.includes(m.type) ? m.type : 'GEN';
    out.url = /^https?:\/\//i.test(m.url || '') ? String(m.url).slice(0, 2000) : '';
    return out;
  }

  function normalizePin(p) {
    if (!p || typeof p !== 'object' || typeof p.id !== 'string' || !p.id) return null;
    const meta = cleanMeta(p.meta);
    if (!meta.title) return null;
    const iso = (d) => (typeof d === 'string' && !isNaN(Date.parse(d)) ? d : null);
    return {
      id: p.id.slice(0, 64),
      project: str(p.project, 200),
      createdAt: iso(p.createdAt) || new Date().toISOString(),
      updatedAt: iso(p.updatedAt) || iso(p.createdAt) || new Date().toISOString(),
      exportedAt: iso(p.exportedAt),
      note: typeof p.note === 'string' ? p.note.replace(/\r/g, '').trim().slice(0, 5000) : '',
      meta,
      sources: (Array.isArray(p.sources) ? p.sources : []).map((s) => ({
        entryId: str(s && s.entryId, 64),
        platform: str(s && s.platform, 100),
        base: str(s && s.base, 200),
        equation: str(s && s.equation, 3000),
        at: iso(s && s.at) || '',
        guessed: !!(s && s.guessed),
      })).slice(0, 50),
    };
  }

  async function list(api) {
    const all = await api.storage.local.get(null);
    return Object.keys(all).filter((k) => k.startsWith('pin:')).map((k) => normalizePin(all[k])).filter(Boolean)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  function find(pins, project, meta) {
    const k = keyOf(meta);
    return pins.find((p) => p.project === project && keyOf(p.meta) === k) || null;
  }

  function sourceOf(entry, guessed) {
    if (!entry) return null;
    return { entryId: entry.id, platform: entry.platform || '', base: entry.base || '', equation: entry.equation || '', at: entry.createdAt || '', guessed: !!guessed };
  }

  // Épingler : nouveau texte, ou nouvelle provenance pour un texte déjà épinglé dans ce projet
  async function pin(api, project, meta, source) {
    const pins = await list(api);
    let p = find(pins, project, meta);
    const now = new Date().toISOString();
    if (p) {
      if (source && !p.sources.some((s) => s.entryId === source.entryId)) p.sources.push(source);
      p.updatedAt = now;
    } else {
      p = normalizePin({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
        project, createdAt: now, updatedAt: now, exportedAt: null, meta, sources: source ? [source] : [],
      });
    }
    await api.storage.local.set({ ['pin:' + p.id]: p });
    return p;
  }

  async function save(api, p) {
    const q = normalizePin(Object.assign({}, p, { updatedAt: new Date().toISOString() }));
    if (q) await api.storage.local.set({ ['pin:' + q.id]: q });
  }

  // « #à-lire » dans la note d'un texte épinglé : étiquette, exportée comme mot-clé
  function tagsOf(note) {
    return [...new Set((String(note || '').match(/#[\p{L}\p{N}_-]+/gu) || []).map((t) => t.slice(1)))];
  }

  async function unpin(api, id) {
    await api.storage.local.remove('pin:' + id);
  }

  // Nombre de textes épinglés depuis chaque recherche
  function countBySearch(pins) {
    const m = new Map();
    for (const p of pins) for (const s of p.sources) if (s.entryId && !s.guessed) m.set(s.entryId, (m.get(s.entryId) || 0) + 1);
    return m;
  }

  // « Tierney », « Tierney et Sumner », « Tierney et al. »
  function shortAuthors(authors, T) {
    const fam = (a) => clean(a).split(',')[0];
    const a = (authors || []).filter(Boolean);
    if (!a.length) return '';
    if (a.length === 1) return fam(a[0]);
    if (a.length === 2) return fam(a[0]) + ' ' + (T ? T('pin.and') : 'et') + ' ' + fam(a[1]);
    return fam(a[0]) + ' et al.';
  }

  /* ---------- Export RIS ----------
     Norme RIS : une étiquette de deux lettres, deux espaces, un tiret, une espace, la valeur ; ER clôt la fiche.
     Zotero range le fichier importé dans une collection qui porte le nom du fichier. */
  function toRIS(pins, provenanceLabel) {
    const lines = [];
    const add = (tag, v) => {
      const s = clean(v);
      if (s) lines.push(tag + '  - ' + s);
    };
    for (const p of pins) {
      const m = p.meta;
      add('TY', m.type || 'GEN');
      add('TI', m.title);
      for (const a of m.authors) add('AU', a);
      add('PY', m.year);
      // date complète seulement si elle est sans ambiguïté (AAAA-MM-JJ) : 06/12/2017 peut être le 6 décembre ou le 12 juin
      const iso = String(m.date || '').match(/^(\d{4})[-/](\d{2})(?:[-/](\d{2}))?/);
      if (iso) add('DA', iso[1] + '/' + iso[2] + '/' + (iso[3] || '') + '/');
      if (m.type === 'CHAP') add('T2', m.bookTitle);
      else add('T2', m.journal);
      add('VL', m.volume);
      add('IS', m.issue);
      add('SP', m.firstPage);
      add('EP', m.lastPage);
      // pour un article, l'« éditeur » lu dans la page est souvent l'abréviation de la revue (PubMed) : on ne l'exporte pas
      if (m.type !== 'JOUR') add('PB', m.type === 'THES' ? (m.institution || m.publisher) : m.publisher);
      add('SN', m.isbn || m.issn);
      add('DO', m.doi);
      add('UR', m.url);
      add('LA', m.language);
      add('AB', m.abstract);
      for (const k of String(m.keywords || '').split(/\s*[;,]\s*/)) add('KW', k);
      for (const k of tagsOf(p.note)) add('KW', k);
      // note de l'utilisateur : une note à part dans Zotero (sans les #étiquettes, devenues mots-clés)
      const own = clean(String(p.note || '').replace(/(^|\s)#[\p{L}\p{N}_-]+/gu, '$1'));
      if (own) add('N1', own);
      // provenance : la recherche qui a mené au texte, gardée en note dans Zotero
      if (provenanceLabel) for (const s of p.sources) add('N1', provenanceLabel(s));
      lines.push('ER  - ', '');
    }
    return lines.join('\r\n');
  }

  root.JRPins = { keyOf, normalizePin, cleanMeta, list, find, sourceOf, pin, unpin, countBySearch, shortAuthors, toRIS, save, tagsOf };
})(typeof globalThis !== 'undefined' ? globalThis : this);

/*
 * Repère visuel d'une plateforme : l'icône d'onglet que le site fournit lui-même
 * (copiée en local à la capture), sinon une pastille colorée avec des initiales.
 */
(function () {
  'use strict';

  const BADGES = [
    [/^Sofia/, 'So', '#2f6fb3'],
    [/^ERIC/, 'ER', '#5d7f2a'],
    [/^Google Scholar/, 'GS', '#4a63c9'],
    [/^PubMed/, 'PM', '#2a7f8f'],
    [/^Europe PMC/, 'EPMC', '#1d6f6f'],
    [/^SciELO/, 'SE', '#e1532a'],
    [/^theses/, 'th', '#8e44ad'],
    [/^Papyrus|^Scholaris/, 'Pa', '#a0522d'],
    [/^Érudit/, 'Ér', '#b03a2e'],
    [/^Cairn/, 'Ca', '#1f7a6d'],
    [/^ProQuest/, 'PQ', '#2a6f8f'],
    [/^Consensus/, 'CS', '#6b4f8a'],
    [/^LeapSpace/, 'LS', '#e9711c'],
    [/^APA PsycNet/, 'APA', '#1f5fa8'],
    [/^HAL/, 'HA', '#c0561b'],
    [/^Isidore/, 'Is', '#3b6ea5'],
    [/^EBSCO/, 'EB', '#1d5a9e'],
    [/^Web of Science/, 'WoS', '#5e33bf'],
    [/^Scopus/, 'Sc', '#b5520f'],
    [/^Ovid/, 'Ov', '#0b6e4f'],
    [/^Cochrane/, 'Co', '#962d62'],
    [/^ClinicalTrials/, 'CT', '#205493'],
    [/^OpenEdition/, 'OE', '#c0392b'],
    [/^Persée/, 'Pe', '#8e5b2c'],
    [/^OpenAlex/, 'OA', '#d35400'],
    [/^Semantic Scholar/, 'S2', '#1857b6'],
    [/^The Lens/, 'Le', '#2e7d32'],
    [/^arXiv/, 'aX', '#b31b1b'],
    [/^IEEE/, 'IE', '#00629b'],
    [/^ACM/, 'AC', '#0d5c8c'],
    [/^JSTOR/, 'JS', '#9e2a2b'],
    [/^BVS/, 'BVS', '#2c3e8f'],
    [/^Trip/, 'Tr', '#5a2d6e'],
    [/^PEDro/, 'PD', '#2b7a3d'],
    [/^LiSSa/, 'Li', '#1f3f8f'],
    [/^CABI/, 'CA', '#1e7b34'],
    [/^OTseeker/, 'OT', '#e2711d'],
    [/^speechBITE/, 'SB', '#0b3d63'],
    [/^Pascal et Francis/, 'PF', '#8c6d46'],
    [/^PsychPorta/, 'PP', '#3b2a7a'],
    [/^Publimath/, 'PM', '#1a1aa6'],
    [/^Famili@/, 'Fa', '#c99700'],
    [/^PhilPapers/, 'PP', '#1b4f8a'],
    [/^zbMATH/, 'zb', '#2d2d2d'],
    [/^Bibliothèque et Archives Canada/, 'BAC', '#af3c43'],
    [/^MathSciNet/, 'MR', '#1f5aa6'],
    [/^ETS TestLink/, 'TL', '#0a6e8c'],
    [/^Dimensions/, 'Di', '#1d3f72'],
    [/^Engineering Village/, 'EV', '#e9711c'],
    [/^Overton/, 'Ov', '#e2584d'],
    [/^IPB/, 'IPB', '#1f3a5f'],
    [/^Sage Research Methods/, 'SR', '#2f7d4f'],
    [/^Brepolis/, 'Bp', '#3f6b2a'],
    [/^Klapp/, 'Kl', '#8b1a1a'],
    [/^BDSL/, 'BD', '#1d4f91'],
    [/^BLLDB/, 'BL', '#1d6f91'],
    [/^Primo/, 'Pr', '#4a4a8a'],
    [/^Asta$/, 'As', '#1f8a70'],
    [/^Narrative Sources/, 'NS', '#9b1d3a'],
    [/^Arctic Health/, 'AH', '#2a6f97'],
    [/^Références SST/, 'SST', '#b3122e'],
    [/^Pythia/, 'Py', '#8a5a1f'],
    [/^PEN$/, 'PN', '#1f7a5a'],
    [/^(RIBA|SirsiDynix)/, 'RB', '#5b2a86'],
    [/^(Omeka S|Bibliographie d’histoire du droit)/, 'HD', '#6b2e4a'],
    [/^(Syracuse|Centre IST)/, 'IST', '#2e7d32'],
    [/^CIRRELT/, 'CR', '#a3302b'],
    [/^(CIAO|Blacklight)/, 'CI', '#2b4f7a'],
    [/^CumInCAD/, 'CC', '#3a6b8a'],
    [/^OpenBibArt/, 'OB', '#8a5a2e'],
    [/^HAPI/, 'HA', '#b5462a'],
    [/^ROSA P/, 'RP', '#1f4e79'],
    [/^I-Portal/, 'IP', '#2e6b5a'],
    [/^Regesta Imperii/, 'RI', '#7a3b2e'],
    [/^OJS/, 'OJ', '#5a6b2e'],
    [/^NUMDAM/, 'Nd', '#6b4a8a'],
    [/^Biodiversity Heritage/, 'BH', '#4f7a3a'],
    [/^SciX/, 'Sx', '#1b3a6b'],
    [/^Wiley/, 'Wi', '#1f5c99'],
    [/^Project Euclid/, 'PE', '#3d6b4f'],
    [/^NBER/, 'NB', '#2b4c7e'],
    [/^CrimRxiv/, 'Cx', '#7a2e3b'],
    [/^Redalyc/, 'Rd', '#b5472d'],
    [/^OSF Preprints/, 'OS', '#214762'],
    [/^IDEAS/, 'RE', '#2d4e8b'],
    [/^Emerald/, 'Em', '#00755e'],
    [/^BioOne/, 'B1', '#2f6b3a'],
    [/^Annual Reviews/, 'AR', '#00467f'],
    [/^Project MUSE/, 'PM', '#1a3a6b'],
    [/^Taylor/, 'TF', '#13294b'],
    [/^(bioRxiv|medRxiv)/, 'bR', '#b31b1b'],
    [/^PLOS/, 'PL', '#b7006e'],
    [/^Brill/, 'Br', '#1b3d6d'],
    [/^Undermind/, 'Un', '#4b3ca7'],
    [/^(Archipel|Cognitio|Constellation|R-Libre|Sémaphore|Depositum|EPrints)/, 'EP', '#7a5c2e'],
  ];

  function dot(platform) {
    const hit = BADGES.find(([re]) => re.test(platform || ''));
    const span = document.createElement('span');
    span.className = 'pf-dot';
    span.textContent = hit ? hit[1] : (platform || '?').slice(0, 2);
    span.style.background = hit ? hit[2] : '#6b6b70';
    span.title = platform || '';
    span.setAttribute('aria-hidden', 'true');
    return span;
  }

  // moyenne de luminosité des pixels visibles de l'icône (copie locale, data:image : lisible sans requête)
  function isDark(img) {
    try {
      const c = document.createElement('canvas');
      c.width = c.height = 16;
      const g = c.getContext('2d');
      g.drawImage(img, 0, 0, 16, 16);
      const d = g.getImageData(0, 0, 16, 16).data;
      let sum = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 128) continue;
        sum += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
        n++;
      }
      return n > 0 && sum / n < 0.35;
    } catch (e) { return false; }
  }

  function platformBadge(platform, icon) {
    // Seules les icônes copiées en local (data:image/…) sont affichées : aucune requête vers les sites
    if (!icon || !/^data:image\//.test(icon)) return dot(platform);
    const img = document.createElement('img');
    img.className = 'pf-ico';
    img.alt = '';
    img.referrerPolicy = 'no-referrer';
    img.src = icon;
    img.addEventListener('error', () => img.replaceWith(dot(platform)), { once: true });
    // icône foncée (ex. PubMed) : repérée une fois chargée, pour lui donner un fond clair en thème sombre seulement
    img.addEventListener('load', () => { if (isDark(img)) img.classList.add('pf-dark'); }, { once: true });
    return img;
  }

  globalThis.JRBadges = { platformBadge };
})();

/* Helike — affichage d'une équation : les opérateurs booléens en capitales (AND, OR, NOT, ET, OU, SAUF)
   sont mis en évidence, sauf entre guillemets. Le texte lui-même n'est jamais modifié. */
(function () {
  'use strict';
  const RE = /"[^"]*"|«[^»]*»|“[^”]*”|(?<![\p{L}\p{N}_])(?:AND|OR|NOT|ET|OU|SAUF)(?![\p{L}\p{N}_])/gu;

  // from, to : ne rendre qu'une partie de l'équation, en tenant compte des guillemets ouverts avant
  function eqNodes(text, from = 0, to = text.length) {
    const out = [];
    const push = (a, b, op) => {
      a = Math.max(a, from); b = Math.min(b, to);
      if (a >= b) return;
      if (!op) { out.push(document.createTextNode(text.slice(a, b))); return; }
      const s = document.createElement('span');
      s.className = 'op';
      s.textContent = text.slice(a, b);
      out.push(s);
    };
    let at = 0;
    for (const m of text.matchAll(RE)) {
      if (!/^\p{L}/u.test(m[0])) continue; // expression entre guillemets
      push(at, m.index, false);
      push(m.index, m.index + m[0].length, true);
      at = m.index + m[0].length;
    }
    push(at, text.length, false);
    return out;
  }

  globalThis.JREquation = { eqNodes };
})();

/* Projet fictif : les équations sont plausibles, les nombres de résultats sont inventés.
   Les dates sont calculées à partir d'aujourd'hui pour que l'exemple reste vivant. */
globalThis.HelikeDemo = () => {
  const P = 'Sommeil et réussite scolaire';
  const at = (ago, h, m) => { const d = new Date(); d.setDate(d.getDate() - ago); d.setHours(h, m, 0, 0); return d.toISOString(); };
  const q = encodeURIComponent;
  const URLS = {
    'Érudit': (e) => 'https://www.erudit.org/fr/recherche/?basic_search=' + q(e),
    'ERIC.ed.gov (IES)': (e) => 'https://eric.ed.gov/?q=' + q(e),
    PubMed: (e) => 'https://pubmed.ncbi.nlm.nih.gov/?term=' + q(e),
    'Cairn.info': (e) => 'https://shs.cairn.info/resultats_recherche?searchTerm=' + q(e),
    'theses.fr': (e) => 'https://theses.fr/resultats?q=' + q(e),
  };
  const e = (id, t, platform, equation, count, o = {}) => ({
    id, project: P, platform, base: o.base || platform, equation, count, countRaw: '', createdAt: t, updatedAt: t,
    filters: (o.f || []).map(([label, value]) => ({ label, value })), final: !!o.final, note: o.note || '',
    url: URLS[platform] ? URLS[platform](equation) : '', icon: '', ...(o.ai ? { ai: o.ai } : {}),
  });
  const E = [
    e('e1', at(197, 13, 40), 'Érudit', 'sommeil', 1312),
    e('e2', at(197, 13, 52), 'Érudit', 'sommeil AND (réussite OR rendement)', 164, { final: true, f: [['Type', 'Articles']] }),
    e('e3', at(197, 14, 20), 'Cairn.info', 'sommeil adolescents', 873),
    e('e4', at(88, 9, 15), 'ERIC.ed.gov (IES)', 'sleep', 5120),
    e('e5', at(88, 9, 31), 'ERIC.ed.gov (IES)', 'sleep AND "academic achievement"', 612),
    e('e6', at(88, 10, 2), 'PubMed', 'sleep AND school', 9874, { note: 'Beaucoup trop large.' }),
    e('e7', at(61, 14, 5), 'PubMed', 'sleep AND ("academic performance" OR "school performance")', 1187),
    e('e8', at(61, 14, 26), 'PubMed', '("sleep duration" OR "sleep quality") AND ("academic performance" OR "school performance") AND adolescen*', 402),
    e('e9', at(61, 15, 10), 'Consensus', 'Does sleep duration affect academic achievement in teenagers?', null, { base: 'Outil IA', ai: { tool: 'Consensus', included: 20, eligible: 50, retrieved: 1012, position: 1, queries: [] } }),
    e('e10', at(33, 10, 12), 'ERIC.ed.gov (IES)', 'sleep AND "academic achievement" AND (adolescents OR "secondary school")', 208, { final: true, f: [['Peer reviewed', 'oui']] }),
    e('e11', at(33, 10, 45), 'ProQuest', 'sleep AND adolescen*', 14964, { base: 'Toutes les bases de données (45)', f: [['Limiter à', 'Texte intégral']], note: 'À resserrer.' }),
    e('e12', at(12, 13, 30), 'PubMed', '("sleep duration" OR "sleep quality") AND ("academic performance" OR "school performance") AND adolescen*', 129, { final: true, f: [['Dates de publication', '10 ans'], ['Type de document', 'Revue']] }),
    e('e13', at(12, 14, 8), 'ProQuest', 'ti(sleep) AND ab("academic performance") AND adolescen*', 731, { base: 'ERIC, APA PsycInfo' }),
    e('e14', at(4, 15, 10), 'Cairn.info', 'sommeil AND adolescents AND école', 140, { final: true, f: [['Discipline', 'Sciences de l’éducation']] }),
    e('e15', at(4, 15, 32), 'theses.fr', 'sommeil AND adolescents', 155, { f: [['Statut', 'Soutenues']] }),
  ];
  const by = (id) => E.find((x) => x.id === id);
  const pin = (id, src, t, exp, title, authors, year, journal) => ({
    id, project: P, createdAt: t, updatedAt: t, exportedAt: exp, note: '', meta: { type: 'JOUR', title, authors, year, journal },
    sources: src.map((s) => ({ entryId: s, platform: by(s).platform, base: by(s).base, equation: by(s).equation, at: by(s).createdAt })),
  });
  const X = at(60, 9, 0);
  const pins = [
    pin('p1', ['e7', 'e10'], at(61, 14, 12), X, 'The influence of sleep quality, sleep duration and sleepiness on school performance in children and adolescents: A meta-analytic review', ['Dewald, J. F.', 'Meijer, A. M.', 'Oort, F. J.'], '2010', 'Sleep Medicine Reviews'),
    pin('p2', ['e7'], at(61, 14, 18), X, 'Sleep loss, learning capacity and academic performance', ['Curcio, G.', 'Ferrara, M.', 'De Gennaro, L.'], '2006', 'Sleep Medicine Reviews'),
    pin('p3', ['e8', 'e12'], at(61, 14, 40), X, 'Sleep and academic performance in later adolescence: results from a large population-based study', ['Hysing, M.', 'Harvey, A. G.'], '2016', 'Journal of Sleep Research'),
    pin('p4', ['e10', 'e12'], at(33, 10, 20), null, 'Sleep schedules and daytime functioning in adolescents', ['Wolfson, A. R.', 'Carskadon, M. A.'], '1998', 'Child Development'),
    pin('p5', ['e12'], at(12, 13, 41), null, 'Functional consequences of inadequate sleep in adolescents: A systematic review', ['Shochat, T.', 'Cohen-Zion, M.', 'Tzischinsky, O.'], '2014', 'Sleep Medicine Reviews'),
    pin('p6', ['e12'], at(12, 13, 50), null, 'Sleep, circadian rhythms, and delayed phase in adolescence', ['Crowley, S. J.', 'Acebo, C.', 'Carskadon, M. A.'], '2007', 'Sleep Medicine'),
    pin('p7', ['e6'], at(88, 10, 9), X, 'Sleep in adolescents: The perfect storm', ['Carskadon, M. A.'], '2011', 'Pediatric Clinics of North America'),
    pin('p8', ['e9'], at(61, 15, 16), X, 'Insufficient sleep in adolescents and young adults: An update on causes and consequences', ['Owens, J.'], '2014', 'Pediatrics'),
    pin('p9', ['e10'], at(33, 10, 28), null, 'Changing times: Findings from the first longitudinal study of later high school start times', ['Wahlstrom, K.'], '2002', 'NASSP Bulletin'),
    pin('p10', ['e10'], at(33, 10, 33), null, 'Sleepless in Chicago: Tracking the effects of adolescent sleep loss during the middle school years', ['Fredriksen, K.', 'Rhodes, J.', 'Reddy, R.', 'Way, N.'], '2004', 'Child Development'),
  ];
  return {
    data: { entries: E, pins }, project: P,
    plan: ['Érudit', 'Cairn.info', 'ERIC.ed.gov (IES)', 'PubMed', 'ProQuest', 'APA PsycNet', 'Web of Science', 'theses.fr'],
    goal: 20,
    guide: {
      q: 'Quel est le lien entre le sommeil et la réussite scolaire ?',
      qs: [{ q: 'Quel est le lien entre le sommeil et la réussite scolaire chez les adolescents ?', at: at(61, 15, 20), why: 'Les études sur les adolescents sont les plus nombreuses.' }], bases: ['pubmed', 'eric', 'psy', 'scopus', 'wos'], own: {},
      concepts: [
        { name: 'Sommeil', terms: 'sleep quality, sleep duration, sleep depriv*, insomnia', mesh: 'Sleep', eric: 'Sleep', apa: 'Sleep' },
        { name: 'Réussite scolaire', terms: 'academic achievement, academic performance, school performance', mesh: 'Academic Performance', eric: 'Academic Achievement', apa: 'Academic Achievement' },
        { name: 'Adolescents', terms: 'adolescent, adolescents, adolescence, teenager*, high school students', mesh: 'Adolescent', eric: 'Adolescents', apa: '' },
      ],
    },
    wit: [
      { id: 'w1', title: 'Sleep loss, learning capacity and academic performance' },
      { id: 'w2', title: 'Sleep schedules and daytime functioning in adolescents' },
      { id: 'w3', title: 'Changing times: Findings from the first longitudinal study of later high school start times' },
    ],
    marks: { w1: { e12: 'oui', e10: 'na' }, w3: { e12: 'na' }, w2: { e2: 'na', e14: 'na' } },
    ps: { 5: { st: 'fait', txt: 'Références des 10 textes retenus parcourues à la main.' }, 3: { st: 'so' }, 10: { st: 'so' }, 11: { st: 'so' } },
    noteDay: at(4, 15, 0), note: 'Essayer « rythmes scolaires » dans Cairn.\nVoir avec la bibliothécaire pour le thésaurus de PsycNet.',
  };
};

/* Écrit une même recherche (concepts et synonymes) dans la syntaxe de chaque base.
   Des règles seulement, tirées de l'aide officielle des plateformes (consultée en décembre 2026) :
     PubMed          https://pubmed.ncbi.nlm.nih.gov/help/
     ERIC.ed.gov     https://eric.ed.gov/?advanced  (troncature absente de l'aide ; essayée le 2026-12-22 : « adolescen* » ne donne que 2 notices)
     ProQuest        https://www.proquest.com/help/academic/Search_Tips.html
     Ovid            https://site.ovid.com/help/documentation/osp/en/Content/syntax.htm et guide de la base APA PsycInfo
     Scopus          https://dev.elsevier.com/sc_search_tips.html
     Web of Science  https://webofscience.zendesk.com/hc/en-us/articles/25350084904721-Search-Rules
   Les descripteurs de thésaurus sont saisis par l'utilisateur, jamais proposés. */
const HelikeSyntaxe = (() => {
  // guillemets, parenthèses et crochets sont posés par les règles : on les retire de la saisie
  const tidy = (t) => String(t).replace(/["“”«»()[\]{}]/g, ' ').replace(/\s+/g, ' ').trim();
  const split = (t) => { const seen = new Set(); return String(t).split(/[\n,;]+/).map(tidy).filter((x) => /[\p{L}\p{N}]/u.test(x) && !seen.has(x.toLowerCase()) && seen.add(x.toLowerCase())); };
  const word = (t) => /^[\p{L}\p{N}]+\*?$/u.test(t);
  const q = (t) => (word(t) ? t : `"${t}"`);
  const or = (list) => list.join(' OR ');
  const group = (list) => (list.length > 1 ? `(${or(list)})` : list[0]);
  const stem = (min) => (t) => t.split(' ').every((w) => !w.includes('*') || w.indexOf('*') >= min);

  // base : nom de la plateforme dans le journal Helike ; th : thésaurus demandé ; ok : termes que la base accepte ; bloc : un concept
  const BASES = [
    { id: 'pubmed', name: 'PubMed', base: 'PubMed', th: 'mesh', ok: stem(4), why: 'PubMed demande au moins 4 lettres avant l’astérisque',
      where: 'Titre et résumé, plus les MeSH que vous avez saisis avec leurs termes plus précis.',
      bloc: (t, d) => group([...t.map((x) => `${q(x)}[tiab]`), ...d.map((x) => `"${x}"[mh]`)]) },
    { id: 'eric', name: 'ERIC', sur: 'ERIC.ed.gov', base: 'ERIC.ed.gov (IES)', th: 'eric', ok: (t) => !t.includes('*'), why: 'ERIC.ed.gov n’a pas de troncature : ajoutez les variantes en toutes lettres',
      where: 'Titre, auteur, source, résumé et descripteurs.',
      bloc: (t, d) => group([...t.map(q), ...d.map((x) => `descriptor:"${x}"`)]) },
    { id: 'eric-pq', name: 'ERIC', sur: 'ProQuest', base: 'ProQuest', th: 'eric', ok: stem(1), why: 'un astérisque ne peut pas commencer un mot',
      where: 'Titre et résumé, plus les descripteurs exacts. Choisissez la base ERIC avant de coller, dans la recherche avancée par ligne de commande.', bloc: pq },
    { id: 'psy', name: 'APA PsycInfo', sur: 'Ovid', base: 'Ovid', th: 'apa', ok: stem(1), why: 'un astérisque ne peut pas commencer un mot',
      where: 'Titre, résumé et concepts clés, plus les descripteurs avec leurs termes plus précis. Dans la recherche avancée d’Ovid, décochez « Map Term to Subject Heading » avant de coller.',
      bloc: (t, d) => { const l = [...(t.length ? [`(${or(t.map(ovid))}).ti,ab,id.`] : []), ...d.map((x) => `exp ${x}/`)]; return l.length > 1 ? `(${or(l)})` : l[0]; } },
    { id: 'psy-pq', name: 'APA PsycInfo', sur: 'ProQuest', base: 'ProQuest', th: 'apa', ok: stem(1), why: 'un astérisque ne peut pas commencer un mot',
      where: 'Titre et résumé, plus les descripteurs exacts. Choisissez la base APA PsycInfo avant de coller, dans la recherche avancée par ligne de commande.', bloc: pq },
    { id: 'scopus', name: 'Scopus', base: 'Scopus', ok: stem(3), why: 'Scopus demande au moins 3 lettres avant l’astérisque',
      where: 'Titre, résumé et mots-clés. À coller dans la recherche avancée.', bloc: (t) => (t.length ? `TITLE-ABS-KEY(${or(t.map(q))})` : '') },
    { id: 'wos', name: 'Web of Science', base: 'Web of Science', ok: stem(3), why: 'Web of Science demande au moins 3 lettres avant l’astérisque',
      where: 'Titre, résumé et mots-clés, dans Web of Science Core Collection. À coller dans la recherche avancée.', bloc: (t) => (t.length ? `TS=(${or(t.map(q))})` : '') },
  ];
  function pq(t, d) { return group([...(t.length ? [`TITLE,ABSTRACT(${or(t.map(q))})`] : []), ...d.map((x) => `SU.EXACT("${x}")`)]); }
  // Ovid lit une suite de mots comme une expression ; les guillemets ne servent que si un mot est aussi une commande
  function ovid(t) { return /\b(and|or|not|limit|map|route|scope|tree|use)\b|[^\p{L}\p{N}* ]/iu.test(t) && !t.includes('*') ? `"${t}"` : t; }

  // concepts : [{ name, terms, mesh, eric, apa }], en texte libre (virgules ou retours de ligne)
  function build(id, concepts) {
    const b = BASES.find((x) => x.id === id), warn = [], blocs = [], cut = [];
    concepts.forEach((c, i) => {
      const all = split(c.terms || ''), t = all.filter(b.ok), out = all.filter((x) => !b.ok(x));
      const d = b.th ? split(String(c[b.th] || '').replace(/,/g, '\u0001')).map((x) => x.replace(/\u0001\s*/g, ', ').replace(/[*/]/g, '')) : [];
      if (!all.length && !d.length) return;
      const name = (c.name || '').trim() || `concept ${i + 1}`;
      cut.push(...out);
      if (!t.length && !d.length) { warn.push(`Le concept « ${name} » n’est plus dans cette équation : il ne lui reste aucun terme.`); return; }
      blocs.push(b.bloc(t, d));
    });
    if (cut.length) warn.unshift(`${cut.join(', ')} : ${cut.length > 1 ? 'retirés' : 'retiré'}, car ${b.why}.`);
    return { text: blocs.filter(Boolean).join(` AND `), warn };
  }
  return { BASES, build, split };
})();

/* Listes de bases par discipline, pour commencer un plan de recherche.
   Chaque liste vient des guides de bibliothèques universitaires cités (consultés en décembre 2026), limités aux bases qu'Helike sait consigner.
   À vérifier avec sa bibliothèque : l'accès dépend de l'établissement. */
const HelikeListes = (() => {
  // Bases offertes sur une ou plusieurs plateformes : re les reconnaît dans « plateforme base » du journal, on = où les trouver.
  // Une base absente d'ici porte le nom de sa plateforme (JSTOR, Scopus…).
  const B = {
    __proto__: null,
    ERIC: [/\bERIC\b/, 'ERIC.ed.gov (IES)', 'ProQuest', 'EBSCOhost'],
    'Education Source': [/Education Source/i, 'EBSCOhost'],
    'APA PsycInfo': [/Psyc\s?Info|\(PsycNet\)/i, 'Ovid', 'APA PsycNet', 'ProQuest', 'EBSCOhost'],
    'Psychology and Behavioral Sciences Collection': [/Psychology (and|&) Behavioral/i, 'EBSCOhost'],
    'Child Development & Adolescent Studies': [/Child Development (&|and) Adolescent/i, 'EBSCOhost'],
    MEDLINE: [/MEDLINE|PubMed/i, 'PubMed', 'Ovid', 'EBSCOhost'],
    Embase: [/Embase/i, 'Ovid'],
    CINAHL: [/CINAHL/i, 'EBSCOhost'],
    SPORTDiscus: [/SPORTDiscus/i, 'EBSCOhost'],
    AMED: [/\bAMED\b/, 'Ovid', 'EBSCOhost'],
    'Cochrane Library': [/Cochrane/i, 'Cochrane Library', 'Ovid'],
    'Global Index Medicus': [/Global Index Medicus/i, 'BVS'],
    'Social Services Abstracts': [/Social Services Abstracts/i, 'ProQuest'],
    'Social Work Abstracts': [/Social Work Abstracts/i, 'EBSCOhost', 'Ovid'],
    'Sociological Abstracts': [/Sociological Abstracts/i, 'ProQuest'],
    SocINDEX: [/SocINDEX/i, 'EBSCOhost'],
    'International Bibliography of the Social Sciences (IBSS)': [/International Bibliography of the Social Sciences|\bIBSS\b/i, 'ProQuest'],
    'Criminal Justice Abstracts': [/Criminal Justice Abstracts/i, 'EBSCOhost'],
    'NCJRS Abstracts': [/NCJRS|National Criminal Justice Reference/i, 'ProQuest'],
    'Worldwide Political Science Abstracts': [/Worldwide Political Science/i, 'ProQuest'],
    'PAIS Index': [/\bPAIS\b/, 'ProQuest'],
    EconLit: [/EconLit/i, 'ProQuest', 'EBSCOhost'],
    'Business Source': [/Business Source/i, 'EBSCOhost'],
    'ABI/INFORM': [/ABI\s?\/\s?INFORM/i, 'ProQuest'],
    'Canadian Business & Current Affairs (CBCA)': [/\bCBCA\b|Canadian Business (&|and) Current Affairs/i, 'ProQuest'],
    'Historical Abstracts': [/Historical Abstracts/i, 'EBSCOhost'],
    'America: History and Life': [/America:? History (and|&) Life/i, 'EBSCOhost'],
    'International Medieval Bibliography': [/International Medieval Bibliography/i, 'Brepolis'],
    'Bibliography of British and Irish History': [/British and Irish History/i, 'Brepolis'],
    'L’Année philologique': [/Ann[ée]e philologique/i, 'Brepolis'],
    'MLA International Bibliography': [/\bMLA\b/, 'EBSCOhost', 'ProQuest'],
    'Klapp-Online': [/Klapp/i, 'Klapp-Online'],
    'Iter Bibliography': [/\bIter\b/, 'EBSCOhost'],
    'Linguistics and Language Behavior Abstracts (LLBA)': [/\bLLBA\b|Linguistics and Language Behaviou?r/i, 'ProQuest'],
    'Linguistic Bibliography': [/Linguistic Bibliography/i, 'Brill Bibliographies'],
    'Philosopher’s Index': [/Philosopher.?s Index/i, 'ProQuest'],
    'International Bibliography of Art': [/International Bibliography of Art\b/i, 'ProQuest'],
    'Bibliography of the History of Art (BHA)': [/Bibliography of the History of Art|\bBHA\b/i, 'Primo'],
    'Art Full Text': [/Art Full Text/i, 'EBSCOhost'],
    'ARTbibliographies Modern': [/ARTbibliographies/i, 'ProQuest'],
    'Avery Index to Architectural Periodicals': [/Avery Index/i, 'EBSCOhost'],
    RILM: [/\bRILM\b/, 'EBSCOhost'],
    'Music Index': [/Music Index/i, 'EBSCOhost'],
    Compendex: [/Compendex/i, 'Engineering Village'],
    Inspec: [/\bInspec\b/i, 'Engineering Village', 'EBSCOhost'],
    'CAB Abstracts': [/CAB Abstracts|CABI Digital Library/i, 'CABI Digital Library', 'Ovid'],
    AGRICOLA: [/AGRICOLA/i, 'NAL Search', 'EBSCOhost'],
    'BIOSIS Citation Index': [/BIOSIS/i, 'Web of Science'],
    'ProQuest Dissertations & Theses': [/Dissertations (&|and) Theses/i, 'ProQuest'],
  };
  // main : la base de départ ; more : selon le sujet ; from : guides suivis
  const D = [
    { name: 'Éducation', main: ['ERIC', 'Education Source', 'APA PsycInfo'], more: ['Canadian Business & Current Affairs (CBCA)'], from: [['Université de la Colombie-Britannique', 'https://guides.library.ubc.ca/education/articledatabases']] },
    { name: 'Psychologie', main: ['APA PsycInfo', 'MEDLINE'], more: ['Psychology and Behavioral Sciences Collection', 'Child Development & Adolescent Studies'], from: [['Université de l’Alberta', 'https://guides.library.ualberta.ca/bsj/arts-sciences-sociales/psychologie'], ['Université Laval', 'https://www.bibl.ulaval.ca/fichiers_site/portails/sciences_sociales/service_social/liste_bases_donnees_thematiques.pdf']] },
    { name: 'Médecine et santé publique', main: ['MEDLINE', 'Embase', 'Cochrane Library'], more: ['CINAHL', 'APA PsycInfo', 'ClinicalTrials.gov', 'Global Index Medicus'], from: [['Cochrane', 'https://www.cochrane.org/handbook/current/chapter-04'], ['McGill', 'https://libraryguides.mcgill.ca/epib619/selecting-databases']] },
    { name: 'Sciences infirmières', main: ['CINAHL', 'MEDLINE'], more: ['Cochrane Library', 'Embase', 'APA PsycInfo', 'Trip'], from: [['Université Laval', 'https://www7.bibl.ulaval.ca/sites/default/files/documents/disciplines/sciences-infirmieres/Tableau-bases-de-donnees.pdf']] },
    { name: 'Réadaptation (ergo, physio, orthophonie)', main: ['CINAHL', 'MEDLINE', 'Cochrane Library'], more: ['Embase', 'AMED', 'APA PsycInfo', 'OTseeker', 'PEDro', 'speechBITE', 'SPORTDiscus'], from: [['Université Laval', 'https://www.bibl.ulaval.ca/fichiers_site/portails/ergotherapie/ERG-1500.pdf'], ['Birmingham City University, physiothérapie', 'https://libguides.bcu.ac.uk/physiotherapy/key-databases'], ['orthophonie', 'https://libguides.bcu.ac.uk/speech-and-language-therapy/key-databases']] },
    { name: 'Travail social', main: ['Social Services Abstracts', 'Social Work Abstracts', 'Sociological Abstracts'], more: ['APA PsycInfo', 'MEDLINE', 'PAIS Index', 'Famili@'], from: [['Université de Toronto', 'https://guides.library.utoronto.ca/social-work'], ['Université Laval', 'https://www.bibl.ulaval.ca/fichiers_site/portails/sciences_sociales/service_social/liste_bases_donnees_thematiques.pdf']] },
    { name: 'Sociologie', main: ['Sociological Abstracts', 'SocINDEX'], more: ['International Bibliography of the Social Sciences (IBSS)', 'Social Services Abstracts', 'Social Work Abstracts', 'Criminal Justice Abstracts'], from: [['Université du Nouveau-Brunswick', 'https://lib.unb.ca/guides/sociology']] },
    { name: 'Criminologie', main: ['Criminal Justice Abstracts', 'NCJRS Abstracts', 'Sociological Abstracts'], more: ['APA PsycInfo', 'Canadian Business & Current Affairs (CBCA)'], from: [['Penn State', 'https://guides.libraries.psu.edu/criminaljustice'], ['Université du Nouveau-Brunswick', 'https://lib.unb.ca/guides/criminology']] },
    { name: 'Science politique', main: ['Worldwide Political Science Abstracts', 'PAIS Index'], more: ['JSTOR', 'Project MUSE'], from: [['Université du Minnesota', 'https://libguides.umn.edu/political-science']] },
    { name: 'Économie et gestion', main: ['EconLit', 'Business Source', 'ABI/INFORM'], more: ['PAIS Index', 'International Bibliography of the Social Sciences (IBSS)', 'Canadian Business & Current Affairs (CBCA)', 'JSTOR'], from: [['Université du Nouveau-Brunswick', 'https://lib.unb.ca/guides/economics'], ['Université Laval', 'https://www.bibl.ulaval.ca/fichiers_site/portails/administration/bases-donnees.pdf']] },
    { name: 'Histoire', main: ['Historical Abstracts', 'America: History and Life', 'JSTOR'], more: ['International Medieval Bibliography', 'Iter Bibliography', 'Bibliography of British and Irish History', 'L’Année philologique', 'HAPI'], from: [['Harvard', 'https://guides.library.harvard.edu/history/secondary']] },
    { name: 'Études littéraires', main: ['MLA International Bibliography', 'Klapp-Online'], more: ['JSTOR', 'Persée', 'OpenEdition', 'Iter Bibliography'], from: [['Université de Waterloo', 'https://subjectguides.uwaterloo.ca/french/articles']] },
    { name: 'Linguistique', main: ['Linguistics and Language Behavior Abstracts (LLBA)', 'MLA International Bibliography', 'Linguistic Bibliography'], more: ['BLLDB', 'ERIC'], from: [['McGill', 'https://libraryguides.mcgill.ca/linguistics']] },
    { name: 'Philosophie', main: ['Philosopher’s Index', 'PhilPapers'], more: ['JSTOR', 'Project MUSE'], from: [['Oklahoma State', 'https://info.library.okstate.edu/philosophy']] },
    { name: 'Arts et musique', main: ['International Bibliography of Art', 'Art Full Text'], more: ['Bibliography of the History of Art (BHA)', 'ARTbibliographies Modern', 'Avery Index to Architectural Periodicals', 'RILM', 'Music Index', 'JSTOR'], from: [['Johns Hopkins', 'https://guides.library.jhu.edu/art-history/researchtools/articles'], ['UMass Amherst', 'https://guides.library.umass.edu/music']] },
    { name: 'Génie et informatique', main: ['Compendex', 'IEEE Xplore', 'ACM Digital Library'], more: ['Inspec', 'arXiv', 'MathSciNet'], from: [['Smith College', 'https://libguides.smith.edu/computerscience'], ['Université d’Adélaïde', 'https://libguides.adelaide.edu.au/ecms']] },
    { name: 'Biologie et environnement', main: ['BIOSIS Citation Index', 'MEDLINE', 'BioOne'], more: ['CAB Abstracts', 'AGRICOLA', 'JSTOR'], from: [['Université du Nevada à Reno', 'https://guides.library.unr.edu/biology']] },
  ];
  const ALL = ['Scopus', 'Web of Science', 'Érudit', 'Cairn.info', 'ProQuest Dissertations & Theses', 'theses.fr'];
  const names = Object.keys(B), hit = (n, platform, base) => B[n][0].test(`${platform} ${base || ''}`);
  // bases de la liste de l'utilisateur auxquelles une recherche du journal correspond
  const match = (platform, base, plan) => plan.filter((n) => B[n] && hit(n, platform, base));
  // où la trouver ; rien à préciser quand elle a son propre site (Cochrane Library)
  const on = (n) => (B[n] && !B[n].includes(n) ? B[n].slice(1) : []);
  // déjà suivie sous ce nom, ou sous celui d'une plateforme qui n'offre que cette base (PubMed pour MEDLINE)
  const MANY = /^(ProQuest|EBSCOhost|Ovid|Web of Science|Brepolis|Primo|NAL Search|Brill Bibliographies|Engineering Village)$/;
  const same = (n, l) => n === l || (B[n] && !B[l] && !MANY.test(l) && B[n].includes(l));
  const has = (n, listed) => listed.some((l) => same(n, l) || same(l, n));
  return { D, ALL, names, match, on, has };
})();

(async () => {
'use strict';
const X = JRExport, PN = JRPins, $ = (id) => document.getElementById(id);
const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids.filter((k) => k != null)); return n; };
const btn = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; };
const num = (n) => n.toLocaleString('fr-CA');
const s = (n, one, many) => `${num(n)} ${n > 1 ? many || one + 's' : one}`;
const dayKey = (iso) => { const d = new Date(iso); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };
const dayDate = (k) => new Date(k + 'T12:00:00');
const fmt = (d, o) => new Date(d).toLocaleDateString('fr-CA', o);
const long = (d) => fmt(d, { day: 'numeric', month: 'long', year: 'numeric' });
const hour = (iso) => { const d = new Date(iso); return `${d.getHours()} h ${String(d.getMinutes()).padStart(2, '0')}`; };
const ago = (iso) => { const n = Math.round((dayDate(dayKey(new Date())) - dayDate(dayKey(iso))) / 864e5); return n <= 0 ? 'aujourd’hui' : n === 1 ? 'hier' : n < 60 ? `il y a ${n} jours` : `il y a ${Math.round(n / 30.4)} mois`; };
const STALE_MONTHS = 6;
const PLATFORMS = ["ACM Digital Library","Annual Reviews","APA PsycNet","Arctic Health","arXiv","Asta","BDSL Online","Bibliothèque et Archives Canada","Biodiversity Heritage Library","BioOne","bioRxiv","Blacklight","BLLDB","Brepolis","Brill Bibliographies","BVS","CABI Digital Library","Cairn.info","CIRRELT","ClinicalTrials.gov","Cochrane Library","Consensus","CrimRxiv","CumInCAD","Dimensions","EBSCOhost","Emerald Insight","Engineering Village","EPrints","ERIC.ed.gov (IES)","Érudit","ETS TestLink","Europe PMC","Famili@","Google Scholar","HAL","HAPI","I-Portal","IDEAS/RePEc","IEEE Xplore","IPB","Isidore","JSTOR","LeapSpace","LiSSa","MathSciNet","Narrative Sources","NBER","NUMDAM","OJS","Omeka S","OpenAlex","OpenBibArt","OpenEdition","OSF Preprints","OTseeker","Overton","Ovid","Papyrus / Scholaris (DSpace)","Pascal et Francis","PEDro","PEN","Persée","PhilPapers","PLOS","Primo","Project Euclid","Project MUSE","ProQuest","PsychPorta","Publimath","PubMed","Pythia","Redalyc","Références SST","Regesta Imperii","ROSA P","Sage Research Methods","SciELO","SciX (NASA ADS)","Scopus","Semantic Scholar","SirsiDynix","Sofia (WorldCat Discovery)","speechBITE","Syracuse","Taylor & Francis Online","The Lens","theses.fr","Trip","Undermind","VuFind","Web of Science","Wiley Online Library","zbMATH Open"];
// Accueil des bases les plus courantes, pour commencer d'un clic (les autres dépendent de l'accès de chaque bibliothèque)
const HOME = {
  __proto__: null,
  'Érudit': 'https://www.erudit.org/', 'Cairn.info': 'https://shs.cairn.info/', 'ERIC.ed.gov (IES)': 'https://eric.ed.gov/', PubMed: 'https://pubmed.ncbi.nlm.nih.gov/',
  'APA PsycNet': 'https://psycnet.apa.org/', 'Web of Science': 'https://www.webofscience.com/', Scopus: 'https://www.scopus.com/', ProQuest: 'https://www.proquest.com/',
  'theses.fr': 'https://theses.fr/', HAL: 'https://hal.science/', Isidore: 'https://isidore.science/', 'Persée': 'https://www.persee.fr/', JSTOR: 'https://www.jstor.org/',
  'Google Scholar': 'https://scholar.google.com/', 'Cochrane Library': 'https://www.cochranelibrary.com/', 'Europe PMC': 'https://europepmc.org/', OpenAlex: 'https://openalex.org/',
  'Semantic Scholar': 'https://www.semanticscholar.org/', OpenEdition: 'https://search.openedition.org/', arXiv: 'https://arxiv.org/', 'ClinicalTrials.gov': 'https://clinicaltrials.gov/',
};

/* ---------- Données ---------- */
const demo = HelikeDemo();
const PREF = 'helike-tableau-de-bord';
// ce que l'utilisateur écrit ici, rangé par nom de projet. Objets sans prototype : un projet peut s'appeler « constructor »
const KEYS = ['plan', 'skip', 'goal', 'notes', 'wit', 'marks', 'ps', 'guide'];
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const own = (o, k) => (o && Object.hasOwn(o, k) ? o[k] : undefined);
const freshPrefs = (d) => ({ view: 'vue', ...obj(d), ...Object.fromEntries(KEYS.map((k) => [k, Object.assign(Object.create(null), obj(obj(d)[k]))])) });
let prefs = freshPrefs();
try { prefs = freshPrefs(JSON.parse(localStorage.getItem(PREF) || '{}')); } catch (_) { /* stockage indisponible */ }
let unsaved = false;
const UNSAVED = 'Vos derniers ajouts ne sont pas enregistrés dans ce navigateur : son stockage est plein ou bloqué. Cliquez sur « Enregistrer mes ajouts » pour les garder dans un fichier.';
const LI = HelikeListes;
let disc = -1, discPick = new Set(); // liste par discipline ouverte, et cases cochées
const savePrefs = () => {
  try { localStorage.setItem(PREF, JSON.stringify(prefs)); if (unsaved) { unsaved = false; say(''); } } catch (_) { unsaved = true; say(UNSAVED); }
  return !unsaved;
};

// La sauvegarde ouverte reste dans ce navigateur (IndexedDB) ; rien n'est envoyé
const store = (mode, fn) => new Promise((ok) => {
  try {
    const r = indexedDB.open(PREF, 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onerror = () => ok(null);
    r.onsuccess = () => {
      const t = r.result.transaction('kv', mode);
      let q; try { q = fn(t.objectStore('kv')); } catch (_) { r.result.close(); ok(null); return; }
      t.oncomplete = () => { r.result.close(); ok(q.result); };
      t.onerror = t.onabort = () => { r.result.close(); ok(null); };
    };
  } catch (_) { ok(null); }
});

let entries = [], pins = [], source = { kind: 'demo' }, project = '', eqBase = '', allTodo = false, creating = false;

// Mêmes contrôles que la restauration d'une sauvegarde dans l'extension, et une longueur d'équation que la page peut afficher sans figer
const EQ_MAX = 20000;
const fit = (e) => { if (e.equation.length > EQ_MAX) e.equation = e.equation.slice(0, EQ_MAX) + '…'; if (typeof e.icon !== 'string') e.icon = ''; return e; };
function clean(data) {
  const list = Array.isArray(data) ? data : data && data.entries;
  if (!Array.isArray(list)) throw new Error('format');
  return {
    entries: X.shareIcons(list.map(X.normalizeEntry).filter(Boolean)).map(fit).sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
    pins: (Array.isArray(data.pins) ? data.pins : []).map(PN.normalizePin).filter(Boolean),
  };
}
function use(data, src, want) {
  const c = clean(data);
  if (!c.entries.length && !c.pins.length && src.kind === 'file') throw new Error('vide');
  entries = c.entries; pins = c.pins; source = src;
  const names = projects();
  const last = entries.length ? entries[entries.length - 1].project : '';
  project = [want, project, prefs.project, last, names[0]].find((p) => p && names.includes(p)) || want || '';
  render();
}
// projets du journal, et ceux préparés ici avant la première recherche
const projects = () => [...new Set([...[...entries, ...pins].map((x) => x.project), ...Object.keys(prefs.guide)].filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'));
const useDemo = () => use(demo.data, { kind: 'demo' }, prefs.project in prefs.guide ? prefs.project : demo.project);
const isDemo = () => source.kind === 'demo' && project === demo.project;
const planOf = () => prefs.plan[project] || (isDemo() ? demo.plan : []);
const setPlan = (list) => { prefs.plan[project] = [...new Set(list)]; savePrefs(); render(); };
const skipOf = () => prefs.skip[project] || [];
const setSkip = (list) => { prefs.skip[project] = [...new Set(list)]; savePrefs(); render(); };
// objectif de textes : repère personnel facultatif, jamais repris dans l'annexe
const goalOf = () => (project in prefs.goal ? prefs.goal[project] : isDemo() ? demo.goal : 0);
const noteOf = (day) => ((prefs.notes[project] || {})[day]) ?? (isDemo() && day === dayKey(demo.noteDay) ? demo.note : '');

// ce que l'utilisateur ajoute par projet, avec les valeurs du projet d'exemple tant qu'il n'a rien changé
const mine = (key, vide) => { if (!(project in prefs[key])) { const d = isDemo() ? demo[key] : null; return d ? structuredClone(d) : vide; } return prefs[key][project]; };
const setMine = (key, v, draw = true) => { prefs[key][project] = v; savePrefs(); if (draw) render(); };

/* ---------- Lecture du projet ---------- */
const sig = (e) => JSON.stringify([e.platform, e.base, e.equation.trim(), e.filters.filter((f) => !f.dom).map((f) => f.label + '=' + f.value).sort()]);
// Ligne(s) du tableau où ranger une recherche : la base de la liste si on la reconnaît (ERIC sur ProQuest → ERIC), sinon la plateforme
const rowsOf = (platform, base, plan) => { const m = LI.match(platform, base, plan); return m.length ? m : [platform]; };
function read() {
  const es = entries.filter((e) => e.project === project), ps = pins.filter((p) => p.project === project);
  const days = [...new Set([...es, ...ps].map((x) => dayKey(x.createdAt)))].sort();
  const plan = planOf(), pinN = new Map();
  const at = new Map(es.map((e) => [e, rowsOf(e.platform, e.base, plan)])), used = new Set(es.map((e) => e.platform)), lists = new Map();
  at.forEach((names, e) => names.forEach((n) => { if (!lists.has(n)) lists.set(n, []); lists.get(n).push(e); }));
  const from = new Map(ps.map((p) => [p, [...new Set(p.sources.filter((x) => x.platform).flatMap((x) => rowsOf(x.platform, x.base, plan)))]]));
  from.forEach((names) => names.forEach((n) => pinN.set(n, (pinN.get(n) || 0) + 1)));
  const limit = new Date(); limit.setMonth(limit.getMonth() - STALE_MONTHS);
  const totals = X.totals(es);
  const bases = [...new Set([...lists.keys(), ...plan.filter((n) => lists.has(n) || !used.has(n))])].map((name) => {
    const list = lists.get(name) || [], fin = list.filter((e) => e.final && !e.ai);
    const ai = list.length > 0 && list.every((e) => e.ai);
    // une recherche finale est « à jour » si la même recherche a été relancée depuis moins de 6 mois
    const recent = new Set(fin.length ? list.filter((e) => new Date(e.createdAt) >= limit).map(sig) : []), old = fin.filter((f) => !recent.has(sig(f)));
    const own = X.totals(list), n = own.rows.filter((r) => r.count != null);
    const shared = fin.some((e) => at.get(e).length > 1); // recherche lancée dans plusieurs bases à la fois : un seul nombre pour toutes
    const state = ai ? 'ai' : !list.length ? 'plan' : !fin.length ? 'open' : old.length ? 'old' : 'ok';
    return { name, list, fin, old, state, planned: plan.includes(name), count: n.length ? own.total : null, approx: own.approx, missing: own.missing.length, overlap: own.overlap.length > 0, shared, pf: list.length ? list.at(-1).platform : LI.on(name)[0] || name, pins: pinN.get(name) || 0, icon: (list.find((e) => e.icon) || {}).icon };
  });
  const rank = { ok: 0, old: 1, open: 2, plan: 3, ai: 4 };
  bases.sort((a, b) => rank[a.state] - rank[b.state] || a.name.localeCompare(b.name, 'fr'));
  // la liste de l'utilisateur : bases prévues et bases déjà consultées, sauf celles qu'il en a retirées
  const listed = bases.filter((b) => b.state !== 'ai' && !skipOf().includes(b.name));
  return { es, ps, days, from, bases: bases.filter((b) => b.list.length), waiting: listed.filter((b) => b.state === 'plan'), totals, listed,
    seen: listed.filter((b) => b.list.length).length, final: listed.filter((b) => b.fin.length).length };
}

function todo(d) {
  const out = [], go = (b) => btn('act', 'Voir l’historique', () => { eqBase = b; show('equations'); });
  const said = new Set(); // une recherche lancée dans plusieurs bases n'est rappelée qu'une fois
  d.listed.filter((b) => b.state === 'old').forEach((b) => b.old.forEach((f) => {
    if (said.has(f)) return; said.add(f);
    const a = f.url ? el('a', 'act', 'Relancer') : null;
    if (a) Object.assign(a, { href: f.url, target: '_blank', rel: 'noopener' });
    out.push([`Relancer la recherche finale dans ${b.name}`, `Elle date du ${long(f.createdAt)}, ${ago(f.createdAt)}. Des textes ont pu paraître depuis.`, a]);
  }));
  d.bases.filter((b) => b.missing).forEach((b) => out.push([`Saisir le nombre de résultats dans ${b.name}`, 'Une recherche finale n’a pas de nombre : elle manque au total.', go(b.name)]));
  d.bases.filter((b) => b.overlap).forEach((b) => out.push([`Vérifier les recherches finales dans ${b.name}`, 'Deux ont la même équation : leurs résultats se recoupent dans le total.', go(b.name)]));
  d.listed.filter((b) => b.state === 'open').forEach((b) => out.push([`Choisir la recherche finale dans ${b.name}`, `${s(b.list.length, 'recherche')}, aucune marquée d’une étoile dans Helike.`, go(b.name)]));
  const fresh = d.ps.filter((p) => !p.exportedAt).length;
  if (fresh) out.push([`Envoyer ${s(fresh, 'texte épinglé', 'textes épinglés')} dans Zotero ou EndNote`, 'Dans le journal Helike, bouton Exporter.', null]);
  return out;
}

/* ---------- Vues ---------- */
const STATE = {
  ok: ['ok', 'Recherche finale choisie'], old: ['warn', 'Recherche finale à relancer'], open: ['warn', 'Recherche finale à choisir'],
  plan: ['', 'À consulter'], ai: ['', 'Outil IA, hors du total'],
};
// Icône officielle : celle que l'extension a gardée de votre passage sur le site, tous projets confondus. Helike n'en fournit aucune
// (ce sont des marques, et plusieurs éditeurs exigent une autorisation écrite) : une base jamais visitée garde sa pastille.
const iconOf = (platform) => (entries.find((e) => e.icon && e.platform === platform) || {}).icon || '';
const logo = (platform) => JRBadges.platformBadge(platform, iconOf(platform));
const badge = (b) => JRBadges.platformBadge(b.pf || b.name, b.icon || iconOf(b.pf || b.name));
const where = (n) => { const l = LI.on(n); return l.length ? 'sur ' + (l.length > 1 ? l.slice(0, -1).join(', ') + ' ou ' + l.at(-1) : l[0]) : ''; };
const eqEl = (text) => el('span', 'eq', ...JREquation.eqNodes(text));

function tipFor(node, build) {
  const on = () => {
    const t = $('tip'); t.replaceChildren(...build()); t.hidden = false;
    const r = node.getBoundingClientRect(), w = t.offsetWidth, h = t.offsetHeight;
    t.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
    t.style.top = (r.top - h - 8 > 0 ? r.top - h - 8 : r.bottom + 8) + 'px';
  };
  const off = () => { $('tip').hidden = true; };
  node.addEventListener('mouseenter', on); node.addEventListener('focus', on);
  node.addEventListener('mouseleave', off); node.addEventListener('blur', off);
}

// Partir d'une liste par discipline (vue d'ensemble et préparation)
const KNOWN = [...new Set([...LI.names, ...PLATFORMS])].sort((a, b) => a.localeCompare(b, 'fr'));
// Ajouter une base par son nom
function addForm(d) {
  const inp = Object.assign(el('input'), { type: 'text', id: 'planInput', placeholder: 'Ajouter une base…' });
  inp.setAttribute('list', 'pfList'); inp.setAttribute('aria-label', 'Ajouter une base à consulter');
  const form = el('form', 'addb', inp, el('button', '', 'Ajouter'), el('datalist', ''));
  form.lastChild.id = 'pfList'; form.lastChild.append(...KNOWN.filter((p) => !d.listed.some((b) => b.name === p)).map((p) => Object.assign(el('option'), { value: p })));
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const v = inp.value.trim().slice(0, 100); if (!v) return;
    const name = KNOWN.find((p) => p.toLowerCase() === v.toLowerCase()) || v;
    if (skipOf().includes(name)) prefs.skip[project] = skipOf().filter((k) => k !== name);
    setPlan([...planOf(), name]); $('planInput').focus();
  });
  return form;
}
function discBox(d) {
  const listed = [...d.listed.map((b) => b.name), ...planOf()], D = LI.D[disc];
  const sel = el('select', '', Object.assign(el('option', '', 'Partir d’une discipline…'), { value: -1 }), ...LI.D.map((x, i) => [x, i]).sort((a, b) => a[0].name.localeCompare(b[0].name, 'fr')).map(([x, i]) => Object.assign(el('option', '', x.name), { value: i })));
  sel.id = 'disc'; sel.value = disc; sel.setAttribute('aria-label', 'Listes de bases par discipline');
  sel.addEventListener('change', () => { disc = Number(sel.value); discPick = new Set(LI.D[disc] ? LI.D[disc].main.filter((n) => !LI.has(n, listed)) : []); render(); $('disc').focus(); });
  const box = el('div', 'disc', sel); if (!D) return box;
  const add = btn('act main-act', '', () => {
    const l = [...discPick]; prefs.skip[project] = skipOf().filter((n) => !l.includes(n));
    disc = -1; discPick = new Set(); setPlan([...planOf(), ...l]); $('disc').focus();
  });
  const count = () => { add.textContent = discPick.size ? `Ajouter ${s(discPick.size, 'base')}` : 'Aucune base cochée'; add.disabled = !discPick.size; };
  const group = (title, list) => el('fieldset', '', el('legend', '', title), ...list.map((n) => {
    const there = LI.has(n, listed), c = Object.assign(el('input'), { type: 'checkbox', checked: there || discPick.has(n), disabled: there });
    c.addEventListener('change', () => { if (c.checked) discPick.add(n); else discPick.delete(n); count(); });
    return el('label', there ? 'there' : '', c, el('span', '', n, el('em', '', there ? 'déjà dans votre liste' : where(n))));
  }));
  count();
  const links = D.from.flatMap(([n, href], i) => [i ? ', ' : '', Object.assign(el('a', '', n), { href, target: '_blank', rel: 'noopener' })]);
  box.append(el('div', 'discp', group('Pour commencer', D.main), group('Selon votre sujet', D.more), group('Dans toutes les disciplines', LI.ALL),
    el('p', 'muted', 'D’après les guides de : ', ...links, '. Les bases de la dernière section sont une suggestion d’Helike. L’accès dépend de votre bibliothèque : elle peut aussi vous conseiller.'),
    el('div', 'disca', add, btn('act', 'Fermer', () => { disc = -1; render(); $('disc').focus(); }))));
  return box;
}

// Question de recherche : modifiable en cours de route, chaque version gardée avec sa date (guide.q au départ, puis guide.qs)
let asking = false;
const askOf = (g) => (g ? (g.qs && g.qs.length ? g.qs.at(-1).q : g.q.trim()) : '');
function question(d) {
  const g = guideOf(), cur = askOf(g), old = g && g.qs ? g.qs : [];
  if (!asking) {
    const open = () => { asking = true; render(); $('askQ').focus(); };
    if (!cur) return btn('link ask0', '✎ Ajouter votre question de recherche', open);
    const pen = btn('x pen', '✎', open); pen.title = 'Affiner la question'; pen.setAttribute('aria-label', 'Affiner la question de recherche');
    const first = g.go || (d.es[0] || {}).createdAt, all = [{ q: g.q.trim(), at: first }, ...old].reverse();
    return el('div', 'ask', el('div', 'askl', el('p', '', cur), pen), old.length ? el('details', '', el('summary', '', `Affinée ${s(old.length, 'fois', 'fois')}, voir les versions`),
      el('ol', '', ...all.map((v, i) => el('li', i ? '' : 'now', el('span', 'muted', (v.at ? long(new Date(v.at)) : 'Au départ') + (i === all.length - 1 ? ', question de départ' : i ? '' : ', version actuelle')), el('p', '', v.q), v.why ? el('p', 'muted', v.why) : null)))) : null);
  }
  const q = Object.assign(el('textarea'), { id: 'askQ', rows: 2, value: cur, maxLength: 1000 }); q.setAttribute('aria-label', 'Question de recherche');
  const why = Object.assign(el('input'), { type: 'text', id: 'askWhy', maxLength: 300, placeholder: 'Pourquoi ce changement ? (facultatif)' }); why.setAttribute('aria-label', 'Pourquoi ce changement ?');
  const close = () => { asking = false; render(); };
  const save = (fix) => {
    const v = q.value.trim(), x = structuredClone(g || newGuide()); if (!v || v === cur) return close();
    if (!cur) x.q = v; else if (!fix) x.qs = [...(x.qs || []), { q: v, at: new Date().toISOString(), why: why.value.trim() }]; else if (old.length) x.qs.at(-1).q = v; else x.q = v;
    if (!x.go) x.go = (d.es[0] || d.ps[0] || { createdAt: new Date().toISOString() }).createdAt;
    asking = false; setMine('guide', x);
  };
  return el('div', 'ask', q, cur ? why : null, el('div', 'disca', btn('act main-act', cur ? 'Garder comme nouvelle version' : 'Enregistrer', () => save(false)), cur ? btn('act', 'Simple correction', () => save(true)) : null, btn('act', 'Annuler', close)),
    cur ? el('p', 'muted', 'La nouvelle version s’ajoute à l’historique. Une simple correction, comme une faute de frappe, remplace le texte sans laisser de trace.') : null);
}

// Menu « ⋯ » d'une ligne : un seul choix pour l'instant
let asideOpen = false;
function dots(name) {
  const b = btn('dots', '⋯'), m = el('div', 'menu', btn('', 'Écarter cette base', () => { m.hidePopover(); asideOpen = false; setSkip([...skipOf(), name]); document.querySelector('.aside summary')?.focus(); }));
  m.popover = 'auto'; b.popoverTargetElement = m; b.title = 'Options'; b.setAttribute('aria-label', `Options pour ${name}`);
  const close = () => m.hidePopover();
  m.addEventListener('toggle', (ev) => {
    if (ev.newState !== 'open') { removeEventListener('scroll', close, true); return; }
    const r = b.getBoundingClientRect(), below = r.bottom + 4 + m.offsetHeight < innerHeight;
    m.style.left = Math.max(8, r.right - m.offsetWidth) + 'px'; m.style.top = (below ? r.bottom + 4 : r.top - 4 - m.offsetHeight) + 'px'; m.classList.add('on');
    m.firstChild.focus({ preventScroll: true }); addEventListener('scroll', close, true);
  });
  return el('div', '', b, m);
}
function vue(d) {
  const fresh = d.ps.filter((p) => !p.exportedAt).length, n = d.listed.length, goal = goalOf();
  const pct = (x, of) => (of ? Math.floor(x / of * 100) : 0);
  const meter = (label, x, of, sub, fin) => {
    const bar = el('div', 'meter' + (fin ? ' fin' : ''), el('i')); bar.firstChild.style.width = Math.min(100, pct(x, of)) + '%';
    bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-label', label); bar.setAttribute('aria-valuenow', Math.min(100, pct(x, of))); bar.setAttribute('aria-valuemin', 0); bar.setAttribute('aria-valuemax', 100);
    return el('div', '', el('span', '', label), el('b', '', num(pct(x, of)), el('small', '', ' %')), bar, el('em', '', `${num(x)} sur ${num(of)}`, sub ? ', ' + sub : ''));
  };
  const old = d.listed.filter((b) => b.state === 'old').length;
  const edit = btn('link', goal ? 'Modifier l’objectif' : 'Fixer un objectif', () => {
    const inp = Object.assign(el('input'), { type: 'number', id: 'goalInput', min: 0, max: 100000, value: goal || '', placeholder: 'ex. 40' });
    inp.setAttribute('aria-label', 'Nombre de textes visé, vide pour aucun');
    const f = el('form', 'goal', inp, el('button', '', 'OK'));
    f.addEventListener('submit', (ev) => { ev.preventDefault(); prefs.goal[project] = Math.max(0, Math.min(100000, Math.round(Number(inp.value) || 0))); savePrefs(); render(); });
    edit.replaceWith(f); inp.focus(); inp.select();
  });
  const texts = goal ? meter('Textes épinglés', d.ps.length, goal, '') : el('div', '', el('span', '', 'Textes épinglés'), el('b', '', num(d.ps.length)), el('em', '', fresh ? `${num(fresh)} à exporter` : d.ps.length ? 'tous exportés' : 'aucun pour l’instant'));
  texts.append(edit);
  const figs = el('div', 'figs',
    meter('Bases consultées', d.seen, n, ''),
    meter('Recherches finales choisies', d.final, n, old ? `${num(old)} à relancer` : '', true),
    texts,
    el('div', '', el('span', '', 'Notices repérées'), el('b', '', num(d.totals.total)), el('em', '', 'recherches finales, avant doublons')));

  const items = todo(d), cut = allTodo ? items : items.slice(0, 5);
  const left = el('div', '', el('h2', '', 'À faire ensuite'),
    items.length ? el('ul', 'todo', ...cut.map(([t, why, a]) => el('li', '', el('div', '', el('b', '', t), el('span', '', why)), a))) : el('p', 'empty', !d.es.length ? 'Ouvrez une première base et lancez-y votre équation : Helike consigne la recherche.' : 'Rien en attente : chaque base consultée a une recherche finale récente.'));
  if (items.length > cut.length) left.append(btn('more', `Voir ${s(items.length - cut.length, 'autre')}`, () => { allTodo = true; render(); }));
  // Bases à consulter : la liste que l'utilisateur compose
  const wait = el('div', 'wait', el('h2', '', 'Bases à consulter'));
  const gd = guideOf();
  if (d.waiting.length) wait.append(el('ul', '', ...d.waiting.map((b) => {
    const x = btn('x', '✕', () => setPlan(planOf().filter((k) => k !== b.name))); x.title = 'Retirer de la liste'; x.setAttribute('aria-label', `Retirer ${b.name} de la liste`);
    const eq = gd && eqFor(b.name) ? pickOf(gd, [b.name]).find((y) => eqText(gd, y)) : null;
    const home = HOME[b.name] || (LI.on(b.name).length === 1 || ['ERIC', 'MEDLINE'].includes(b.name) ? HOME[LI.on(b.name)[0]] : null);
    const go = home ? Object.assign(el('a', 'act', 'Ouvrir'), { href: home, target: '_blank', rel: 'noopener' }) : null;
    return el('li', '', badge(b), el('div', 'nm', el('strong', '', b.name), where(b.name) ? el('span', 'tag', where(b.name)) : null, eq ? copyBtn('link', 'Copier l’équation' + (eq.sur ? ` (${eq.sur})` : ''), eqText(gd, eq), b.name) : null), go, x);
  })));
  else wait.append(el('p', 'empty', n ? 'Toutes les bases de votre liste ont été consultées.' : 'Ajoutez les bases que vous comptez consulter pour suivre votre progression.'));
  wait.append(addForm(d), discBox(d));
  const day = d.days.at(-1), right = el('div', 'last');
  if (day) {
    const es = d.es.filter((e) => dayKey(e.createdAt) === day), n = noteOf(day);
    right.append(el('h2', '', 'Dernière séance'),
      el('p', 'muted', `${long(dayDate(day))}, ${ago(dayDate(day).toISOString())}. ${[...new Set(es.map((e) => e.platform))].join(', ')}`),
      el('p', n ? 'n' : 'empty', n || 'Aucune note pour la prochaine fois.'),
      btn('act', n ? 'Modifier la note' : 'Écrire une note', () => { sess = { project, day, month: monthOf(day) }; eqBase = ''; show('equations'); const t = document.querySelector('.sess textarea'); if (t) t.focus(); }));
  }

  // Une ligne par base ; le détail par date est dans Historique. Les bases écartées sont rangées sous le tableau
  const offs = d.bases.filter((b) => b.state !== 'ai' && skipOf().includes(b.name)), kept = d.bases.filter((b) => !offs.includes(b));
  const head = el('tr', '', el('th', '', 'Base'), el('th', 'r', 'Recherches'), el('th', 'r when', 'Dernière'), el('th', 'r', 'Notices'), el('th', 'r', 'Textes'), el('th', 'dotc'));
  const rows = kept.map((b) => {
    const [cls, label] = STATE[b.state];
    const first = el('div', 'base', badge(b), el('div', 'nm', el('strong', '', b.name), el('span', 'tag ' + cls, label)));
    const go = btn('num', num(b.list.length), () => { eqBase = b.name; show('equations'); }); go.title = 'Voir l’historique'; go.setAttribute('aria-label', `${b.name} : ${s(b.list.length, 'recherche')}, voir l’historique`);
    const last = new Date(b.list.at(-1).createdAt);
    return el('tr', '', el('td', '', first), el('td', 'r', go), el('td', 'r when', fmt(last, { day: 'numeric', month: 'short', ...(last.getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}) })),      el('td', 'r', b.count == null ? '–' : num(b.count) + (b.approx ? ' env.' : '') + (b.shared ? ' *' : '')), el('td', 'r', b.pins ? num(b.pins) : '–'), el('td', 'dotc', b.state === 'ai' ? null : dots(b.name)));
  });
  const sc = el('div', 'scroll', el('table', '', el('thead', '', head), el('tbody', '', ...rows)));
  const aside = offs.length ? el('details', 'aside', el('summary', '', `Bases écartées (${num(offs.length)})`), el('ul', '', ...offs.map((b) => {
    const x = btn('act', 'Reprendre', () => { asideOpen = offs.length > 1; setSkip(skipOf().filter((k) => k !== b.name)); }); x.setAttribute('aria-label', `Reprendre ${b.name}`);
    return el('li', '', badge(b), el('div', 'nm', el('strong', '', b.name), el('span', 'tag', s(b.list.length, 'recherche'))), x);
  }))) : null;
  if (aside) { aside.open = asideOpen; aside.addEventListener('toggle', () => { asideOpen = aside.open; }); }
  const key = kept.some((b) => b.shared) ? el('p', 'key', el('span', '', '* nombre commun à plusieurs bases interrogées ensemble')) : null;
  const fin = el('p', 'muted finnote', el('b', '', 'Recherche finale : '), 'celle que vous retenez dans une base, une fois l’équation au point. Vous la marquez d’une étoile ★ dans le journal Helike.');
  return [question(d), figs, fin, el('div', 'next', left, el('div', '', wait, day ? right : null)), ...(d.bases.length ? [el('h2', '', 'Le parcours, base par base'), kept.length ? sc : null, key, aside] : []), depart(d)].filter(Boolean);
}

/* Différence entre deux équations, mot à mot (plus longue suite commune) */
const toks = (t) => t.match(/"[^"]*"|«[^»]*»|“[^”]*”|[()]|[^\s()"«“]+|["«“]/g) || [];
function diff(a, b) {
  const A = toks(a).slice(0, 600), B = toks(b).slice(0, 600), L = Array.from({ length: A.length + 1 }, () => new Uint16Array(B.length + 1));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < A.length || j < B.length) {
    if (i < A.length && j < B.length && A[i] === B[j]) { out.push(['=', B[j]]); i++; j++; }
    else if (i < A.length && (j >= B.length || L[i + 1][j] >= L[i][j + 1])) out.push(['-', A[i++]]);
    else out.push(['+', B[j++]]);
  }
  return out;
}
function diffEl(prev, cur) {
  const box = el('div', 'eq'); let open = true;
  if (prev == null) { box.append(...JREquation.eqNodes(cur)); return box; }
  diff(prev, cur).forEach(([k, t]) => {
    const par = t === '(' || t === ')', op = /^(AND|OR|NOT|ET|OU|SAUF)$/.test(t);
    if (k === '-' && (par || op)) return; // seuls les mots retirés sont montrés
    if (!open && t !== ')') box.append(' ');
    open = t === '(';
    const inner = op ? el('span', 'op', t) : t;
    box.append(k === '=' || par || op ? inner : el(k === '+' ? 'ins' : 'del', '', inner));
  });
  return box;
}
// Ce qui a changé depuis la recherche p : équation, filtres, puis notes et textes épinglés
function change(e, p, runs, links) {
  const mid = el('div', '', diffEl(p && !e.ai ? p.equation : null, e.equation));
  const f = (l) => l.map((x) => `${x.label} : ${x.value}`), now = f(e.filters), was = p ? f(p.filters) : now;
  const fl = [...now.map((x) => (was.includes(x) ? x : el('ins', '', x))), ...was.filter((x) => !now.includes(x)).map((x) => el('del', '', x))];
  if (fl.length) { const box = el('div', 'f', 'Filtres : '); fl.forEach((x, k) => box.append(k ? ', ' : '', x)); mid.append(box); }
  const n = runs.reduce((a, x) => a + (links.get(x.id) || 0), 0);
  if (n) mid.append(el('div', 'f', `A mené à ${s(n, 'texte épinglé', 'textes épinglés')}.`));
  if (e.note) mid.append(el('div', 'why', '✎ ' + e.note));
  return mid;
}
function result(e, p, fin, max) {
  const right = el('div', 'num');
  if (e.ai) { right.append(el('b', '', e.ai.included == null ? '–' : num(e.ai.included)), el('span', '', 'articles retenus par l’outil')); return right; }
  const ch = p && p.count && e.count != null ? Math.round((e.count - p.count) / p.count * 100) : null;
  right.append(el('b', '', e.count == null ? '–' : num(e.count)), el('span', '', 'résultats' + (ch ? ` (${ch > 0 ? '+' : '−'}${num(Math.abs(ch))} %)` : '')));
  if (max && e.count != null) { const bar = el('div', 'bar' + (fin ? ' fin' : '')); bar.style.width = Math.max(.5, e.count / max * 100) + '%'; right.append(bar); }
  if (fin) right.append(el('div', 'fin-l', '★ Recherche finale'));
  return right;
}
const legend = (t) => el('p', 'dkey vers muted', el('ins', '', 'ajouté'), ' ou ', el('del', '', 'retiré'), ` par rapport à la recherche précédente${t}`);

/* ---------- Historique : le calendrier, puis l'évolution dans une base si on la demande ---------- */
function historique(d) { return eqBase && d.bases.some((b) => b.name === eqBase) ? evolution(d) : agenda(d); }
function evolution(d) {
  const b = d.bases.find((x) => x.name === eqBase);
  const back = btn('link back', '‹ Retour au calendrier', () => { eqBase = ''; render(); document.querySelector('.cal [aria-pressed=true]')?.focus(); });
  const chips = el('div', 'chips', ...d.bases.map((x) => { const c = btn(x === b ? 'on' : '', '', () => { eqBase = x.name; render(); }); c.append(badge(x), x.name, el('span', 'nb', num(x.list.length))); c.setAttribute('aria-label', `${x.name}, ${s(x.list.length, 'recherche')}`); c.setAttribute('aria-pressed', String(x === b)); return c; }));
  // relances de la même recherche regroupées
  const bySig = new Map();
  b.list.forEach((e) => { const k = sig(e); if (bySig.has(k)) bySig.get(k).runs.push(e); else bySig.set(k, { runs: [e] }); });
  const vs = [...bySig.values()], max = Math.max(1, ...b.list.map((e) => e.count || 0)), links = PN.countBySearch(d.ps);
  const lis = vs.map((v, i) => {
    const e = v.runs.at(-1), p = i ? vs[i - 1].runs.at(-1) : null, mid = change(e, p, v.runs, links);
    if (v.runs.length > 1) mid.append(el('div', 'f', 'Lancée ' + v.runs.length + ' fois : ' + v.runs.map((x) => `${long(x.createdAt)} (${x.count == null ? 'nombre inconnu' : num(x.count)})`).join(', ')));
    return el('li', '', el('time', '', fmt(v.runs[0].createdAt, { day: 'numeric', month: 'short', year: 'numeric' })), mid, result(e, p, v.runs.some((x) => x.final) && !e.ai, max));
  });
  return [back, chips, ...(vs.length > 1 && b.state !== 'ai' ? [legend('')] : []), el('ol', 'vers', ...lis)];
}

let sess = { project: '', day: '', month: 0 }; // séance affichée et mois du calendrier (année × 12 + mois)
const monthOf = (k) => +k.slice(0, 4) * 12 + +k.slice(5, 7) - 1;
const week0 = /-(CA|US)\b/.test(navigator.language) ? 0 : 1; // la semaine commence le dimanche au Canada, le lundi ailleurs
function agenda(d) {
  if (!d.days.length) return [el('p', 'empty', 'Aucune recherche consignée dans ce projet.')];
  if (sess.project !== project || !d.days.includes(sess.day)) sess = { project, day: d.days.at(-1), month: monthOf(d.days.at(-1)) };
  const cal = el('div', 'cal'), pane = el('div', 'pane');
  const go = (day) => { sess.day = day; sess.month = monthOf(day); draw(); };
  function draw() { cal.replaceChildren(...calendar(d, go, draw)); pane.replaceChildren(seance(d, sess.day, go)); }
  draw();
  return [el('div', 'agenda', cal, pane)];
}
function calendar(d, go, draw) {
  const y = Math.floor(sess.month / 12), m = sess.month % 12, key = (n) => `${String(y).padStart(4, '0')}-${String(m + 1).padStart(2, '0')}-${String(n).padStart(2, '0')}`;
  const first = dayDate(key(1)), blanks = (first.getDay() - week0 + 7) % 7, last = new Date(first); last.setMonth(m + 1, 0);
  const step = (cls, sign, label, by, off) => { const b = btn('mstep ' + cls, sign, () => { sess.month += by; draw(); const n = document.querySelector('.cal .' + cls); (n.disabled ? document.querySelector('.cal .mstep:not(:disabled)') : n)?.focus(); }); b.setAttribute('aria-label', label); b.disabled = off; return b; };
  const title = el('h2', '', fmt(first, { month: 'long', year: 'numeric' })); title.setAttribute('aria-live', 'polite');
  // bornes : de la première séance à aujourd'hui (ou à la dernière séance, si l'horloge de l'ordinateur retarde)
  const start = d.days[0], today = dayKey(new Date()), end = today > d.days.at(-1) ? today : d.days.at(-1);
  const cells = [];
  for (let i = 0; i < 7; i++) { const c = el('span', 'wd', fmt(new Date(2023, 0, 1 + week0 + i, 12), { weekday: 'narrow' })); c.setAttribute('aria-hidden', 'true'); cells.push(c); }
  for (let i = 0; i < blanks; i++) cells.push(el('span'));
  for (let n = 1; n <= last.getDate(); n++) {
    const k = key(n);
    if (!d.days.includes(k)) { const c = el('span', 'd' + (k < start || k > end ? ' out' : '') + (k === today ? ' today' : ''), String(n)); if (k === today) c.title = 'Aujourd’hui'; cells.push(c); continue; }
    const c = btn('d' + (noteOf(k).trim() ? ' noted' : '') + (k === today ? ' today' : ''), String(n), () => { go(k); document.querySelector('.cal [aria-pressed=true]')?.focus(); });
    c.setAttribute('aria-pressed', String(k === sess.day)); c.setAttribute('aria-label', `Séance du ${long(dayDate(k))}${noteOf(k).trim() ? ', avec une note' : ''}`);
    cells.push(c);
  }
  return [el('div', 'calhead', step('prev', '‹', 'Mois précédent', -1, sess.month <= monthOf(start)), title, step('next1', '›', 'Mois suivant', 1, sess.month >= monthOf(end))),
    el('div', 'grid', ...cells), el('p', 'calkey', 'Séance avec une note')];
}
function seance(d, day, go) {
  const es = d.es.filter((e) => dayKey(e.createdAt) === day), ps = d.ps.filter((p) => dayKey(p.createdAt) === day);
  const ts = [...es, ...ps].map((x) => x.createdAt).sort(), bases = new Set(es.map((e) => e.platform));
  const parts = [es.length ? `${s(es.length, 'recherche')} dans ${s(bases.size, 'base')}` : '', ps.length ? s(ps.length, 'texte épinglé', 'textes épinglés') : '', hour(ts[0]) + (hour(ts[0]) !== hour(ts.at(-1)) ? ' à ' + hour(ts.at(-1)) : '')];
  // les recherches du jour, par base ; une même recherche relancée dans la journée ne prend qu'une ligne
  const groups = new Map(), links = PN.countBySearch(d.ps);
  es.forEach((e) => {
    const bs = d.bases.filter((b) => b.list.includes(e)), k = bs.length === 1 ? bs[0].name : e.platform;
    if (!groups.has(k)) groups.set(k, { b: bs[0], bySig: new Map() });
    const m = groups.get(k).bySig, g = sig(e); if (m.has(g)) m.get(g).push(e); else m.set(g, [e]);
  });
  let changed = false;
  const secs = [...groups].map(([name, { b, bySig }]) => {
    const lis = [...bySig.values()].map((runs) => {
      const e = runs.at(-1), before = b.list.slice(0, b.list.indexOf(runs[0])), same = before.findLast((x) => sig(x) === sig(e)), p = same || before.at(-1) || null;
      const mid = change(e, p, runs, links); if (mid.querySelector('ins, del')) changed = true;
      if (same) mid.append(el('div', 'f', `Déjà lancée le ${long(same.createdAt)}.`));
      if (runs.length > 1) mid.append(el('div', 'f', `Lancée ${runs.length} fois ce jour-là.`));
      return el('li', '', mid, result(e, p, runs.some((x) => x.final) && !e.ai));
    });
    const head = el('div', 'gh', el('h3', '', badge(b), name));
    if (b.list.length > lis.length) { const all = btn('link', 'Voir l’évolution', () => { eqBase = b.name; render(); scrollTo(0, 0); document.querySelector('.back')?.focus(); }); all.setAttribute('aria-label', `Voir l’évolution des équations dans ${b.name}`); head.append(all); }
    return el('section', 'grp', head, el('ol', 'vers', ...lis));
  });
  if (ps.length) secs.push(el('section', 'grp', el('div', 'gh', el('h3', '', plural(ps.length, 'Texte épinglé', 'Textes épinglés'))), el('ul', 'pinned', ...ps.map((p) => el('li', '', p.meta.title)))));
  const ta = Object.assign(el('textarea'), { id: 'note-' + day, value: noteOf(day), placeholder: 'Où j’en suis, quoi essayer…', maxLength: 5000 });
  ta.addEventListener('input', () => { (prefs.notes[project] ||= {})[day] = ta.value; savePrefs(); document.querySelector('.cal [aria-pressed=true]')?.classList.toggle('noted', !!ta.value.trim()); });
  const lab = el('label', '', 'Pour la prochaine fois'); lab.htmlFor = ta.id;
  const i = d.days.indexOf(day), move = (label, k) => { const b = btn('link', label, () => { go(k); [...document.querySelectorAll('.sessnav button')].find((x) => x.textContent === label && !x.disabled)?.focus(); }); b.disabled = !k; return b; };
  return el('article', 'sess', el('h2', '', fmt(dayDate(day), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })), el('p', 'meta', parts.filter(Boolean).join(', ')), changed ? legend(' dans la même base') : null, ...secs, el('div', 'sessnote', lab, ta),
    ...(d.days.length > 1 ? [el('div', 'sessnav', move('Séance précédente', d.days[i - 1]), move('Séance suivante', d.days[i + 1]))] : []));
}

/* ---------- Affichage ---------- */

/* ---------- Statistiques ---------- */
const plural = (n, one, many) => (n > 1 ? many : one);
// colonnes verticales : une valeur par séance ou par année
function columns(rows, label) {
  const max = Math.max(1, ...rows.map((r) => r.n));
  return el('div', 'scroll', el('div', 'cols', ...rows.map((r) => {
    const bar = el('i'); bar.style.height = r.n / max * 130 + 'px';
    const c = el('div', 'col', el('b', '', num(r.n)), bar, el('span', '', r.name));
    c.tabIndex = 0; c.setAttribute('aria-label', `${r.name} : ${label(r.n)}`);
    if (r.tip) tipFor(c, r.tip);
    return c;
  })));
}
function stats(d) {
  if (!d.ps.length) return [el('p', 'empty', 'Les statistiques apparaîtront dès le premier texte épinglé dans Helike.')];
  const from = (p) => d.from.get(p);
  const names = [...new Set([...d.bases.map((b) => b.name), ...d.ps.flatMap(from)])];
  const rows = names.map((name) => {
    const ps = d.ps.filter((p) => from(p).includes(name)), only = ps.filter((p) => from(p).length === 1).length;
    const b = d.bases.find((x) => x.name === name);
    return { name, b, n: ps.length, only, runs: b ? b.list.length : 0 };
  }).sort((a, b) => b.n - a.n || a.name.localeCompare(b.name, 'fr'));
  const max = Math.max(...rows.map((r) => r.n));
  const orphan = d.ps.filter((p) => !p.sources.length).length, guessed = d.ps.filter((p) => p.sources.some((x) => x.guessed)).length;
  const baseT = el('table', 'yield', el('thead', '', el('tr', '', el('th', '', 'Base'), el('th', 'w', 'Textes épinglés'), el('th', 'r', 'Trouvés seulement ici'), el('th', 'r', 'Recherches'))),
    el('tbody', '', ...rows.map((r) => {
      const track = el('div', 'stack2'); const a = el('i', 'only'), c = el('i', 'also');
      a.style.width = r.only / max * 100 + '%'; c.style.width = (r.n - r.only) / max * 100 + '%';
      if (r.only) track.append(a); if (r.n - r.only) track.append(c);
      const cell = el('div', 'barcell', track, el('b', '', num(r.n)));
      return el('tr', '', el('td', '', el('div', 'base', r.b ? badge(r.b) : logo(r.name), el('strong', '', r.name))), el('td', 'w', cell), el('td', 'r', num(r.only)), el('td', 'r', num(r.runs)));
    })));
  const sw = (cls, t) => el('span', '', el('i', cls), t);
  const notes = [orphan ? `${s(orphan, 'texte')} sans provenance connue.` : '', guessed ? `${s(guessed, 'provenance supposée', 'provenances supposées')} par Helike.` : ''].filter(Boolean).join(' ');

  // rendement par équation, relances regroupées
  const eqs = new Map();
  d.es.forEach((e) => { const k = sig(e); if (!eqs.has(k)) eqs.set(k, { e, ids: new Set() }); const g = eqs.get(k); g.ids.add(e.id); g.e = e; });
  const er = [...eqs.values()].map((g) => ({ ...g, n: d.ps.filter((p) => p.sources.some((x) => g.ids.has(x.entryId))).length })).sort((a, b) => b.n - a.n);
  const good = er.filter((x) => x.n), none = er.length - good.length, m2 = good.length ? good[0].n : 1;
  const eqList = el('ol', 'eqrank', ...good.slice(0, 8).map((x) => {
    const bar = el('div', 'bar' + (x.e.final && !x.e.ai ? ' fin' : '')); bar.style.width = x.n / m2 * 100 + '%';
    return el('li', '', el('div', '', el('strong', '', x.e.platform), x.e.final && !x.e.ai ? el('span', 'fin-l', '  ★ Recherche finale') : null, el('div', '', eqEl(x.e.equation))),
      el('div', 'num', el('b', '', num(x.n)), el('span', '', plural(x.n, 'texte', 'textes') + (x.e.count ? ` pour ${s(x.e.count, 'résultat')}` : '')), bar));
  }));

  const perDay = d.days.map((k) => { const ps = d.ps.filter((p) => dayKey(p.createdAt) === k); return { name: fmt(dayDate(k), { day: 'numeric', month: 'short' }), n: ps.length, tip: ps.length ? () => ps.map((p) => el('p', '', p.meta.title)) : null }; });
  const years = d.ps.map((p) => parseInt(p.meta.year, 10)).filter((y) => y > 1500 && y < 2200), yr = [];
  if (years.length) {
    const lo = Math.min(...years), hi = Math.max(...years), step = hi - lo > 60 ? 10 : hi - lo > 11 ? 5 : 1;
    for (let y = Math.floor(lo / step) * step; y <= hi; y += step) yr.push({ name: step > 1 ? `${y}-${y + step - 1}` : String(y), n: years.filter((v) => v >= y && v < y + step).length });
  }
  const jr = new Map(); d.ps.forEach((p) => { const j = p.meta.journal; if (j) jr.set(j, (jr.get(j) || 0) + 1); });
  const js = [...jr].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr')).slice(0, 6);
  const best = [...rows].sort((a, b) => b.only - a.only)[0];
  return [
    el('section', 'st', el('h2', '', 'Ce que rapporte chaque base'),
      el('p', 'lead', best.only ? `${best.name} a apporté ${s(best.only, 'texte', 'textes')} que vous n’avez ${plural(best.only, 'épinglé', 'épinglés')} nulle part ailleurs.` : 'Chaque texte a été épinglé depuis plusieurs bases.'),
      el('div', 'scroll', baseT), el('p', 'key', sw('only', 'épinglés depuis cette base seulement'), sw('also', 'épinglés aussi depuis une autre base')), notes ? el('p', 'muted', notes) : null),
    el('section', 'st', el('h2', '', 'Les équations qui ont mené à des textes'),
      good.length ? eqList : el('p', 'empty', 'Aucun texte épinglé n’est rattaché à une recherche.'),
      none ? el('p', 'muted', `${s(none, 'autre équation', 'autres équations')} sans texte épinglé.`) : null),
    el('section', 'st', el('h2', '', 'Nouveaux textes par séance'), columns(perDay, (n) => s(n, 'texte épinglé', 'textes épinglés')),
      el('p', 'muted', 'Si le nombre reste bas alors que vous variez les bases et les équations, la recherche approche peut-être de la saturation.')),
    el('div', 'folds', el('details', 'fold', el('summary', '', 'Années de publication'), yr.length ? columns(yr, (n) => s(n, 'texte')) : el('p', 'empty', 'Années inconnues.')),
      el('details', 'fold', el('summary', '', 'Revues les plus présentes'), js.length ? el('ul', 'plain', ...js.map(([j, n]) => el('li', '', el('span', '', j), el('b', '', num(n))))) : el('p', 'empty', 'Aucune revue connue.'))),
  ];
}

/* ---------- Vérifications : articles témoins et PRISMA-S ---------- */
// Onglet masqué pour le moment (pas dans VIEWS). Ce qui y a été saisi reste enregistré : prefs.wit, marks et ps.
const MARK = { '': ['?', 'pas encore vérifié'], oui: ['✓', 'trouvé'], non: ['✕', 'pas trouvé'], na: ['–', 'absent de cette base'] };
const NEXT = { '': 'oui', oui: 'non', non: 'na', na: '' };
const flat = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const doiOf = (t) => ((String(t).match(/10\.\d{4,9}\/\S+/) || [''])[0]).toLowerCase().replace(/[.,;)]+$/, '');
const pinOfWit = (d, w) => d.ps.find((p) => { const x = doiOf(w.title); return x ? p.meta.doi.toLowerCase() === x : flat(p.meta.title) === flat(w.title); });
function temoins(d) {
  const wit = mine('wit', []), marks = mine('marks', {});
  // une colonne par base classique : sa recherche finale, sinon la dernière lancée
  const cols = d.bases.filter((b) => b.state !== 'ai' && !skipOf().includes(b.name)).map((b) => ({ b, e: b.fin.at(-1) || b.list.at(-1) }));
  const state = (w, c) => {
    const hand = own(own(marks, w.id), c.e.id); if (hand !== undefined) return [hand, false];
    const p = pinOfWit(d, w), ids = c.b.list.filter((e) => sig(e) === sig(c.e)).map((e) => e.id);
    return p && p.sources.some((x) => !x.guessed && ids.includes(x.entryId)) ? ['oui', true] : ['', false];
  };
  const box = el('section', 'st', el('h2', '', 'Articles témoins'), el('p', 'lead', 'Des articles que votre recherche doit absolument retrouver. S’il en manque un, l’équation est sans doute à élargir.'));
  if (wit.length && cols.length) {
    const found = wit.filter((w) => cols.some((c) => state(w, c)[0] === 'oui')).length;
    const score = (c) => { const v = wit.map((w) => state(w, c)[0]).filter((x) => x === 'oui' || x === 'non'); return v.length ? `${v.filter((x) => x === 'oui').length} sur ${v.length}` : '–'; };
    const rows = wit.map((w) => {
      const x = btn('x skip', 'Retirer', () => { const m = { ...marks }; delete m[w.id]; prefs.marks[project] = m; setMine('wit', wit.filter((k) => k.id !== w.id)); }); x.setAttribute('aria-label', `Retirer ${w.title}`);
      const p = pinOfWit(d, w);
      return el('tr', '', el('td', '', el('div', 'base', el('div', 'nm', p && doiOf(w.title) ? p.meta.title : w.title), x)), ...cols.map((c) => {
        const [st, auto] = state(w, c), b = btn('mark m-' + (st || 'vide'), MARK[st][0], () => { setMine('marks', { ...marks, [w.id]: { ...marks[w.id], [c.e.id]: NEXT[st] } }); const again = document.getElementById(b.id); if (again) again.focus(); });
        b.id = `m-${w.id}-${c.e.id}`; b.title = MARK[st][1] + (auto ? ', d’après vos textes épinglés' : ''); b.setAttribute('aria-label', `${w.title}, ${c.b.name} : ${b.title}`);
        return el('td', '', b);
      }));
    });
    const foot = el('tr', 'foot', el('td', '', 'Trouvés parmi ceux vérifiés'), ...cols.map((c) => el('td', '', score(c))));
    box.append(el('p', '', el('b', '', `${num(found)} sur ${num(wit.length)}`), ` ${plural(wit.length, 'article témoin retrouvé', 'articles témoins retrouvés')} par au moins une base.`),
      el('div', 'scroll', el('table', 'wit', el('thead', '', el('tr', '', el('th', '', 'Article'), ...cols.map((c) => el('th', '', c.b.name, el('span', 'tag', c.b.fin.length ? '★ finale' : 'dernière'))))), el('tbody', '', ...rows, foot))),
      el('p', 'key', ...Object.entries(MARK).map(([k, [c, t]]) => el('span', '', el('span', 'mark m-' + (k || 'vide'), c), ' ' + t))),
      el('p', 'muted', 'Cliquez sur une case pour changer son état. Pour vérifier, relancez l’équation dans la base en y ajoutant le titre de l’article, avec Helike en pause pour ne pas consigner cet essai.'));
  } else if (wit.length) box.append(el('ul', 'plain', ...wit.map((w) => el('li', '', w.title))), el('p', 'muted', 'La grille apparaîtra après votre première recherche.'));
  const inp = Object.assign(el('input'), { type: 'text', id: 'witInput', placeholder: 'Titre ou DOI d’un article clé…', maxLength: 400 }); inp.setAttribute('aria-label', 'Titre ou DOI d’un article témoin'); inp.setAttribute('list', 'witList');
  const dl = el('datalist', '', ...d.ps.map((p) => Object.assign(el('option'), { value: p.meta.title }))); dl.id = 'witList';
  const f = el('form', 'addb half', inp, el('button', '', 'Ajouter'), dl);
  f.addEventListener('submit', (ev) => { ev.preventDefault(); const v = inp.value.trim(); if (!v || wit.some((w) => flat(w.title) === flat(v))) return; setMine('wit', [...wit, { id: 'w' + Date.now().toString(36), title: v }]); $('witInput').focus(); });
  box.append(f); return box;
}

// Les 16 éléments de PRISMA-S (Rethlefsen et al., 2021), formulés dans nos mots.
const PS = [
  [1, 'Nom des bases', 'Chaque base et la plateforme utilisée.'], [2, 'Bases interrogées ensemble', 'Si une plateforme a cherché dans plusieurs bases à la fois, les nommer toutes.'],
  [3, 'Registres d’études', 'Les registres consultés, comme ClinicalTrials.gov.'], [4, 'Ressources en ligne et dépouillement', 'Sites, sommaires de revues ou actes parcourus, et comment.'],
  [5, 'Recherche par citations', 'Références citées ou citantes examinées, et avec quel outil.'], [6, 'Contacts', 'Auteurs ou experts sollicités pour trouver d’autres études.'],
  [7, 'Autres méthodes', 'Toute autre source ou façon de chercher.'], [8, 'Équations complètes', 'Chaque équation telle qu’elle a été lancée.'],
  [9, 'Limites et restrictions', 'Les limites appliquées et leur justification, ou l’absence de limites.'], [10, 'Filtres de recherche publiés', 'Les filtres méthodologiques repris d’une publication, avec leur référence.'],
  [11, 'Travaux antérieurs', 'Les équations reprises ou adaptées d’une autre revue.'], [12, 'Mises à jour', 'Comment la recherche a été actualisée : relances, alertes.'],
  [13, 'Dates des recherches', 'La date de la dernière recherche dans chaque base.'], [14, 'Révision par les pairs', 'Si quelqu’un, comme un bibliothécaire, a révisé les équations.'],
  [15, 'Nombre de notices', 'Le nombre de notices de chaque base et de chaque autre source.'], [16, 'Dédoublonnage', 'La méthode et le logiciel utilisés pour retirer les doublons.'],
];
function psState(d) {
  const mineP = mine('ps', {}), fins = d.es.filter((e) => e.final && !e.ai), lim = fins.some((e) => e.filters.length);
  const ai = d.bases.filter((b) => b.state === 'ai').map((b) => b.name), reg = d.bases.some((b) => b.name === 'ClinicalTrials.gov');
  // une recherche finale lancée plus d'une fois
  const times = new Map(); if (fins.length) d.es.forEach((e) => { const k = sig(e); times.set(k, (times.get(k) || 0) + 1); });
  const rerun = fins.some((e) => times.get(sig(e)) > 1);
  return PS.map(([n, name, what]) => {
    const v = mineP[n] || {}; let auto = null, hint = '';
    if ([1, 8, 13, 15].includes(n)) {
      const lack = n === 15 && fins.some((e) => e.count == null);
      auto = fins.length > 0 && !lack;
      hint = !fins.length ? 'Choisissez d’abord vos recherches finales dans Helike.' : lack ? 'Une recherche finale n’a pas de nombre de résultats.' : 'Déjà dans l’annexe Helike.';
    }
    if (n === 9 && fins.length) hint = lim ? 'Les filtres sont dans l’annexe Helike. Il reste à les justifier.' : 'Aucun filtre dans vos recherches finales : dites-le.';
    if (n === 7 && ai.length) hint = `Vous avez utilisé ${ai.join(', ')} : à mentionner ici.`;
    if (n === 3 && reg) hint = 'Vous avez consulté ClinicalTrials.gov : à mentionner ici.';
    if (n === 12 && rerun) hint = 'Vous avez relancé des recherches finales : les dates sont dans le journal.';
    return { n, name, what, hint, auto, st: auto !== null ? (auto ? 'fait' : '') : v.st || '', txt: v.txt || '' };
  });
}
function prismas(d) {
  const list = psState(d), done = list.filter((x) => x.st).length;
  const setP = (n, patch, draw) => { const all = { ...mine('ps', {}) }; all[n] = { ...all[n], ...patch }; setMine('ps', all, draw); };
  const bar = el('div', 'meter', el('i')); bar.firstChild.style.width = done / 16 * 100 + '%';
  const copy = btn('act', 'Copier mes textes', async () => {
    const L = psState(d).filter((x) => x.txt.trim()).map((x) => `${x.name} : ${x.txt.trim()}`);
    try { await navigator.clipboard.writeText(L.join('\n')); copy.textContent = L.length ? 'Copié' : 'Rien à copier'; } catch (_) { copy.textContent = 'Copie refusée'; }
    setTimeout(() => { copy.textContent = 'Copier mes textes'; }, 1800);
  });
  const rows = list.map((x) => {
    const right = el('div', 'psr');
    if (x.auto !== null) right.append(el('span', x.auto ? 'tag ok' : 'tag warn', x.auto ? '✓ Fait par Helike' : 'À compléter'));
    else {
      const sel = el('select', '', ...[['', 'À faire'], ['fait', 'Fait'], ['so', 'Sans objet']].map(([v, t]) => Object.assign(el('option', '', t), { value: v })));
      sel.value = x.st; sel.id = 'ps-' + x.n; sel.setAttribute('aria-label', `${x.name} : état`);
      sel.addEventListener('change', () => { setP(x.n, { st: sel.value }); const again = $('ps-' + x.n); if (again) again.focus(); });
      right.append(sel);
    }
    const mid = el('div', '', el('b', '', x.name), el('span', '', x.what), x.hint && x.auto === null ? el('span', 'warm', x.hint) : x.auto === false ? el('span', 'warm', x.hint) : null);
    if (x.auto === null && x.st !== 'so') {
      const ta = Object.assign(el('textarea'), { id: 'pst-' + x.n, rows: 1, value: x.txt, placeholder: 'Ce que vous écrirez dans votre méthode…', maxLength: 3000 }); ta.setAttribute('aria-label', `${x.name} : votre texte`);
      ta.addEventListener('input', () => setP(x.n, { txt: ta.value }, false)); mid.append(ta);
    }
    return el('li', x.st ? 'done' : '', el('span', 'n', String(x.n)), mid, right);
  });
  const src = Object.assign(el('a', '', 'Rethlefsen et al., 2021'), { href: 'https://doi.org/10.1186/s13643-020-01542-z', target: '_blank', rel: 'noopener' });
  return el('section', 'st', el('div', 'sth', el('h2', '', 'Prêt pour PRISMA-S'), copy), el('p', 'lead', `${done} éléments sur 16 réglés.`), bar, el('ol', 'ps', ...rows),
    el('p', 'muted', 'D’après PRISMA-S (', src, '). Les descriptions sont résumées : consultez la source avant de remettre votre revue.'));
}
const verif = (d) => [temoins(d), prismas(d)];

/* ---------- Préparation : l'étape de départ d'une nouvelle recherche, figée une fois la recherche lancée (guide.go) ---------- */
const SY = HelikeSyntaxe, TH = { mesh: ['MeSH', 'https://www.ncbi.nlm.nih.gov/mesh/'], eric: ['ERIC', 'https://eric.ed.gov/?ti=all'], apa: ['APA', null] };
// Équations proposées pour la liste : une par base. ERIC et APA PsycInfo ont deux syntaxes au choix, gardées dans guide.bases.
const EQ = [['pubmed'], ['eric', 'eric-pq'], ['psy', 'psy-pq'], ['scopus'], ['wos']].map((ids) => ids.map((id) => SY.BASES.find((b) => b.id === id)));
const eqFor = (name) => EQ.find((v) => v.some((b) => b.name === name || (b.base === name && b.base !== 'ProQuest' && b.base !== 'Ovid')) || (name === 'MEDLINE' && v[0].id === 'pubmed'));
let thOpen = new Set(); // concepts dont les descripteurs sont dépliés
const newGuide = () => ({ q: '', bases: ['pubmed', 'eric', 'psy', 'scopus', 'wos'], own: {}, concepts: [{}, {}] });
const guideOf = () => prefs.guide[project] || (isDemo() ? demo.guide : null);
const preparing = (d) => creating || (project in prefs.guide && !prefs.guide[project].go && !d.es.length && !d.ps.length);
const pickOf = (g, names) => EQ.filter((v) => names.some((n) => eqFor(n) === v)).map((v) => v.find((b) => g.bases.includes(b.id)) || v[0]);
const eqText = (g, b) => (typeof g.own[b.id] === 'string' ? g.own[b.id] : SY.build(b.id, g.concepts).text);
function copyBtn(cls, label, text, name) {
  const c = btn(cls, label, async () => {
    try { await navigator.clipboard.writeText(text); c.textContent = 'Copié'; } catch (_) { c.textContent = 'Copie refusée'; }
    setTimeout(() => { c.textContent = label; }, 1800);
  });
  c.setAttribute('aria-label', `Copier l’équation pour ${name}`); return c;
}
// Suppression d'un projet qui n'existe qu'ici, sans recherche consignée
const dropBtn = () => btn('link', 'Supprimer cette recherche…', function () {
  const yes = btn('act danger', 'Supprimer', () => { KEYS.forEach((k) => delete prefs[k][project]); prefs.project = project = ''; savePrefs(); if (source.kind === 'demo') useDemo(); else { project = projects()[0] || ''; render(); } });
  this.replaceWith(el('p', '', `Supprimer « ${project} » et tout ce que vous y avez écrit ? `, yes, ' ', btn('act', 'Annuler', render))); yes.focus();
});
// Rappel de la préparation dans la vue d'ensemble, en lecture seule
function depart(d) {
  const g = guideOf(); if (!g) return null;
  const cs = g.concepts.filter((c) => (c.name || c.terms || '').trim()), eqs = pickOf(g, d.listed.map((b) => b.name)).filter((b) => eqText(g, b));
  if (!g.q.trim() && !cs.length && !eqs.length && d.es.length) return null;
  return el('details', 'start', el('summary', '', 'Point de départ'),
    el('p', 'muted', 'Votre préparation, telle qu’au lancement. Pour ajuster une équation, modifiez-la dans la base : Helike garde chaque version.'),
    g.q.trim() ? el('p', 'q', g.q) : null,
    cs.length ? el('dl', '', ...cs.flatMap((c, i) => [el('dt', '', (c.name || '').trim() || `Concept ${i + 1}`), el('dd', '', c.terms || '–', ...Object.entries(TH).filter(([k]) => (c[k] || '').trim()).map(([k, [n]]) => el('span', 'muted', `${n} : ${c[k]}`)))])) : null,
    ...eqs.map((b) => el('div', 'eqc', el('div', 'eqh', logo(b.base), el('strong', '', b.name), b.sur ? el('span', 'muted', 'sur ' + b.sur) : null, el('div', 'eqa', copyBtn('act', 'Copier', eqText(g, b), b.name))), el('div', 'eqt', eqEl(eqText(g, b))), el('p', 'muted', b.where))),
    !d.es.length && !d.ps.length ? dropBtn() : null);
}
function prepa(d) {
  if (creating) {
    const inp = Object.assign(el('input'), { type: 'text', id: 'newName', maxLength: 200, placeholder: 'Nom du projet' }); inp.setAttribute('aria-label', 'Nom du projet');
    const f = el('form', 'addb half', inp, el('button', '', 'Commencer'));
    f.addEventListener('submit', (ev) => {
      ev.preventDefault(); const v = inp.value.replace(/\s+/g, ' ').trim(); if (!v || v === '__proto__') return;
      if (!projects().includes(v)) prefs.guide[v] = newGuide();
      project = prefs.project = v; prefs.view = 'vue'; creating = false; eqBase = ''; thOpen = new Set(); savePrefs(); render(); const q = $('gQ'); if (q) q.focus();
    });
    return [el('p', 'lead', 'Donnez-lui le même nom que votre projet dans Helike : vos recherches viendront s’y ranger quand vous ouvrirez votre sauvegarde.'), f, btn('link', 'Annuler', () => { creating = false; render(); })];
  }
  const g = mine('guide', newGuide()), keep = (draw = false) => setMine('guide', g, draw);
  const step = (n, title, ...kids) => el('section', 'st step', el('h2', '', el('span', 'n', String(n)), title), ...kids);
  const field = (label, node, cls) => { const l = el('label', cls || '', el('span', '', label), node); return l; };

  const q = Object.assign(el('textarea'), { id: 'gQ', rows: 2, value: g.q, maxLength: 1000, placeholder: 'ex. Quel est l’effet de… sur… chez… ?' }); q.setAttribute('aria-label', 'Question de recherche');
  q.addEventListener('input', () => { g.q = q.value; keep(); });

  const eqs = el('div', 'eqs');
  const names = d.listed.map((b) => b.name), picked = pickOf(g, names);
  // une équation écrite à la main reste visible même si sa base a quitté la liste
  const shown = () => SY.BASES.filter((b) => picked.includes(b) || typeof g.own[b.id] === 'string');
  const none = names.filter((n) => !eqFor(n));
  const drawEqs = () => eqs.replaceChildren(...(shown().length ? shown().map(card) : [el('p', 'empty', names.length ? 'Aucune base de votre liste n’a d’équation proposée.' : 'Ajoutez vos bases à l’étape 3 : leurs équations s’écriront ici.')]),
    ...(none.length || !names.length ? [el('p', 'muted', none.length ? `À écrire vous-même : ${none.join(', ')}. ` : '', 'Helike propose des équations pour PubMed, ERIC, APA PsycInfo, Scopus et Web of Science.')] : []));
  const lang = el('p', 'muted', 'Les équations proposées visent des bases surtout en anglais : écrivez vos termes en anglais.');
  const thBox = (i, n, rows) => {
    const x = el('details', 'thd', el('summary', '', n ? `Descripteurs (${n})` : 'Ajouter des descripteurs'), el('p', 'muted', 'Facultatif : le mot officiel de chaque base pour ce concept, à vérifier dans son thésaurus.'), ...rows);
    x.open = thOpen.has(i); x.addEventListener('toggle', () => { if (x.open) thOpen.add(i); else thOpen.delete(i); }); return x;
  };
  const cards = g.concepts.map((c, i) => {
    const inp = (k, tag, ph, label) => {
      const n = Object.assign(el(tag), { value: c[k] || '', placeholder: ph, maxLength: 3000, id: `c${i}-${k}` });
      if (tag === 'textarea') n.rows = 3; else n.type = 'text'; n.setAttribute('aria-label', `Concept ${i + 1}, ${label}`);
      n.addEventListener('input', () => { c[k] = n.value; keep(); drawEqs(); }); return n;
    };
    const th = Object.entries(TH).filter(([k]) => picked.some((b) => b.th === k)), filled = th.filter(([k]) => (c[k] || '').trim()).length;
    const head = el('div', 'ch', inp('name', 'input', `Concept ${i + 1}`, 'nom'));
    if (g.concepts.length > 1) { const x = btn('x skip', 'Retirer', () => { g.concepts.splice(i, 1); thOpen = new Set(); keep(true); }); x.setAttribute('aria-label', `Retirer le concept ${i + 1}`); head.append(x); }
    return el('div', 'concept', head, field('Termes et synonymes, séparés par des virgules', inp('terms', 'textarea', 'sleep quality, insomnia, sleep depriv*', 'termes')),
      th.length ? thBox(i, filled, th.map(([k, [name, url]]) => el('div', 'th', field(name, inp(k, 'input', 'facultatif ; séparés par ;', 'descripteurs ' + name)), url ? Object.assign(el('a', '', 'Chercher'), { href: url, target: '_blank', rel: 'noopener', ariaLabel: `Chercher dans le thésaurus ${name}` }) : null))) : null);
  });
  const add = btn('act', 'Ajouter un concept', () => { g.concepts.push({}); keep(true); const n = $(`c${g.concepts.length - 1}-name`); if (n) n.focus(); });

  const list = names.length ? el('ul', 'mine', ...d.listed.map((b) => {
    const x = btn('x', '✕', () => setPlan(planOf().filter((k) => k !== b.name))); x.title = 'Retirer de la liste'; x.setAttribute('aria-label', `Retirer ${b.name} de la liste`);
    return el('li', '', badge(b), el('span', '', b.name), x);
  })) : el('p', 'empty', 'Votre liste est vide. Partez d’une discipline ou ajoutez une base par son nom.');

  function card(b) {
    const r = SY.build(b.id, g.concepts), own = typeof g.own[b.id] === 'string', now = () => eqText(g, b);
    const box = el('div', 'eqt', now() ? eqEl(now()) : el('span', 'empty', 'Écrivez d’abord vos termes.'));
    const edit = btn('act', 'Modifier', () => {
      const ta = Object.assign(el('textarea'), { value: now(), maxLength: 20000, rows: 4 }); ta.setAttribute('aria-label', `Équation pour ${b.name}`);
      ta.addEventListener('input', () => { g.own[b.id] = ta.value; keep(); });
      box.replaceChildren(ta); ta.focus(); edit.replaceWith(btn('act', 'Terminé', drawEqs));
    });
    const v = EQ.find((x) => x.includes(b)); let sur = null;
    if (v.length > 1 && picked.includes(b)) {
      sur = el('select', 'sur', ...v.map((x) => Object.assign(el('option', '', 'sur ' + x.sur), { value: x.id }))); sur.value = b.id; sur.id = 'sur-' + v[0].id; sur.setAttribute('aria-label', `Plateforme pour ${b.name}`);
      sur.addEventListener('change', () => { const id = sur.value; g.bases = [...g.bases.filter((y) => !v.some((z) => z.id === y)), id]; keep(true); $('sur-' + v[0].id).focus(); });
    } else if (b.sur) sur = el('span', 'muted', 'sur ' + b.sur);
    return el('article', 'eqc', el('div', 'eqh', logo(b.base), el('strong', '', b.name), sur, el('div', 'eqa', edit)), box,
      own ? el('p', 'warm', 'Modifiée à la main : elle ne suit plus vos concepts. ', btn('link', picked.includes(b) ? 'Reprendre l’équation proposée' : 'Supprimer cette équation', () => { delete g.own[b.id]; keep(); drawEqs(); })) : null,
      ...(own ? [] : r.warn.map((w) => el('p', 'warm', w))), el('p', 'muted', b.where));
  }
  drawEqs();
  const goal = Object.assign(el('input'), { type: 'number', min: 0, max: 100000, value: goalOf() || '', placeholder: 'ex. 40', id: 'gGoal' });
  goal.addEventListener('input', () => { prefs.goal[project] = Math.max(0, Math.min(100000, Math.round(Number(goal.value) || 0))); savePrefs(); });
  return [
    step(1, 'Votre question', q),
    step(2, 'Vos concepts', el('p', 'lead', 'Un concept par idée de la question. Dans un concept, les termes sont reliés par OR ; les concepts sont reliés par AND.'), lang, el('div', 'concepts', ...cards), add),
    step(3, 'Vos bases', el('p', 'lead', 'Les bases que vous comptez consulter. Vous pourrez encore en ajouter ou en retirer après le lancement.'), list, el('div', 'half', addForm(d)), discBox(d)),
    step(4, 'Vos équations', el('p', 'lead', 'Relisez-les et corrigez-les au besoin. Après le lancement, vous les copierez depuis la vue d’ensemble pour les coller dans chaque base.'), eqs),
    step(5, 'Votre objectif', field('Nombre de textes visé (facultatif)', goal)),
    el('section', 'st launch', el('p', 'lead', 'Une fois la recherche lancée, les concepts et les équations de départ ne se modifient plus. Vous pourrez encore affiner la question et changer la liste des bases. D’ici là, tout s’enregistre au fur et à mesure : vous pouvez fermer la page et revenir.'),
      btn('act main-act', 'Lancer la recherche', () => { g.go = new Date().toISOString(); keep(); show('vue'); }), dropBtn()),
  ];
}

const VIEWS = { vue, equations: historique, stats }; // verif est masquée
function show(v) { creating = asking = false; disc = -1; prefs.view = v; savePrefs(); render(); scrollTo(0, 0); }
function render() {
  if (prefs.view === 'seances') prefs.view = 'equations'; // ancien onglet Séances, réuni avec Historique
  const d = read(), v = VIEWS[prefs.view] ? prefs.view : 'vue';
  // des recherches consignées : la préparation est terminée, même sans le bouton
  const g = prefs.guide[project]; if (g && !g.go && (d.es.length || d.ps.length)) { g.go = (d.es[0] || d.ps[0]).createdAt; savePrefs(); }
  const prep = preparing(d); document.querySelector('.tabs').hidden = prep;
  document.querySelectorAll('.tabs button').forEach((b) => { b.classList.toggle('on', b.dataset.view === v); b.setAttribute('aria-selected', String(b.dataset.view === v)); });
  $('title').textContent = creating ? 'Nouvelle recherche' : project || 'Aucun projet';
  $('sub').textContent = d.days.length ? `Recherche commencée le ${long(dayDate(d.days[0]))}, ${s(d.days.length, 'séance')}, dernière ${ago(dayDate(d.days.at(-1)).toISOString())}` : prep ? 'Préparation de la recherche' : (g && g.go ? `Recherche lancée le ${long(new Date(g.go))}. ` : '') + 'Aucune recherche consignée pour l’instant';
  if (creating) $('sub').textContent = '';
  $('sub').hidden = !$('sub').textContent || (!prep && v !== 'vue'); // utile une fois, pas dans chaque onglet
  $('newBtn').hidden = creating;
  const ns = projects(), sel = $('project');
  sel.hidden = ns.length < 2; sel.replaceChildren(...ns.map((n) => Object.assign(el('option', '', n), { value: n }))); sel.value = project;
  const st = $('srcText'), b = (t) => el('b', '', t);
  if (source.kind === 'demo' && !isDemo()) st.replaceChildren(b(prep ? 'Recherche en préparation' : 'Recherche lancée'), 'Après vos premières recherches, cliquez sur Sauvegarde dans le journal Helike et ouvrez ici le fichier obtenu.');
  else if (source.kind === 'demo') st.replaceChildren(b('Projet d’exemple'), 'Nombres de résultats inventés. Pour voir vos recherches : dans le journal Helike, cliquez sur Sauvegarde, puis ouvrez ici le fichier obtenu.');
  else if (source.kind === 'live') st.replaceChildren(el('b', '', el('span', 'live-dot'), 'Relié à Helike'), 'Mis à jour à chaque recherche.');
  else st.replaceChildren(b('Sauvegarde ouverte'), `${source.name}, ouverte le ${long(source.at)}. Rien ne quitte cet ordinateur.`);
  $('openBtn').hidden = source.kind === 'live'; $('resetBtn').hidden = source.kind !== 'file';
  $('view').replaceChildren(...(prep ? prepa(d) : VIEWS[v](d)));
}
const say = (t) => { $('msg').textContent = t; $('msg').hidden = !t; };

// Ajouts faits ici (notes, listes, témoins, PRISMA-S) : un fichier à part, car la sauvegarde Helike ne les contient pas
const text = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
const OK = {
  plan: (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string').map((x) => x.slice(0, 100)).slice(0, 300) : []),
  goal: (v) => Math.max(0, Math.min(100000, Math.round(Number(v) || 0))),
  notes: (v) => Object.fromEntries(Object.entries(obj(v)).map(([k, x]) => [k, text(x, 5000)])),
  wit: (v) => (Array.isArray(v) ? v.map(obj).filter((w) => typeof w.id === 'string' && text(w.title, 400)).map((w) => ({ id: w.id.slice(0, 40), title: text(w.title, 400) })).slice(0, 200) : []),
  marks: (v) => Object.fromEntries(Object.entries(obj(v)).map(([k, x]) => [k, Object.fromEntries(Object.entries(obj(x)).filter(([, m]) => typeof m === 'string' && Object.hasOwn(MARK, m)))])),
  ps: (v) => Object.fromEntries(PS.map(([n]) => [n, obj(obj(v)[n])]).map(([n, x]) => [n, { st: ['fait', 'so'].includes(x.st) ? x.st : '', txt: text(x.txt, 3000) }])),
};
OK.skip = OK.plan;
OK.guide = (v) => {
  const g = obj(v), ids = SY.BASES.map((b) => b.id), c = (Array.isArray(g.concepts) ? g.concepts : []).map(obj).slice(0, 30);
  return { q: text(g.q, 1000), bases: ids.filter((i) => Array.isArray(g.bases) && g.bases.includes(i)), ...(typeof g.go === 'string' && !Number.isNaN(Date.parse(g.go)) ? { go: g.go.slice(0, 40) } : {}),
    qs: (Array.isArray(g.qs) ? g.qs : []).map(obj).filter((x) => text(x.q, 1000).trim() && typeof x.at === 'string' && !Number.isNaN(Date.parse(x.at))).slice(-200).map((x) => ({ q: text(x.q, 1000), at: x.at.slice(0, 40), why: text(x.why, 300) })), own: Object.fromEntries(ids.filter((i) => typeof obj(g.own)[i] === 'string').map((i) => [i, text(g.own[i], 20000)])),
    concepts: (c.length ? c : [{}, {}]).map((x) => Object.fromEntries(['name', 'terms', 'mesh', 'eric', 'apa'].map((k) => [k, text(x[k], 3000)]))) };
};
function restore(data) {
  for (const k of KEYS) for (const [name, v] of Object.entries(obj(obj(data.prefs)[k]))) if (name !== '__proto__') prefs[k][name] = OK[k](v);
  const kept = savePrefs(); render(); if (kept) say('Vos ajouts ont été repris.');
}
$('keepBtn').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify({ format: 'helike-tableau', version: 1, prefs: Object.fromEntries(KEYS.map((k) => [k, prefs[k]])) }, null, 2)], { type: 'application/json' }));
  const a = Object.assign(el('a'), { href: url, download: `helike-tableau-${dayKey(new Date())}.json` }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
});

async function openFile(f) {
  if (!f) return;
  say('');
  try {
    const data = JSON.parse(await f.text());
    if (data && data.format === 'helike-tableau') { restore(data); return; }
    use(data, { kind: 'file', name: f.name, at: new Date().toISOString() });
    if (await store('readwrite', (o) => o.put({ data: { entries, pins }, source }, 'sauvegarde')) === null) say('Sauvegarde affichée, mais ce navigateur n’a pas pu la garder : il faudra la rouvrir à la prochaine visite.');
  } catch (_) { say('Ce fichier n’est pas une sauvegarde Helike lisible. Dans le journal Helike, utilisez le bouton Sauvegarde, puis ouvrez ici le fichier .json obtenu.'); }
}
$('openBtn').addEventListener('click', () => $('file').click());
$('file').addEventListener('change', (ev) => { openFile(ev.target.files[0]); ev.target.value = ''; });
$('resetBtn').addEventListener('click', async () => { await store('readwrite', (o) => o.delete('sauvegarde')); project = ''; useDemo(); say('Sauvegarde retirée. Ce que vous avez écrit ici reste dans ce navigateur ; sur un ordinateur partagé, cliquez sur « Tout effacer ».'); });
// Tout effacer : la sauvegarde ouverte et tout ce qui a été écrit ici. Le journal de l'extension n'est pas touché.
const askWipe = (on) => { $('wipeAsk').hidden = !on; $('wipeBtn').hidden = on; $(on ? 'wipeNo' : 'wipeBtn').focus(); };
$('wipeBtn').addEventListener('click', () => askWipe(true));
$('wipeNo').addEventListener('click', () => askWipe(false));
$('wipeYes').addEventListener('click', async () => {
  let done = await store('readwrite', (o) => o.clear()) !== null;
  try { localStorage.removeItem(PREF); } catch (_) { done = false; }
  prefs = freshPrefs(); unsaved = creating = asking = allTodo = asideOpen = false; eqBase = project = ''; askWipe(false);
  if (source.kind === 'live') render(); else useDemo();
  say(done ? 'Tout a été effacé de ce navigateur.' : 'Ce navigateur a refusé l’effacement. Supprimez les données du site helike.ca dans ses réglages.');
});
// effacé depuis un autre onglet : celui-ci ne doit pas réécrire l'ancien contenu
addEventListener('storage', (ev) => { if (ev.key === PREF && ev.newValue === null) location.reload(); });
$('newBtn').addEventListener('click', () => { creating = true; asking = false; render(); scrollTo(0, 0); $('newName').focus(); });
$('project').addEventListener('change', (ev) => { creating = asking = false; disc = -1; project = ev.target.value; prefs.project = project; eqBase = ''; allTodo = asideOpen = false; savePrefs(); render(); });
document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => { eqBase = ''; show(b.dataset.view); }));
let depth = 0;
const files = (ev) => ev.dataTransfer && [...ev.dataTransfer.types].includes('Files');
addEventListener('dragenter', (ev) => { if (files(ev)) { depth++; $('drop').hidden = false; } });
addEventListener('dragleave', (ev) => { if (files(ev) && --depth <= 0) { depth = 0; $('drop').hidden = true; } });
addEventListener('dragover', (ev) => { if (files(ev)) ev.preventDefault(); });
addEventListener('drop', (ev) => { if (!files(ev)) return; ev.preventDefault(); depth = 0; $('drop').hidden = true; openFile(ev.dataTransfer.files[0]); });

/* Lien en direct : un script de l'extension, présent seulement sur cette page, y dépose le journal.
   Tout se passe dans le navigateur ; la page n'a aucun moyen de modifier le journal. */
addEventListener('message', (ev) => {
  if (ev.source !== window || ev.origin !== location.origin || !ev.data || ev.data.type !== 'helike:journal') return;
  // ne pas redessiner sous les doigts de quelqu'un qui écrit une note
  const typing = document.activeElement && /^(TEXTAREA|INPUT|SELECT)$/.test(document.activeElement.tagName);
  const go = () => { try { use(ev.data, { kind: 'live' }, source.kind === 'live' ? project : ev.data.project); } catch (_) { /* message illisible */ } };
  if (typing) document.activeElement.addEventListener('blur', go, { once: true }); else go();
});

addEventListener('message', async (ev) => {
  if (ev.source !== window || ev.origin !== location.origin || !ev.data || ev.data.type !== 'helike:delie' || source.kind !== 'live') return;
  project = ''; useDemo();
});

useDemo();
const kept = await store('readonly', (o) => o.get('sauvegarde'));
if (kept && source.kind === 'demo') { try { project = ''; use(kept.data, kept.source); } catch (_) { /* copie illisible : exemple */ } }
window.postMessage({ type: 'helike:tableau-pret' }, location.origin === 'null' ? '*' : location.origin);
// installable et utilisable hors ligne (version en ligne seulement)
if (document.querySelector('link[rel=manifest]') && navigator.serviceWorker) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
