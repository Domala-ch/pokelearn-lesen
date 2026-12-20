// Text → mouth shapes. Not a full pronunciation dictionary: for each language the spelling rules that decide what the
// lips do (closed for p/b/m, teeth on lip for f/v, round for o/u, wide for e/i, open for a …). The timing comes from the sound.
// Shapes: PP FF TH DD KK CH SS nn RR aa E I O U (the 15 «Oculus» visemes of the avatar).
export const VOWELS = new Set(['aa', 'E', 'I', 'O', 'U']);
const D = { aa: 1, E: 0.9, I: 0.85, O: 1, U: 0.95, PP: 0.62, FF: 0.62, TH: 0.55, DD: 0.45, KK: 0.5, CH: 0.65, SS: 0.6, nn: 0.5, RR: 0.5 };
// rules: longest spelling first; '^' = start of word, '$' = end of word; value = shapes ('' = silent)
const BASE = { a: 'aa', e: 'E', i: 'I', o: 'O', u: 'U', y: 'I', p: 'PP', b: 'PP', m: 'PP', f: 'FF', v: 'FF', t: 'DD', d: 'DD', k: 'KK', g: 'KK', c: 'KK', q: 'KK', s: 'SS', z: 'SS', x: 'KK SS', n: 'nn', l: 'nn', r: 'RR', j: 'CH', h: '', w: 'U' };
const RULES = {
  de: { ...BASE, tsch: 'CH', sch: 'CH', chs: 'KK SS', ch: 'CH', ck: 'KK', '^sp': 'CH PP', '^st': 'CH DD', ei: 'aa I', ai: 'aa I', ey: 'aa I', ay: 'aa I', eu: 'O I', 'äu': 'O I', au: 'aa U', ie: 'I', ieh: 'I', ah: 'aa', eh: 'E', ih: 'I', oh: 'O', uh: 'U', 'äh': 'E', 'öh': 'O', 'üh': 'U', aa: 'aa', ee: 'E', oo: 'O',
    'ä': 'E', 'ö': 'O', 'ü': 'U', 'ß': 'SS', z: 'DD SS', tz: 'DD SS', pf: 'PP FF', ph: 'FF', qu: 'KK FF', v: 'FF', w: 'FF', j: 'I', ng: 'nn', nk: 'nn KK', dt: 'DD', th: 'DD', 'er$': 'aa', 'en$': 'nn', 'el$': 'nn', 'e$': 'E', 'ig$': 'I CH', 'tion': 'DD SS I O nn', y: 'U' },
  fr: { ...BASE, eaux: 'O', eau: 'O', aux: 'O', au: 'O', ou: 'U', 'où': 'U', 'oû': 'U', oi: 'U aa', 'oî': 'U aa', oin: 'U E', ai: 'E', 'aî': 'E', ei: 'E', 'é': 'E', 'è': 'E', 'ê': 'E', 'ë': 'E', eu: 'O', 'œu': 'O', 'œ': 'O', 'à': 'aa', 'â': 'aa', 'î': 'I', 'ï': 'I', 'ô': 'O', 'û': 'U', 'ù': 'U', 'ç': 'SS',
    ain: 'E', ein: 'E', aim: 'E', ien: 'I E', an: 'aa', am: 'aa', en: 'aa', em: 'aa', on: 'O', om: 'O', in: 'E', im: 'E', un: 'E', um: 'E', ann: 'aa nn', amm: 'aa PP', enn: 'E nn', emm: 'E PP', onn: 'O nn', omm: 'O PP', inn: 'I nn', imm: 'I PP', ane: 'aa nn', ame: 'aa PP', ene: 'E nn', one: 'O nn', ome: 'O PP', ine: 'I nn', ime: 'I PP', une: 'U nn', ana: 'aa nn aa', ani: 'aa nn I', ano: 'aa nn O', ami: 'aa PP I', ama: 'aa PP aa', eni: 'E nn I', ena: 'E nn aa', oni: 'O nn I', ona: 'O nn aa', ini: 'I nn I', ina: 'I nn aa', uni: 'U nn I', ima: 'I PP aa', omi: 'O PP I',
    ch: 'CH', gn: 'nn I', qu: 'KK', ph: 'FF', th: 'DD', ge: 'CH E', gi: 'CH I', ce: 'SS E', ci: 'SS I', ill: 'I', ail: 'aa I', eil: 'E I', ll: 'nn', ss: 'SS', tt: 'DD', nn: 'nn', mm: 'PP', rr: 'RR', pp: 'PP', ff: 'FF',
    'er$': 'E', 'ez$': 'E', 'et$': 'E', 'es$': '', 'e$': '', 'ent$': '', 's$': '', 't$': '', 'd$': '', 'x$': '', 'z$': '', 'p$': '', u: 'U', w: 'FF' },
  en: { ...BASE, tch: 'CH', th: 'TH', sh: 'CH', ch: 'CH', ph: 'FF', '^wh': 'U', '^wr': 'RR', '^kn': 'nn', ck: 'KK', ng: 'nn', qu: 'KK U', ee: 'I', ea: 'I', ie: 'I', oo: 'U', ou: 'aa U', ow: 'aa U', oi: 'O I', oy: 'O I', ai: 'E I', ay: 'E I', igh: 'aa I', 'y$': 'I', ce: 'SS E', ci: 'SS I', cy: 'SS I', ge: 'CH E', tion: 'CH aa nn', sion: 'CH aa nn', 'ed$': 'DD', 'es$': 'SS', 'le$': 'nn', 'e$': '', oa: 'O U', au: 'O', aw: 'O', ew: 'U', ue: 'U', 'er$': 'RR', 'or$': 'O RR', ar: 'aa RR', ll: 'nn', ss: 'SS', tt: 'DD', pp: 'PP', mm: 'PP', nn: 'nn', ff: 'FF', bb: 'PP', dd: 'DD', gg: 'KK', rr: 'RR', u: 'aa', j: 'CH', x: 'KK SS' },
  pt: { ...BASE, nh: 'nn I', lh: 'nn I', ch: 'CH', x: 'CH', que: 'KK E', qui: 'KK I', gue: 'KK E', gui: 'KK I', qu: 'KK U', 'ç': 'SS', ss: 'SS', rr: 'RR', 'ão': 'aa U', 'ões': 'O I SS', 'õe': 'O I', 'ãe': 'aa I', 'ã': 'aa', 'â': 'aa', 'á': 'aa', 'à': 'aa', 'é': 'E', 'ê': 'E', 'í': 'I', 'ó': 'O', 'ô': 'O', 'õ': 'O', 'ú': 'U', ou: 'O', ei: 'E I', ai: 'aa I', au: 'aa U', oi: 'O I', eu: 'E U', ui: 'U I',
    ge: 'CH E', gi: 'CH I', ce: 'SS E', ci: 'SS I', j: 'CH', 'o$': 'U', 'os$': 'U SS', 'e$': 'I', 'es$': 'I SS', 'm$': '', 'am$': 'aa U', 'em$': 'E I', 'ns$': 'SS', h: '', w: 'U', y: 'I' }
};
const MAXLEN = 4, compiled = {};
function rulesFor(lang) { if (compiled[lang]) return compiled[lang]; const R = RULES[lang] || RULES.de; const o = { mid: {}, start: {}, end: {} };
  for (const k in R) { if (k[0] === '^') o.start[k.slice(1)] = R[k]; else if (k.endsWith('$')) o.end[k.slice(0, -1)] = R[k]; else o.mid[k] = R[k] } return compiled[lang] = o }
const NUM = { de: ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'], fr: ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'], en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'], pt: ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'] };
function word(wd, R, out) {
  let i = 0; const n = wd.length;
  while (i < n) {
    let hit = null, len = 0;
    for (let L = Math.min(MAXLEN, n - i); L >= 1 && hit === null; L--) { const s = wd.substr(i, L);
      if (i + L === n && s in R.end && !(L === n && n <= 3 && R.end[s] === '')) { hit = R.end[s]; len = L }   // short words keep their vowel (le, de, je)
      else if (i === 0 && s in R.start) { hit = R.start[s]; len = L } else if (s in R.mid) { hit = R.mid[s]; len = L } }
    if (hit === null) { i++; continue }
    if (hit) for (const v of hit.split(' ')) { const last = out[out.length - 1]; if (last && last.v === v && !VOWELS.has(v)) last.d += D[v] * 0.4; else out.push({ v, d: D[v] }) }
    i += len;
  }
}
// → array of phrases (split at punctuation), each an array of { v: shape, d: relative length }
export function visemesOf(text, lang) {
  const L = (lang || 'de').slice(0, 2), R = rulesFor(L), groups = []; let cur = [];
  const t = String(text || '').toLowerCase().replace(/\d/g, d => ' ' + (NUM[L] || NUM.de)[+d] + ' ').replace(/[’`´]/g, "'");
  for (const part of t.split(/([.!?;:,…–—()«»"]+)/)) {
    if (!part) continue;
    if (/^[.!?;:,…–—()«»"]+$/.test(part)) { if (cur.length) { groups.push(cur); cur = [] } continue }
    for (const wd of part.split(/[^a-zà-öø-ÿœ]+/i)) { if (!wd) continue; const before = cur.length; word(wd, R, cur); if (cur.length === before && /[aeiouy]/.test(wd)) cur.push({ v: 'E', d: 0.6 }) }
  }
  if (cur.length) groups.push(cur);
  return groups;
}
