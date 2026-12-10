/* NSPanel Easy Editor – Home Assistant sidebar panel.
 * Graphical editor for automations based on the NSPanel Easy blueprint
 * (https://github.com/edwardtfn/NSPanel-Easy). Layout positions of the
 * display pages were taken from NSPanel Easy's HMI sources (MIT).
 * Needs: ASSETS, SUN, LAYOUTS, I18N and YAML defined before this part (see scripts/build.mjs). */

const EDITOR_VERSION = '0.1.0';
const BP_SUFFIX = 'nspanel_easy_blueprint.yaml';
const BP_IMPORT = 'https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fedwardtfn%2FNSPanel-Easy%2Frefs%2Ftags%2Flatest%2Fnspanel_easy_blueprint.yaml';

const CSS = `
:host{display:block;min-height:100vh;background:var(--primary-background-color);color:var(--primary-text-color);font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif);--acc:#ff4f00;--line:var(--divider-color,#3334);--card:var(--card-background-color,#fff);--mute:var(--secondary-text-color,#666)}
*{box-sizing:border-box;min-width:0}
[hidden]{display:none!important}
button,input,select,textarea{font:inherit;color:inherit}
:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
.bar{position:sticky;top:0;z-index:4;display:flex;align-items:center;gap:8px;min-height:56px;padding:4px 12px 4px 4px;background:var(--app-header-background-color,var(--primary-color));color:var(--app-header-text-color,#fff);flex-wrap:wrap}
.bar h1{font-size:20px;font-weight:400;margin:0 8px 0 0;white-space:nowrap}
.bar select{min-height:40px;max-width:min(320px,60vw);border-radius:8px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.12);padding:0 10px;color:inherit}
.bar select option{color:#000}
.bar select.lang{max-width:130px}
.bar .sp{flex:1}
.bar .st{font-size:13px;opacity:.9;padding:3px 10px;border-radius:999px;background:rgba(255,255,255,.18)}
.bar .st.dirty{background:#ff9800;color:#000}
.hb{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid rgba(255,255,255,.5);background:transparent;color:inherit;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.hb.pri{background:#fff;color:var(--primary-color);border-color:#fff;font-weight:500}
.hb:disabled{opacity:.45;cursor:default}
.wrap{max-width:1300px;margin:0 auto;padding:20px max(2vw,12px) 60px}
.main{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:28px;align-items:start}
@media(max-width:900px){.main{grid-template-columns:minmax(0,1fr)}}
.seg,.sub2{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;align-items:center}
.sub2{min-height:38px;font-size:14px;color:var(--mute);margin-bottom:14px}
.tab{min-height:38px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:transparent;cursor:pointer;font-size:14px}
.tab[aria-pressed=true]{background:var(--primary-color);color:var(--text-primary-color,#fff);border-color:var(--primary-color)}
.sub2 .tab{min-height:34px}
.sub2 .opts{display:inline-flex;align-items:center;gap:12px;margin-left:auto;flex-wrap:wrap}
.sub2 label{display:inline-flex;align-items:center;gap:6px;cursor:pointer}
.in.mini{min-height:34px;padding:4px 8px;font-size:13px;width:auto}
.panel.m-us{max-width:400px}
.m-usl .pbody,.m-usll .pbody{display:flex;gap:14px;align-items:stretch}
.m-usll .pbody{flex-direction:row-reverse}
.m-usl .glass,.m-usll .glass{flex:1}
.m-usl .hw,.m-usll .hw{grid-template-columns:1fr;grid-template-rows:1fr 1fr;margin-top:0;width:72px;gap:12px}
.m-usl .hw .key[data-el="hw:right"]{order:-1}
.m-usl .key,.m-usll .key{font-size:12px;padding:4px;word-break:break-word}
.m-usl .panel,.m-usll .panel{max-width:760px}
.panel.m-usl,.panel.m-usll{max-width:760px}
.panel{background:var(--card);border-radius:24px;padding:clamp(10px,2vw,24px);box-shadow:var(--ha-card-box-shadow,0 2px 8px rgba(0,0,0,.2));max-width:680px;margin:0 auto;border:1px solid var(--line)}
.glass{aspect-ratio:3/2;border-radius:6px;overflow:hidden;position:relative;background:#000}
.hw{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}
.key{min-height:56px;border-radius:10px;border:1px solid var(--line);background:var(--primary-background-color);cursor:pointer;font-size:14px;color:var(--mute)}
.key.sel{outline:2px solid var(--acc);outline-offset:2px}
.note{font-size:13px;color:var(--mute);margin:10px auto 0;max-width:680px}
.scr{position:absolute;left:0;top:0;width:480px;height:320px;transform-origin:0 0;background-size:cover;color:#fff;font-family:Roboto,'Noto Sans',sans-serif}
.c{position:absolute;display:flex;align-items:center;overflow:hidden;white-space:nowrap;line-height:1}
.h{cursor:pointer;border-radius:4px}
.h:hover{box-shadow:0 0 0 1px rgba(255,255,255,.35)}
.h.sel{box-shadow:0 0 0 2px var(--acc)!important}
.ph{color:rgba(255,255,255,.25)}
.dash{box-shadow:0 0 0 1px rgba(255,255,255,.14) inset}
ha-icon{display:inline-flex}
.bt{position:absolute;border-radius:14px;background:#444}
.bt.on{background:#fff}
.bt .i{position:absolute;display:grid;place-items:center}
.bt .v{position:absolute;font-size:17px;color:#fff;overflow:hidden;white-space:nowrap;display:flex;align-items:center;justify-content:flex-end;padding-right:4px}
.bt.on .v,.bt.on .t{color:#292d29}
.bt .t{position:absolute;font-size:15px;line-height:1.15;color:#fff;white-space:normal;overflow:hidden;display:flex;align-items:center}
.bt.free{background:transparent;box-shadow:0 0 0 1px rgba(255,255,255,.18) inset}
.idx{position:absolute;left:190px;top:300px;width:100px;text-align:center;font-size:14px;color:#848284}
.back{position:absolute;left:385px;top:0;width:95px;height:45px;display:grid;place-items:center;color:#848284}
.secs{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}
.secs button{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:46px;padding:8px 14px;border-radius:10px;border:1px solid var(--line);background:var(--card);cursor:pointer;text-align:left;font-size:15px}
.secs button[aria-pressed=true]{border-color:var(--primary-color);box-shadow:0 0 0 1px var(--primary-color) inset}
.secs b{font-weight:500;font-size:12px;min-width:24px;height:22px;padding:0 7px;border-radius:999px;background:var(--primary-color);color:var(--text-primary-color,#fff);display:inline-grid;place-items:center}
.secs b.z{background:transparent;color:var(--mute);border:1px solid var(--line)}
.insp{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px;position:sticky;top:72px;max-height:calc(100vh - 90px);overflow:auto}
@media(max-width:900px){.insp{position:static;max-height:none}}
.insp h2{font-size:20px;margin:0 0 4px;font-weight:500}
.insp .s{color:var(--mute);font-size:14px;margin:0 0 16px}
.fld{display:block;margin-bottom:14px}
.fld>span{display:block;font-size:14px;font-weight:500;margin-bottom:4px}
.fld small{display:block;color:var(--mute);font-size:13px;margin-top:3px}
.fld small.err{color:var(--error-color,#db4437)}
code{font:12px ui-monospace,Menlo,Consolas,monospace;color:var(--mute)}
.in{width:100%;min-height:42px;padding:8px 12px;border-radius:8px;border:1px solid var(--line);background:var(--primary-background-color);font-size:15px}
.in.bad{border-color:var(--error-color,#db4437)}
.mono{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px}
textarea.in{min-height:96px;resize:vertical;line-height:1.45}
.row{display:flex;gap:10px;align-items:center}
.row .in{flex:1}
.ico{flex:none;width:42px;height:42px;border-radius:8px;border:1px solid var(--line);display:grid;place-items:center;background:#000;color:#cecfce}
.col{flex:none;width:54px;height:42px;border-radius:8px;border:1px solid var(--line);padding:3px;background:var(--primary-background-color);cursor:pointer}
.chk{display:flex;gap:10px;align-items:center;min-height:40px;cursor:pointer;margin-bottom:8px}
.chk input{width:20px;height:20px;accent-color:var(--primary-color);flex:none}
.chk span{font-size:15px}
.clr{background:none;border:0;color:var(--mute);cursor:pointer;font-size:14px;text-decoration:underline;padding:6px 0}
.sw{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.sw button{width:28px;height:28px;border-radius:7px;border:1px solid var(--line);cursor:pointer}
.mlt{border:1px solid var(--line);border-radius:8px;padding:4px 12px;background:var(--primary-background-color)}
.mlt .chk{margin:0}
.ep{position:relative}
.el{position:absolute;left:0;right:0;top:100%;z-index:5;margin-top:4px;max-height:340px;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.25);padding:4px 0}
.eo{display:flex;gap:12px;align-items:center;padding:8px 12px;cursor:pointer;min-height:56px}
.eo:hover,.eo.act{background:rgba(127,127,127,.14)}
.eo.cur{cursor:default;padding:8px 10px;margin-top:6px;border:1px solid var(--line);border-radius:8px;min-height:0}
.eo.cur:hover{background:none}
.eo-i{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:rgba(127,127,127,.15);color:var(--state-icon-color,var(--mute))}
.eo-t{flex:1;display:flex;flex-direction:column;gap:1px;overflow:hidden}
.eo-t b{font-weight:500;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.eo-t small,.eo-t code{font-size:12px;color:var(--mute);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin:0}
.eo-v{flex:none;max-width:40%;font-size:14px;color:var(--mute);text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hs ha-selector{display:block}
.el .em{padding:10px 14px;font-size:13px;color:var(--mute)}
.dur{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.dur label{font-size:13px;color:var(--mute)}
.hint{font-size:14px;color:var(--mute);border-left:3px solid var(--line);padding-left:10px;margin:0 0 14px}
.btn{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid var(--line);background:var(--card);cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:14px}
.btn.pri{background:var(--primary-color);color:var(--text-primary-color,#fff);border-color:var(--primary-color)}
details.more{margin-top:28px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 18px}
details.more summary{cursor:pointer;font-weight:500;min-height:32px;display:flex;align-items:center}
pre.out{margin:12px 0 0;background:#0d0e10;color:#d8dbe0;border-radius:12px;padding:16px 18px;font:13px/1.55 ui-monospace,Menlo,Consolas,monospace;max-height:420px;overflow:auto}
.acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.bk{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line);font-size:14px}
.empty{max-width:560px;margin:60px auto;text-align:center;line-height:1.5}
.empty h2{font-weight:400}
dialog{border:1px solid var(--line);border-radius:16px;background:var(--card);color:var(--primary-text-color);width:min(680px,92vw);padding:20px}
dialog::backdrop{background:rgba(0,0,0,.5)}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#323232;color:#fff;padding:12px 18px;border-radius:8px;font-size:14px;opacity:0;pointer-events:none;transition:opacity .2s;z-index:9;max-width:90vw}
.toast.v{opacity:1}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
`;

const HTML = `
<div class="bar">
  <span id="menu"></span>
  <h1 data-i18n="app.title"></h1>
  <select id="auto" data-i18n-aria="bar.automation"></select>
  <span class="st" id="st">–</span>
  <span class="sp"></span>
  <select id="lang" class="lang" data-i18n-aria="bar.language"></select>
  <button class="hb" id="bDiscard" disabled><ha-icon icon="mdi:undo"></ha-icon><span data-i18n="bar.discard"></span></button>
  <button class="hb pri" id="bSave" disabled><ha-icon icon="mdi:content-save"></ha-icon><span data-i18n="bar.save"></span></button>
</div>
<div class="wrap" id="wrap">
  <div class="empty" id="msg"></div>
  <div id="app" hidden>
    <div class="main">
      <section>
        <div class="seg" id="seg"></div>
        <div class="sub2" id="sub2"></div>
        <div class="secs" id="secs" hidden></div>
        <div class="panel m-eu" id="pv">
          <div class="pbody">
            <div class="glass" id="glass"><div class="scr" id="scr"></div></div>
            <div class="hw">
              <button class="key" data-el="hw:left"></button>
              <button class="key" data-el="hw:right"></button>
            </div>
          </div>
        </div>
        <p class="note" id="note" data-i18n="note.preview"></p>
      </section>
      <aside class="insp" id="insp" aria-live="polite"></aside>
    </div>
    <details class="more" id="yamlBox">
      <summary data-i18n="yaml.summary"></summary>
      <pre class="out" id="out"></pre>
      <div class="acts">
        <button class="btn" id="bCopy"><ha-icon icon="mdi:content-copy"></ha-icon><span data-i18n="yaml.copy"></span></button>
        <button class="btn" id="bImport"><ha-icon icon="mdi:import"></ha-icon><span data-i18n="yaml.paste"></span></button>
      </div>
      <h3 style="font-size:15px;font-weight:500;margin:22px 0 4px" data-i18n="yaml.backups"></h3>
      <p style="font-size:13px;color:var(--mute);margin:0 0 8px" data-i18n="yaml.backups_hint"></p>
      <div id="bks"></div>
    </details>
  </div>
</div>
<dialog id="dlg">
  <h2 style="margin:0 0 6px;font-weight:500" data-i18n="dlg.title"></h2>
  <p style="color:var(--mute);font-size:14px;margin:0 0 12px" data-i18n="dlg.text"></p>
  <textarea id="dIn" class="in mono" style="min-height:260px" spellcheck="false"></textarea>
  <small id="dErr" style="color:var(--error-color,#db4437)"></small>
  <div class="acts" style="justify-content:flex-end">
    <button class="btn" id="dCancel" data-i18n="dlg.cancel"></button>
    <button class="btn pri" id="dOk" data-i18n="dlg.ok"></button>
  </div>
</dialog>
<div class="toast" id="toast"></div>
`;

/* ---------- static data ---------- */
const DOM = {light:'lightbulb',switch:'toggle-switch-variant',cover:'window-shutter',climate:'thermostat',scene:'palette',script:'script-text',fan:'fan',media_player:'speaker',binary_sensor:'checkbox-blank-circle-outline',sensor:'eye',lock:'lock',input_boolean:'toggle-switch-variant',automation:'robot',button:'gesture-tap-button',input_button:'gesture-tap-button',alarm_control_panel:'shield-home',vacuum:'robot-vacuum',calendar:'calendar',water_heater:'water-boiler',humidifier:'air-humidifier',lawn_mower:'robot-mower',timer:'timer-outline',select:'format-list-bulleted',input_select:'format-list-bulleted',remote:'remote',weather:'weather-partly-cloudy',group:'google-circles-communities',person:'account',zone:'map-marker-radius'};
const SW = [[0,128,248],[200,204,200],[255,255,255],[255,193,7],[255,152,0],[255,87,34],[248,0,0],[76,175,80],[0,188,212],[180,120,255]];
const FONT = {0:16,1:18,2:22,3:26,4:36,5:48,6:72,7:24,8:32,10:48,11:112,12:188};
const ON_STATES = ['on','open','opening','closing','playing','home','unlocked','active','cleaning','heat','cool','heat_cool','auto','dry','fan_only','armed_home','armed_away','armed_night'];
/* ---------- i18n ----------
 * Language packs live in frontend/src/i18n/<code>.json and are bundled into I18N.
 * English is the fallback for every missing key. */
let LANG = 'en';
const pack = () => I18N[LANG] || I18N.en;
const P = k => pack()[k] ?? I18N.en[k];
function t(key, ...a) {
  const v = pack()[key] ?? I18N.en[key] ?? key;
  return String(v).replace(/\{(\d)\}/g, (m, i) => a[i] ?? '');
}
function pickLang(hass) {
  let want = '';
  try { want = localStorage.getItem('nspee-lang') || ''; } catch (e) {}
  want = want || (hass && (hass.locale?.language || hass.language)) || navigator.language || 'en';
  if (I18N[want]) return want;
  const base = want.split(/[-_]/)[0];
  return I18N[base] ? base : 'en';
}
const RULES = () => (P('blueprint_rules') || []).map(([r, f, b]) => [new RegExp(r, f), b]);
const tr = s => { let out = String(s || '').replace(/\*\*|`|"/g, ''); for (const [r, b] of RULES()) out = out.replace(r, b); return out.trim(); };

/* ---------- helpers ---------- */
const pad = n => String(n).padStart(2,'0');
const N = pad;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o));
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const isRGB = v => Array.isArray(v) && v.length === 3 && v.every(x => typeof x === 'number');
const rgb = a => isRGB(a) ? `rgb(${a.join(',')})` : '';
const hex = a => isRGB(a) ? '#' + a.map(v => (+v).toString(16).padStart(2,'0')).join('') : '#c8ccc8';
const fromHex = h => [1,3,5].map(i => parseInt(h.slice(i,i+2),16));
const isEmpty = v => v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length) || (typeof v === 'object' && !Array.isArray(v) && v && !Object.keys(v).length);
function strf(f, d = new Date()) {
  return String(f || '').replace(/%(-?)([AaBbdmYyHIMp])/g, (m, nz, c) => {
    const z = v => nz ? String(v) : pad(v), h = d.getHours();
    switch (c) {
      case 'A': return P('days')[d.getDay()]; case 'a': return P('days_short')[d.getDay()];
      case 'B': return P('months')[d.getMonth()]; case 'b': return P('months_short')[d.getMonth()];
      case 'd': return z(d.getDate()); case 'm': return z(d.getMonth()+1);
      case 'Y': return d.getFullYear(); case 'y': return pad(d.getFullYear() % 100);
      case 'H': return z(h); case 'I': return z(h % 12 || 12); case 'M': return pad(d.getMinutes());
      case 'p': return h < 12 ? 'AM' : 'PM';
    }
  });
}

/* ---------- the panel element ---------- */
class NSPanelEasyEditor extends HTMLElement {
  constructor() { super(); this.attachShadow({mode:'open'}); }
  set hass(h) { this._hass = h; if (this._app) this._app.onHass(); else this._maybeBoot(); }
  get hass() { return this._hass; }
  set narrow(n) { this._narrow = n; if (this._menu) this._menu.narrow = n; }
  set panel(p) { this._panel = p; }
  set route(r) { this._route = r; }
  connectedCallback() { this._maybeBoot(); }
  _maybeBoot() {
    if (this._booted || !this._hass || !this.isConnected) return;
    this._booted = true;
    this.shadowRoot.innerHTML = `<style>${CSS}</style>${HTML}`;
    const m = document.createElement('ha-menu-button');
    m.hass = this._hass; m.narrow = this._narrow;
    this.shadowRoot.getElementById('menu').append(m);
    this._menu = m;
    LANG = pickLang(this._hass);
    this._app = createApp(this.shadowRoot, () => this._hass);
  }
}
if (!customElements.get('nspanel-easy-editor')) customElements.define('nspanel-easy-editor', NSPanelEasyEditor);

/* ---------- app ---------- */
function createApp(root, H) {
  const $ = id => root.getElementById(id);
  let SCH = [], KT = {}, KSEC = {}, DEF = {}, RANK = {}, BP_PATH = '', BP_NAME = '';
  let DEVICES = [], AUTOS = [], MD = null;
  let curId = null, orig = null, S = null, dirty = false, isNew = false;
  let HASEL = !!customElements.get('ha-selector');
  let cur = {view:'home', page:1, el:'clock:', sub:'cl', sec:'localization'}, live = true;

  /* ----- schema from the installed blueprint ----- */
  function buildSchema(md) {
    SCH = []; KT = {}; KSEC = {}; DEF = {}; RANK = {};
    let i = 0;
    const addKey = (sec, k, v) => {
      const sel = v.selector || {}, t = Object.keys(sel)[0] || 'text', o = sel[t] || {};
      const x = {t, l: tr(v.name) || k, d: tr(v.description || '').split('\n')[0].slice(0, 200), m: !!o.multiple, mn: o.min, mx: o.max, filter: o.filter, sel, o: null};
      if (t === 'select') x.o = (o.options || []).map(p => typeof p === 'string' ? [p,p] : [String(p.value), tr(p.label)]);
      KT[k] = x; KSEC[k] = sec.id; RANK[k] = i++;
      if (v.default !== undefined && v.default !== null && !(Array.isArray(v.default) && !v.default.length && t !== 'select') && v.default !== '') DEF[k] = v.default;
      sec.k.push([k, t, x.l]);
    };
    const SECN2 = P('sections') || {};
    const dev = {id:'device', n: SECN2.device || t('sec.device'), k:[]};
    SCH.push(dev);
    for (const [k, v] of Object.entries(md.input || {})) {
      if (v && v.input) {
        const sec = {id:k, n: SECN2[k] || tr(v.name) || k, k:[]};
        for (const [k2, v2] of Object.entries(v.input)) addKey(sec, k2, v2 || {});
        SCH.push(sec);
      } else addKey(dev, k, v || {});
    }
  }

  /* ----- loading ----- */
  async function loadAll(selectId) {
    const hass = H();
    try {
      const bps = await hass.callWS({type:'blueprint/list', domain:'automation'});
      BP_PATH = Object.keys(bps).find(p => p.endsWith(BP_SUFFIX)) || '';
      if (!BP_PATH || bps[BP_PATH].error) return showMsg(`<h2>${esc(t('msg.bp_missing_title'))}</h2><p>${esc(t('msg.bp_missing_text'))}</p><p><a href="${BP_IMPORT}" target="_blank" rel="noreferrer">${esc(t('msg.bp_import'))}</a> ${esc(t('msg.bp_reload'))}</p>`);
      const md = bps[BP_PATH].metadata; MD = md;
      BP_NAME = md.name || 'NSPanel Easy';
      buildSchema(md);
    } catch (e) { return showMsg(`<h2>${esc(t('msg.load_error'))}</h2><p>${esc(e.message || e)}</p>`); }
    try {
      const [entries, devs] = await Promise.all([
        hass.callWS({type:'config_entries/get', domain:'esphome'}).catch(() => []),
        hass.callWS({type:'config/device_registry/list'}),
      ]);
      const ids = new Set(entries.map(e => e.entry_id));
      DEVICES = devs.filter(d => d.config_entries.some(c => ids.has(c)))
        .map(d => ({id:d.id, name:d.name_by_user || d.name || d.id, model:d.model || ''}))
        .sort((a,b) => (/nspanel/i.test(b.name + b.model) - /nspanel/i.test(a.name + a.model)) || a.name.localeCompare(b.name));
    } catch (e) { DEVICES = []; }
    await loadAutos();
    $('msg').hidden = true; $('app').hidden = false;
    const pick = selectId ?? (AUTOS[0] && AUTOS[0].id);
    if (pick) await openAuto(pick); else startNew();
  }
  async function loadAutos() {
    const hass = H();
    const list = Object.values(hass.states).filter(s => s.entity_id.startsWith('automation.') && s.attributes.id);
    const cfgs = await Promise.all(list.map(s => hass.callApi('GET', 'config/automation/config/' + encodeURIComponent(s.attributes.id)).then(c => [s, c]).catch(() => null)));
    AUTOS = cfgs.filter(x => x && x[1] && x[1].use_blueprint && String(x[1].use_blueprint.path).endsWith(BP_SUFFIX))
      .map(([s, c]) => ({id: String(c.id ?? s.attributes.id), alias: c.alias || s.attributes.friendly_name, entity: s.entity_id}))
      .sort((a,b) => a.alias.localeCompare(b.alias));
    fillAutoSelect();
  }
  function fillAutoSelect() {
    $('auto').innerHTML = AUTOS.map(a => `<option value="${esc(a.id)}" ${a.id === curId && !isNew ? 'selected' : ''}>${esc(a.alias)}</option>`).join('')
      + (isNew ? `<option value="__new" selected>${esc(S.alias)} ${esc(t('auto.new_suffix'))}</option>` : '')
      + `<option value="__add">${esc(t('auto.new_option'))}</option>`;
  }
  async function openAuto(id) {
    try {
      const c = await H().callApi('GET', 'config/automation/config/' + encodeURIComponent(id));
      curId = id; isNew = false; orig = clone(c);
      S = {alias: c.alias || '', description: c.description || '', inputs: clone(c.use_blueprint.input || {})};
      setDirty(false); fillAutoSelect(); all();
    } catch (e) { toast(t('toast.load_failed', e.message || e.body?.message || e)); }
  }
  function startNew() {
    curId = String(Date.now()); isNew = true; orig = null;
    const dev = DEVICES.find(d => /nspanel/i.test(d.name + d.model));
    S = {alias: t('auto.default_alias', dev ? dev.name : 'Easy'), description: '', inputs: dev ? {nspanel_name: dev.id} : {}};
    cur.el = 'gen'; setDirty(true); fillAutoSelect(); $('msg').hidden = true; $('app').hidden = false; all();
  }
  function showMsg(h) { $('msg').innerHTML = h; $('msg').hidden = false; $('app').hidden = true; }

  /* ----- saving ----- */
  function buildConfig() {
    const base = orig ? clone(orig) : {id: curId, mode: 'restart'};
    base.alias = S.alias || 'NSPanel'; base.description = S.description || '';
    base.use_blueprint = {path: BP_PATH, input: clone(S.inputs)};
    delete base.triggers; delete base.trigger; delete base.actions; delete base.action; delete base.conditions; delete base.condition;
    return base;
  }
  async function save() {
    if (!dirty) return;
    if (!S.inputs.nspanel_name) { toast(t('toast.need_device')); cur.el = 'gen'; all(); return; }
    const cfg = buildConfig();
    $('bSave').disabled = true;
    try {
      if (orig) backup(orig);
      await H().callApi('POST', 'config/automation/config/' + encodeURIComponent(curId), cfg);
      orig = clone(cfg); isNew = false; setDirty(false);
      toast(t('toast.saved'));
      setTimeout(() => loadAutos().then(fillAutoSelect), 1500);
    } catch (e) {
      $('bSave').disabled = false;
      toast(t('toast.save_failed', e.body?.message || e.message || e));
    }
  }
  const bkKey = () => 'nspee-bk-' + curId;
  function backup(cfg) {
    try { const L = JSON.parse(localStorage.getItem(bkKey()) || '[]'); L.unshift({t: Date.now(), cfg}); localStorage.setItem(bkKey(), JSON.stringify(L.slice(0,10))); } catch (e) {}
  }
  function backups() { try { return JSON.parse(localStorage.getItem(bkKey()) || '[]'); } catch (e) { return []; } }
  function setDirty(d) {
    dirty = d;
    $('st').textContent = d ? (isNew ? t('status.new') : t('status.unsaved')) : t('status.saved');
    $('st').classList.toggle('dirty', d);
    $('bSave').disabled = !d; $('bDiscard').disabled = !d;
  }

  /* ----- value access ----- */
  const raw = k => S.inputs[k];
  const g = k => { const v = S.inputs[k]; return isEmpty(v) ? DEF[k] : v; };
  const st = e => e && H().states[e];
  const short = e => { const s = st(e); return s ? (s.attributes.friendly_name || e) : String(e || '').split('.').pop().replace(/_/g,' '); };
  const icon = (ic, e, fb) => { if (ic && typeof ic === 'string') return ic.replace(/^mdi:/,''); const s = st(e); if (s && s.attributes.icon) return String(s.attributes.icon).replace(/^mdi:/,''); return DOM[String(e || '').split('.')[0]] || fb || 'alert-circle'; };
  const I = (n, sz, col) => `<ha-icon icon="mdi:${esc(n)}" style="--mdc-icon-size:${sz || 24}px;${col ? 'color:' + col : ''}"></ha-icon>`;
  const num = v => { const n = parseFloat(v); if (!isFinite(n)) return String(v); return (Math.round(n * 10) / 10).toString().replace('.', g('decimal_separator') || '.'); };
  function val(e, fb = '–') {
    const s = st(e); if (!s) return fb;
    if (['unavailable','unknown'].includes(s.state)) return '–';
    const u = s.attributes.unit_of_measurement;
    if (isFinite(parseFloat(s.state)) && /^-?[\d.]+$/.test(s.state)) return num(s.state) + (u ? ' ' + u : '');
    return (P('states') || {})[s.state] || s.state;
  }
  const isOn = e => { if (!live) return true; const s = st(e); if (!s) return false; return ON_STATES.includes(s.state) || (e.startsWith('climate.') && s.state !== 'off'); };
  function bri(e) {
    const s = st(e); if (!s || !isOn(e)) return '';
    const a = s.attributes, d = e.split('.')[0];
    if (d === 'light' && a.brightness != null) return Math.round(a.brightness / 2.55) + '%';
    if (d === 'cover' && a.current_position != null) return a.current_position + '%';
    if (d === 'climate' && a.current_temperature != null) return num(a.current_temperature) + '°';
    if (d === 'fan' && a.percentage != null) return a.percentage + '%';
    return '';
  }

  /* ----- field definitions for preview elements ----- */
  function def(id) {
    const [ty, a, b] = id.split(':');
    const C = k => t('common.' + k);
    const hw = s => { const p = s + '_button_', n = s === 'left' ? 1 : 2; return {t: t('hw.title_' + s), s: t('hw.sub', n), f:[[p+'entity',C('entity')],[p+'label_type',t('hw.label_type')],[p+'name',t('hw.label')],[p+'icon',t('hw.label_icon')],[p+'color',C('text_color')],[p+'state_entity',t('common.state_entity')],[p+'click_custom_action',t('hw.click')],[p+'double_click_custom_action',t('hw.double')],[p+'hold_select',t('hw.hold')],[p+'hold_custom_action',t('hw.hold_action')],['relay_' + n + '_local_fallback',t('common.fallback')],['hw_buttons_bar_color_on',t('hw.bar_on')],['hw_buttons_bar_color_off',t('hw.bar_off')]]}; };
    const P1 = 'utilities_page01_';
    switch (ty) {
      case 'clock': return {t:t('clock.title'), s:t('clock.sub'), f:[['time_format',t('common.time_format')],['date_format',t('common.date_format')],['time_label_color',t('clock.time_color')],['date_label_color',t('clock.date_color')]]};
      case 'weather': return {t:t('weather.title'), s:t('weather.sub'), f:[['weather_entity',t('weather.entity')],['weather_forecast_max_first',t('weather.max_first')]]};
      case 'outdoor': return {t:t('outdoor.title'), s:t('outdoor.sub'), f:[['outdoortemp',t('outdoor.sensor')],['home_outdoor_temp_visible',C('show')],['home_outdoor_temp_font',C('font_size')],['home_outdoor_temp_label_color',C('text_color')]]};
      case 'indoor': return {t:t('indoor.title'), s:t('indoor.sub'), f:[['indoortemp',t('indoor.sensor')],['home_indoor_temp_visible',C('show')],['home_indoor_temp_icon',C('icon')],['home_indoor_temp_icon_color',C('icon_color')],['home_indoor_temp_label_color',C('text_color')],['temp_calibration_reference',t('common.calib_ref')]]};
      case 'relay': return {t:t('relay.title', a), s:t('relay.sub', a), f:[['relay0'+a+'_icon',C('icon')],['relay0'+a+'_icon_color',C('color')],['relay_'+a+'_local_fallback',t('common.fallback')],['relay_'+a+'_entity',t('relay.override')]]};
      case 'climchip': case 'clhead': return {t: ty === 'clhead' ? t('climate.title_page') : t('climate.title_chip'), s:t('climate.sub'), f:[['climate',t('climate.entity'),t('climate.entity_hint')],['climate_chip_visibility',t('climate.chip_vis')],['thermostat_embedded_entity',t('climate.embedded'),t('climate.embedded_hint')],['thermostat_use_temp_reference',t('climate.use_ref')],['temp_calibration_reference',t('common.calib_ref')],['climate_page_button_font_size',t('climate.btn_size')]]};
      case 'chip': { const k = 'chip' + N(a); return {t:t('chip.title', a), s:t('chip.sub'), f:[[k,C('entity')],[k+'_icon',C('icon')],[k+'_icon_color',C('color')],[k+'_inverted',t('chip.inverted')],['chip_font_size',t('chip.size')],['chip_calendar_lead',t('chip.lead')]]}; }
      case 'val': { const k = 'home_value' + N(a); return {t:t('val.title', a), s: a == 4 ? t('val.sub_top') : t('val.sub_left'), f:[[k,C('entity')],[k+'_icon',C('icon')],[k+'_icon_color',C('icon_color')],[k+'_label_color',C('text_color')],[k+'_graph',t('val.graph')],[k+'_graph_min',t('val.graph_min')],[k+'_graph_max',t('val.graph_max')]]}; }
      case 'cb': { const k = a == 7 ? 'alarm' : 'home_custom_button' + N(a), p = 'home_custom_button' + N(a); return {t:t('cb.title', a), s: a == 7 ? t('cb.sub7') : t('cb.sub'), f:[[k,C('entity')],[p+'_name',C('title')],[p+'_icon',C('icon')],[p+'_confirm',C('confirm')],['custom_buttons_font_size',t('cb.size')]]}; }
      case 'qr': return {t:t('qr.title'), s:t('qr.sub'), f:[['qrcode_label',C('heading')],['qrcode_entity',t('qr.entity')],['qrcode_value',t('qr.value'),t('qr.value_hint')],['home_button05_icon',t('qr.icon')],['home_button05_icon_color',t('qr.color')]]};
      case 'ents': return {t:t('ents.title'), s:t('ents.sub'), f:[['home_button06_icon',C('icon')],['home_button06_icon_color',C('color')],['entitypages_value_alignment',t('common.align')],['entitypages_show_entities_icons',t('ents.show_icons')]]};
      case 'util': return {t:t('util.title'), s:t('util.sub'), f:[['utilities_enabled',t('util.enabled')],['home_button08_icon',C('icon')],['home_button08_icon_color',C('icon_color')]], go:'utitilities_page'};
      case 'notif': return {t:t('notif.title'), s:t('notif.sub'), f:[['home_button04_icon',C('icon')],['home_button04_icon_color01',t('notif.read')],['home_button04_icon_color02',t('notif.unread')]]};
      case 'hw': return hw(a);
      case 'bpt': return {t:t('bpt.title', a), s:t('bpt.sub'), f:[['button_page'+N(a)+'_label',C('title')],['button_pages_icon_size',t('bpt.size')],['button_tap_behavior',t('bpt.tap')],['unavailable_behavior',t('bpt.unavail')]]};
      case 'bp': { const n = (a-1)*8 + +b, k = 'entity' + N(n); return {t:t('bp.title', a, b), s:t('common.field', k), f:[[k,C('entity')],[k+'_name',C('label')],[k+'_icon',C('icon')],[k+'_icon_color',C('icon_color')],[k+'_confirm',C('confirm')],[k+'_state_entity',t('common.state_entity'),t('bp.state_entity_hint')],[k+'_state_value',t('bp.state_value'),t('bp.state_value_hint')],[k+'_custom_action',t('bp.action')]]}; }
      case 'ept': return {t:t('ept.title', a), s:C('heading'), f:[['entity_page'+N(a)+'_label',C('title')],['entitypages_value_alignment',t('common.align')],['entitypages_show_entities_icons',t('ents.show_icons')]]};
      case 'ep': { const n = (a-1)*8 + +b, k = 'entities_entity' + N(n); return {t:t('ep.title', a, b), s:t('common.field', k), f:[[k,C('entity')],[k+'_name',C('label')],[k+'_icon',C('icon')]]}; }
      case 'modes': return {t:t('modes.title'), s:'', x: a === 'wh' ? t('modes.wh') : t('modes.cl'), f:[]};
      case 'clb': { const k = 'climate_button0' + a; return {t: a == 8 ? t('clb.title_left') : t('clb.title_right'), s:t('clb.sub'), f:[[k,C('entity')],[k+'_icon',C('icon')],[k+'_icon_color',C('icon_color')],[k+'_hold_custom_action',t('clb.hold')],['climate_page_button_font_size',t('clb.size')]]}; }
      case 'cv': { const k = a + '_value0' + b; return {t:t('cv.title', t('page.' + a), b), s:t('cv.sub'), f:[[k,C('entity')],[k+'_icon',C('icon')],[k+'_icon_color',C('icon_color')],[k+'_label_color',C('text_color')]]}; }
      case 'whhead': return {t:t('page.water_heater'), s:'', x:t('whhead.text'), f:[], go:'water_heater_page_settings'};
      case 'huhead': return {t:t('page.humidifier'), s:'', x:t('huhead.text'), f:[], go:'humidifier_page_settings'};
      case 'ut': {
        if (a === 'title') return {t:t('ut.head_title'), s:t('ut.head_sub'), f:[[P1+'label',C('title')],[P1+'icon',t('ut.head_icon')],['utilities_page_cursor_width',t('ut.cursor')],['utilities_enabled',t('util.enabled')],['home_button08_icon',t('ut.home_icon')],['home_button08_icon_color',t('ut.home_icon_color')]]};
        const q = a === 'g' ? P1 + 'group0' + b + '_' : P1 + a + '_', nm = a === 'g' ? t('ut.group', b) : a === 'grid' ? t('ut.grid') : t('ut.house');
        const f = [[q+'label',C('label')],[q+'icon',C('icon')],[q+'value1',t('ut.v1')],[q+'value2',t('ut.v2')],[q+'color',C('color')]];
        if (a === 'g') f.push([q+'line_reference',t('ut.line_ref')],[q+'line_inverted',t('ut.line_inv')]);
        if (a === 'grid') f.push([P1+'main_line_reference',t('ut.main_ref')],[P1+'main_line_inverted',t('ut.main_inv')]);
        return {t:t('ut.node_title', nm), s: a === 'g' ? t('ut.group_sub') : '', f};
      }
      case 'ss': return {t:t('ss.title'), s:t('ss.sub'), f:[['screensaver_display_time',t('ss.show_time')],['screensaver_display_time_font_size',t('ss.font')],['screensaver_display_time_font_color',t('ss.font_color')],['screensaver_background_color',t('ss.bg')],['wake_up_sensors',t('ss.wake'),t('ss.wake_hint')]]};
      case 'sec': { const x = SCH.find(q => q.id === a) || SCH[0]; return {t:x.n, s:t('sec.sub', x.k.length), f:x.k.map(([k,,l]) => [k,l,LANG === 'en' ? KT[k]?.d : undefined])}; }
      case 'gen': return {t:t('gen.title'), s: BP_NAME, f:[['@alias',t('gen.alias')],['@description',t('gen.description')],['nspanel_name',t('gen.device')],['date_format',t('common.date_format')],['time_format',t('common.time_format')],['temperature_unit',t('gen.temp_unit')],['decimal_separator',t('gen.decimal')],['compact_unit_display',t('gen.compact')],['icon_color_fallback_on',t('gen.fb_on')],['icon_color_fallback_off',t('gen.fb_off')]], go:'advanced_settings'};
    }
    return {t:'', s:'', f:[]};
  }
  const OPTS = {
    date_format: () => (KT.date_format?.o || []).map(([v]) => [v, strf(v)]),
    time_format: () => (KT.time_format?.o || []).map(([v]) => [v, strf(v)]),
    decimal_separator: () => [['.',t('opt.dot')],[',',t('opt.comma')]],
    climate_chip_visibility: () => [['active_only',t('opt.active_only')],['always',t('opt.always')],['never',t('opt.never')]],
    entitypages_value_alignment: () => [['0',t('opt.left')],['1',t('opt.center')],['2',t('opt.right')]],
    left_button_hold_select: () => [['Default',t('opt.default')],['Custom Action',t('opt.custom_action')]],
    right_button_hold_select: () => [['Default',t('opt.default')],['Custom Action',t('opt.custom_action')]],
  };
  const optsOf = k => OPTS[k] ? OPTS[k]() : (KT[k]?.o || []);
  const TMAP = k => { const x = KT[k]; if (!x) return 'text'; return ({entity: x.m ? 'entities' : 'entity', color_rgb:'color', boolean:'bool', select: x.m ? 'multi' : 'select', number:'number', action:'action', duration:'duration', device:'device', icon:'icon', text:'text'})[x.t] || 'text'; };

  /* ----- entity picker: rich list like Home Assistant's own ----- */
  const filtOf = k => { const f = KT[k]?.filter; return f ? (Array.isArray(f) ? f : [f]) : []; };
  function entCands(k) {
    const fl = filtOf(k);
    const ok = s => !fl.length || fl.some(x => {
      const d = x.domain ? [].concat(x.domain) : null, c = x.device_class ? [].concat(x.device_class) : null;
      return (!d || d.includes(s.entity_id.split('.')[0])) && (!c || c.includes(s.attributes.device_class));
    });
    return Object.values(H().states).filter(ok).map(s => entInfo(s.entity_id)).sort((a,b) => a.name.localeCompare(b.name, LANG));
  }
  function entInfo(e) {
    const h = H(), s = st(e), r = (h.entities || {})[e] || {};
    const dev = r.device_id && (h.devices || {})[r.device_id];
    const aid = r.area_id || (dev && dev.area_id), area = aid && (h.areas || {})[aid];
    const info = {e, s, name: (s && s.attributes.friendly_name) || r.name || e, dev: dev ? (dev.name_by_user || dev.name || '') : '', area: area ? area.name : ''};
    info.q = [info.name, e, info.dev, info.area].join(' ').toLowerCase();
    return info;
  }
  const hasStateIcon = () => !!customElements.get('ha-state-icon');
  const entIco = x => hasStateIcon() && x.s ? `<ha-state-icon data-si="${esc(x.e)}"></ha-state-icon>` : I(icon('', x.e, 'help-circle-outline'), 22);
  function entRow(x, cls, i) {
    const sub = [x.area, x.dev && x.dev !== x.name ? x.dev : ''].filter(Boolean).join(' · ');
    return `<div class="eo ${cls}" ${cls === 'cur' ? '' : `role="option" data-pick="${esc(x.e)}" data-i="${i}"`}><span class="eo-i">${entIco(x)}</span><span class="eo-t"><b>${esc(x.name)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}<code>${esc(x.e)}</code></span><span class="eo-v">${esc(val(x.e))}</span></div>`;
  }
  function hydrate(n) { n.querySelectorAll('ha-state-icon[data-si]').forEach(el => { el.hass = H(); el.stateObj = st(el.dataset.si); }); }
  function entHint(v) { if (!v) return ''; return st(v) ? entRow(entInfo(v), 'cur') : `<span class="err">${esc(t('field.entity_missing'))}</span>`; }
  function filtText(k) {
    const fl = filtOf(k); if (!fl.length) return '';
    return fl.map(x => [].concat(x.domain || []).join('/') + (x.device_class ? ' (' + [].concat(x.device_class).join('/') + ')' : '')).filter(Boolean).join(', ');
  }
  const EMAX = 60;
  let ePick = null;
  function entOpen(f, full) {
    const k = f.dataset.k, box = root.getElementById('el_' + k); if (!box) return;
    const words = full ? [] : f.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const all = entCands(k), L = words.length ? all.filter(x => words.every(w => x.q.includes(w))) : all;
    ePick = {f, k, box, L: L.slice(0, EMAX), a: -1};
    const ft = filtText(k);
    box.innerHTML = (ft ? `<div class="em">${esc(t('field.entity_filter', ft))}</div>` : '') +
      (L.length ? ePick.L.map((x, i) => entRow(x, '', i)).join('') : `<div class="em">${esc(t('field.entity_none'))}</div>`) +
      (L.length > EMAX ? `<div class="em">${esc(t('field.entity_more', L.length - EMAX))}</div>` : '');
    box.hidden = false; f.setAttribute('aria-expanded', 'true'); hydrate(box);
  }
  function entClose() { if (!ePick) return; ePick.box.hidden = true; ePick.f.setAttribute('aria-expanded', 'false'); ePick = null; }
  function entMove(d) {
    if (!ePick || !ePick.L.length) return;
    ePick.a = (ePick.a + d + ePick.L.length) % ePick.L.length;
    ePick.box.querySelectorAll('.eo').forEach(n => n.classList.toggle('act', +n.dataset.i === ePick.a));
    const n = ePick.box.querySelector('.eo.act'); if (n) n.scrollIntoView({block: 'nearest'});
  }
  function entPick(e) {
    if (!ePick) return; const f = ePick.f;
    f.value = e; f.dispatchEvent(new Event('input', {bubbles: true})); entClose();
  }

  /* ----- preview: layouts come from NSPanel Easy's HMI sources (layouts.json) ----- */
  const MODELS = {eu:{o:'landscape', keys:'below', labels:true}, us:{o:'portrait', keys:'below', labels:true}, usl:{o:'landscape', keys:'right', labels:false}, usll:{o:'landscape', keys:'left', labels:false}};
  const MODEL_TEXT = {'NSPanel EU':'eu', 'NSPanel US':'us', 'NSPanel US Landscape':'usl', 'NSPanel US Landscape (buttons on the left)':'usll'};
  let modelPref = 'auto';
  try { modelPref = localStorage.getItem('nspee-model') || 'auto'; } catch (e) {}
  function detectModel() {
    const dev = S && S.inputs.nspanel_name; if (!dev) return null;
    const ents = H().entities || {};
    for (const [eid, en] of Object.entries(ents)) {
      if (en.device_id !== dev || !eid.startsWith('select.')) continue;
      const s = H().states[eid];
      if (s && MODEL_TEXT[s.state]) return MODEL_TEXT[s.state];
    }
    return null;
  }
  const modelKey = () => modelPref !== 'auto' && MODELS[modelPref] ? modelPref : (detectModel() || 'eu');
  const MOD = () => MODELS[modelKey()];
  const LO = () => LAYOUTS[MOD().o];
  let PG = 'home';
  const L = n => (LO().pages[PG] || {})[n] || [0,0,0,0];
  const has = n => !!(LO().pages[PG] || {})[n];

  const scr = $('scr');
  const fit = () => { const [w] = LO().size; scr.style.transform = `scale(${$('glass').clientWidth / w})`; };
  new ResizeObserver(fit).observe($('glass'));
  const box = (x,y,w,h) => `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
  const bx = n => box(...L(n));
  const cls = id => 'h' + (cur.el === id ? ' sel' : '');
  const T = (n,s,inner,id) => `<div class="c${id ? ' ' + cls(id) : ''}" ${id ? `data-el="${id}"` : ''} style="${bx(n)};${s}">${inner}</div>`;
  const TB = (b,s,inner,id) => `<div class="c${id ? ' ' + cls(id) : ''}" ${id ? `data-el="${id}"` : ''} style="${box(...b)};${s}">${inner}</div>`;
  const cell = (id,n,name,color,size,filled,extra='') => `<div class="c ${cls(id)}${filled ? '' : ' dash'}" data-el="${id}" style="${bx(n)};justify-content:center;${extra}">${filled ? I(name, size, color) : ''}</div>`;
  const union = (...ns) => { const r = ns.filter(has).map(L); const x = Math.min(...r.map(q => q[0])), y = Math.min(...r.map(q => q[1])); return [x, y, Math.max(...r.map(q => q[0]+q[2])) - x, Math.max(...r.map(q => q[1]+q[3])) - y]; };
  const back = () => has('button_back') ? T('button_back','justify-content:center;color:#848284',I('chevron-left',32)) : '';
  const pidx = p => has('page_index') ? T('page_index','justify-content:center;font-size:14px;color:#848284',`${p}/4`) : '';

  function pHome() {
    PG = 'home';
    let h = ''; const now = new Date(), cs = FONT[g('chip_font_size')] || 24;
    h += cell('relay:1','chip_relay1',icon(g('relay01_icon')),rgb(g('relay01_icon_color')) || '#cecfce',cs,true,'opacity:.55');
    h += cell('relay:2','chip_relay2',icon(g('relay02_icon')),rgb(g('relay02_icon_color')) || '#cecfce',cs,true,'opacity:.55');
    h += cell('climchip:','chip_climate','thermostat','#ff9800',cs,!!raw('climate'));
    for (let i = 1; i <= 7; i++) { const k = 'chip' + N(i), e = raw(k), on = e && (isOn(e) !== !!g(k+'_inverted') || !live); h += cell('chip:'+i,'chip'+N(i),icon(g(k+'_icon'),e),rgb(g(k+'_icon_color')) || '#cecfce',cs,!!e,on ? '' : 'opacity:.35'); }
    for (let i = 1; i <= 4; i++) h += valRow(i);
    h += T('bt_icon','justify-content:center',I('bluetooth',22,'#009ee7')) + T('wifi_icon','justify-content:center',I('wifi',22,'#848284'));
    h += T('weather','justify-content:center', raw('weather_entity') ? `<img src="${SUN}" width="100" height="100" alt="">` : `<span class="ph" style="font-size:15px">${esc(t('prev.weather'))}</span>`, 'weather:');
    const tf = FONT[g('home_outdoor_temp_font')] || 36, ot = raw('outdoortemp'), os = st(ot);
    h += T('outdoor_temp',`font-size:${tf}px;color:${rgb(g('home_outdoor_temp_label_color'))};${g('home_outdoor_temp_visible') === false ? 'opacity:.25' : ''}`, ot ? (os ? num(os.state) + '°' : '–') : `<span class="ph" style="font-size:15px">${esc(t('prev.outdoor'))}</span>`,'outdoor:');
    const tfm = g('time_format'), pm = /%p/.test(tfm);
    h += T('time',`justify-content:center;font-size:${pm ? 52 : 64}px;color:${rgb(g('time_label_color'))}`, esc(strf(tfm,now).replace(/\s?[AP]M\s?/,'')),'clock:');
    if (pm) h += T('meridiem','font-size:18px', now.getHours() < 12 ? 'AM' : 'PM');
    h += T('date',`justify-content:center;font-size:24px;color:${rgb(g('date_label_color'))}`, esc(strf(g('date_format'),now)),'clock:');
    const it = raw('indoortemp'), is = st(it), ce = st(raw('climate'));
    const itv = is ? (is.attributes.current_temperature ?? is.state) : ce ? ce.attributes.current_temperature : null;
    const [ix] = L('indr_temp_icon'), [,,iw] = L('indr_temp_icon');
    h += TB(union('indr_temp_icon','indr_temp'),`gap:0;${g('home_indoor_temp_visible') === false ? 'opacity:.25' : ''}`,`<span style="width:${iw}px;display:grid;place-items:center">${I(icon(g('home_indoor_temp_icon')),30,rgb(g('home_indoor_temp_icon_color')))}</span><span style="font-size:34px;color:${rgb(g('home_indoor_temp_label_color'))}">${itv != null ? num(itv) + '°' : '21' + (g('decimal_separator') || '.') + '5°'}</span>`,'indoor:'); void ix;
    const cbs = FONT[g('custom_buttons_font_size')] || 32;
    for (let n = 1; n <= 6; n++) { const e = raw('home_custom_button'+N(n)); h += cell('cb:'+n,'button'+N(n),icon(g('home_custom_button'+N(n)+'_icon'),e),isOn(e) && e ? '#ffffff' : '#cecfce',cbs,!!e); }
    h += cell('util:','bt_utilities',icon(g('home_button08_icon')),rgb(g('home_button08_icon_color')),32,true,g('utilities_enabled') ? '' : 'opacity:.3');
    h += cell('notif:','bt_notific',icon(g('home_button04_icon')),rgb(g('home_button04_icon_color02')),32,true,'opacity:.6');
    h += cell('qr:','bt_qrcode',icon(g('home_button05_icon')),rgb(g('home_button05_icon_color')),32,true);
    h += cell('ents:','bt_entities',icon(g('home_button06_icon')),rgb(g('home_button06_icon_color')),32,true);
    h += cell('cb:7','button07',icon(g('home_custom_button07_icon'),raw('alarm')),'#cecfce',cbs,!!raw('alarm'));
    if (MOD().labels) h += hwLabel('left') + hwLabel('right');
    return h;
  }
  function valRow(i) {
    const k = 'home_value' + N(i), e = raw(k), id = 'val:' + i, b = union('value'+N(i),'value'+N(i)+'_icon');
    if (!e) return `<div class="c ${cls(id)} dash" data-el="${id}" style="${box(...b)};justify-content:center"><span class="ph" style="font-size:13px">${esc(t('prev.value', i))}</span></div>`;
    const [tx] = L('value'+N(i)), [ix,,iw] = L('value'+N(i)+'_icon');
    const txt = `<span style="font-size:21px;color:${rgb(g(k+'_label_color'))}">${esc(val(e)).slice(0,14)}</span>`, ic = `<span style="width:${iw}px;display:grid;place-items:center">${I(icon(g(k+'_icon'),e),21,rgb(g(k+'_icon_color')))}</span>`;
    return `<div class="c ${cls(id)}" data-el="${id}" style="${box(...b)};justify-content:${ix < tx ? 'flex-start' : 'flex-end'};gap:2px">${ix < tx ? ic + txt : txt + ic}</div>`;
  }
  function hwLabel(s) {
    const p = s + '_button_', ic = g(p+'label_type') === 'Icon', nm = raw(p+'name') || (ic ? '' : t('prev.relay', s === 'left' ? 1 : 2));
    return T(s + '_bt_text',`justify-content:center;font-size:16px;color:${rgb(g(p+'color'))}`, ic ? I(icon(g(p+'icon'),raw(p+'entity'),'gesture-tap'),20) : esc(nm).slice(0,10),'hw:'+s);
  }
  function pButtons(p) {
    PG = 'buttonpage01';
    let h = T('page_label','font-size:24px;color:#c6c3c6', esc(raw('button_page'+N(p)+'_label') || '') || `<span class="ph" style="font-size:15px">${esc(t('prev.page_title', p))}</span>`,'bpt:'+p) + back() + pidx(p);
    const isz = FONT[g('button_pages_icon_size')] || 32;
    for (let b = 1; b <= 8; b++) {
      const n = (p-1)*8 + b, k = 'entity' + N(n), e = raw(k), id = `bp:${p}:${b}`, B = 'button' + N(b), [px, py] = L(B + 'pic');
      const rel = c => { const [x, y, w, hh] = L(B + c); return `left:${x-px}px;top:${y-py}px;width:${w}px;height:${hh}px`; };
      if (!e) { h += `<div class="bt free ${cls(id)}" data-el="${id}" style="${bx(B+'pic')};display:grid;place-items:center"><span class="ph">${I('plus',30)}</span></div>`; continue; }
      const se = raw(k+'_state_entity'), sv = raw(k+'_state_value');
      const on = !live || (se ? (sv ? st(se)?.state === sv : isOn(se)) : isOn(e));
      h += `<div class="bt ${on ? 'on ' : ''}${cls(id)}" data-el="${id}" style="${bx(B+'pic')}"><div class="i" style="${rel('icon')}">${I(icon(g(k+'_icon'),e),isz,rgb(g(k+'_icon_color')) || '#0080f8')}</div><div class="v" style="${rel('bri')}">${esc(on ? bri(e) : '')}</div><div class="t" style="${rel('text')}">${esc(raw(k+'_name') || short(e))}</div></div>`;
    }
    return h;
  }
  function pEntities(p) {
    PG = 'entitypage01';
    let h = T('page_label','font-size:24px;color:#c6c3c6', esc(raw('entity_page'+N(p)+'_label') || '') || `<span class="ph" style="font-size:15px">${esc(t('prev.entity_page_title', p))}</span>`,'ept:'+p) + back() + pidx(p);
    const al = ['flex-start','center','flex-end'][+g('entitypages_value_alignment') || 0], si = g('entitypages_show_entities_icons') !== false;
    for (let r = 1; r <= 8; r++) {
      const n = (p-1)*8 + r, k = 'entities_entity' + N(n), e = raw(k), id = `ep:${p}:${r}`, V = 'value' + N(r);
      const [ix,,iw] = L(V+'_icon'), [lx,,lw] = L(V+'_label'), [vx] = L(V);
      h += `<div class="c ${cls(id)}${e ? '' : ' dash'}" data-el="${id}" style="${box(...union(V+'_icon',V+'_label',V))};gap:0">${e ? `<span style="width:${iw}px;display:grid;place-items:center;${si ? '' : 'visibility:hidden'}">${I(icon(g(k+'_icon'),e),21,'#cecfce')}</span><span style="margin-left:${lx-ix-iw}px;width:${lw}px;font-size:21px;color:#cecfce;overflow:hidden;text-overflow:ellipsis">${esc(raw(k+'_name') || short(e))}</span><span style="margin-left:${vx-lx-lw}px;flex:1;display:flex;justify-content:${al};font-size:21px;color:#cecfce;overflow:hidden">${esc(val(e))}</span>` : `<span class="ph" style="font-size:14px;padding-left:40px">${esc(t('prev.row', r))}</span>`}</div>`;
    }
    return h;
  }
  const head = (ic, label, id, icN = 'target_icon', lbN = 'page_label') => T(icN,'justify-content:center',I(ic,30),id) + T(lbN,'font-size:22px;color:#c6c3c6',esc(label),id) + back();
  function vals4(pre) {
    let h = '';
    for (let n = 1; n <= 4; n++) {
      const k = pre + '_value0' + n, e = raw(k), id = `cv:${pre}:${n}`, V = 'value0' + n, [,,iw] = L(V + '_icon');
      h += `<div class="c ${cls(id)}${e ? '' : ' dash'}" data-el="${id}" style="${box(...union(V+'_icon',V))};gap:2px">${e ? `<span style="width:${iw}px;display:grid;place-items:center">${I(icon(g(k+'_icon'),e),21,rgb(g(k+'_icon_color')))}</span><span style="font-size:19px;color:${rgb(g(k+'_label_color'))}">${esc(val(e)).slice(0,8)}</span>` : `<span class="ph" style="font-size:13px;width:100%;text-align:center">${esc(t('prev.value', n))}</span>`}</div>`;
    }
    return h;
  }
  const knob = (sl, frac) => { const [x,y,w,hh] = L(sl); return `<div style="position:absolute;left:${x + Math.max(0,Math.min(1,frac)) * (w - 20)}px;top:${y + hh/2 - 10}px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 0 6px rgba(0,0,0,.6)"></div>`; };
  function pClimate() {
    PG = 'climate';
    const ce = raw('climate'), s = st(ce), a = s ? s.attributes : {};
    let h = head('thermostat', ce ? short(ce) : t('prev.thermostat'), 'clhead:');
    h += T('current_temp','justify-content:center;font-size:46px', a.current_temperature != null ? num(a.current_temperature) + ' °C' : '–', 'clhead:');
    const fs = FONT[g('climate_page_button_font_size')] || 32;
    [8,9].forEach(n => { const k = 'climate_button0' + n, e = raw(k); h += cell('clb:'+n,'button0'+n,icon(g(k+'_icon'),e),rgb(g(k+'_icon_color')),fs,!!e); });
    h += vals4('climate');
    const tt = a.temperature, mn = a.min_temp ?? 7, mx = a.max_temp ?? 35;
    h += T('target_high','justify-content:flex-end;font-size:34px', tt != null ? num(tt) + '°' : '–', 'clhead:');
    h += T('preset_button','justify-content:center', I('leaf',30,'#9a9a9a')) + knob('climateslider', tt != null ? (tt - mn) / (mx - mn) : .6);
    const modes = a.hvac_modes || ['heat','off'], ic = {auto:'calendar-sync',heat_cool:'autorenew',heat:'fire',cool:'snowflake',dry:'water-percent',fan_only:'fan',off:'power'}, col = {heat:'#ff5722',cool:'#03a9f4',heat_cool:'#ff9800',auto:'#4caf50',dry:'#ff9800',fan_only:'#00bcd4',off:'#9e9e9e'};
    ['auto','heat_cool','heat','cool','dry','fan_only','off'].forEach((m,i) => { const hv = modes.includes(m), act = s && s.state === m; h += T('button0'+(i+1),`justify-content:center;${hv ? '' : 'opacity:.15'}`, I(ic[m],32, act ? col[m] : '#5c5c5c'), 'modes:cl'); });
    return h;
  }
  function pWater() {
    PG = 'water_heater';
    let h = head('water-boiler',t('prev.water'),'whhead:') + T('current_temp','justify-content:center;font-size:46px','48 °C','whhead:') + vals4('water_heater');
    h += T('target','justify-content:flex-end;font-size:34px','52°','whhead:') + knob('slider', .7);
    ['water-boiler','leaf','lightning-bolt','fire','heat-pump','heat-wave','speedometer','power'].forEach((n,i) => { h += T('button0'+(i+1),'justify-content:center', I(n,32,i == 1 ? '#4caf50' : '#5c5c5c'), 'modes:wh'); });
    return h;
  }
  function pHumid() {
    PG = 'climate';
    return head('air-humidifier',t('prev.humid'),'huhead:') + T('current_temp','justify-content:center;font-size:46px','54 %','huhead:') + vals4('humidifier') + T('target_high','justify-content:flex-end;font-size:34px','50 %','huhead:') + knob('climateslider', .5);
  }
  function pUtil() {
    PG = 'utilities';
    const P1 = 'utilities_page01_', col = q => rgb(g(q+'color')) || '#c0c0c0';
    let h = head(icon(g(P1+'icon')), g(P1+'label') || '', 'ut:title', 'title_icon', 'title');
    const node = (id, q, n, vis) => {
      const lab = raw(q+'label') ?? g(q+'label') ?? '', e1 = raw(q+'value1'), e2 = raw(q+'value2'), on = vis || lab || e1, c = col(q);
      const al = L(n)[0] < L(n+'_icon')[0] ? 'flex-end' : 'flex-start';
      let r = T(n+'_icon',`justify-content:center;${on ? '' : 'opacity:.18'}`, I(icon(g(q+'icon'),'','circle-outline'),42,c), id);
      r += T(n+'_label',`justify-content:center;font-size:15px;color:#c6c3c6;${on ? '' : 'opacity:.25'}`, esc(lab || (on ? '' : '+')), id);
      if (on) r += T(n,`justify-content:${al};font-size:15px;color:${c}`, esc(e1 ? val(e1) : '–'), id) + T(n+'b',`justify-content:${al};font-size:15px;color:#c6c3c6`, esc(e2 ? val(e2) : ''), id);
      return r;
    };
    const ln = (n, q, on) => `<div style="position:absolute;${bx(n)};background:${on ? col(q) : 'rgba(255,255,255,.08)'};border-radius:2px"></div>`;
    const G = i => P1 + 'group0' + i + '_', gon = i => !!(raw(G(i)+'label') || raw(G(i)+'value1'));
    h += ln('home_line', P1+'home_', true);
    for (let i = 1; i <= 6; i++) h += ln('group0'+i+'_line', G(i), gon(i));
    h += node('ut:grid', P1+'grid_', 'grid', true) + node('ut:home', P1+'home_', 'home', true);
    for (let i = 1; i <= 6; i++) h += node('ut:g:'+i, G(i), 'group0'+i, false);
    return h;
  }
  function pQr() {
    PG = 'qrcode';
    let h = head(icon(g('home_button05_icon')), raw('qrcode_label') || t('qr.title'), 'qr:', 'icon_state');
    const txt = String(raw('qrcode_value') || raw('qrcode_entity') || 'NSPanel'); let seed = 0; for (const ch of txt) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => (seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296; let m = ''; const Q = 25, [,,qw] = L('qr'), c = qw / Q;
    for (let y = 0; y < Q; y++) for (let x = 0; x < Q; x++) {
      const fx = x >= Q-7 ? x-(Q-7) : x, fy = y >= Q-7 ? y-(Q-7) : y, fin = (x < 7 || x >= Q-7) && (y < 7 || y >= Q-7) && !(x >= Q-7 && y >= Q-7);
      const on = fin ? (fx == 0 || fy == 0 || fx == 6 || fy == 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4)) : rnd() < .47;
      if (on) m += `<rect x="${x*c}" y="${y*c}" width="${c+.3}" height="${c+.3}"/>`;
    }
    return h + `<div class="c ${cls('qr:')}" data-el="qr:" style="${bx('qr')};background:#fff"><svg width="${qw}" height="${qw}" viewBox="0 0 ${qw} ${qw}" fill="#000">${m}</svg></div>`;
  }
  function pNotif() {
    PG = 'notification';
    return T('notifi_label','font-size:24px;color:#c6c3c6',esc(t('prev.notif_title')),'notif:') + back()
      + T('notifi_text01','align-items:flex-start;white-space:normal;font-size:24px;line-height:1.3',esc(t('prev.notif_text')),'notif:')
      + T('bt_accept','justify-content:center',I('check',46,'#00ff42'),'notif:') + T('bt_clear','justify-content:center',I('close',46,'#ff0000'),'notif:');
  }
  function pSaver() {
    PG = 'screensaver';
    const [w, hh] = LO().size, bg = rgb(g('screensaver_background_color')) || '#000', fc = rgb(g('screensaver_display_time_font_color')) || '#404040', fs = Math.min(FONT[g('screensaver_display_time_font_size')] || 72, 112), now = new Date();
    let h = `<div class="c ${cls('ss:')}" data-el="ss:" style="${box(0,0,w,hh)};background:${bg};justify-content:center;flex-direction:column">`;
    h += g('screensaver_display_time') ? `<div style="font-size:${fs}px;color:${fc};line-height:1">${pad(now.getHours())}</div><div style="font-size:${fs}px;color:${fc};line-height:1">${pad(now.getMinutes())}</div>` : `<span style="color:#444;font-size:15px;white-space:normal;text-align:center;padding:20px">${esc(t('prev.saver_off'))}</span>`;
    return h + '</div>';
  }
  const MORE = [['cl',pClimate,'bg_climate'],['wh',pWater,'bg_climate'],['hu',pHumid,'bg_climate'],['ut',pUtil,'bg'],['qr',pQr,'bg'],['no',pNotif,'bg'],['ss',pSaver,'']];
  const MFIRST = {cl:'clhead:',wh:'whhead:',hu:'huhead:',ut:'ut:title',qr:'qr:',no:'notif:',ss:'ss:'};

  function draw() {
    const A = cur.view === 'all';
    $('pv').hidden = A; $('note').hidden = A; $('secs').hidden = !A;
    if (A) { $('secs').innerHTML = SCH.map(x => { const n = x.k.filter(([k]) => !isEmpty(S.inputs[k])).length; return `<button data-sec="${x.id}" aria-pressed="${cur.el === 'sec:' + x.id}"><span>${esc(x.n)}</span><b class="${n ? '' : 'z'}">${n}</b></button>`; }).join(''); return; }
    const mk = modelKey(), m = MODELS[mk], [w, hh] = LO().size, as = ASSETS[m.o];
    $('pv').className = 'panel m-' + mk;
    scr.style.width = w + 'px'; scr.style.height = hh + 'px';
    $('glass').style.aspectRatio = `${w} / ${hh}`;
    fit();
    const M = MORE.find(x => x[0] === cur.sub) || MORE[0];
    scr.style.backgroundImage = cur.view === 'more' ? (M[2] ? `url(${as[M[2]]})` : 'none') : `url(${as.bg})`;
    scr.innerHTML = cur.view === 'bp' ? pButtons(cur.page) : cur.view === 'ep' ? pEntities(cur.page) : cur.view === 'more' ? M[1]() : pHome();
    root.querySelectorAll('.key').forEach(k => { const s = k.dataset.el.split(':')[1], e = raw(s + '_button_entity'); k.classList.toggle('sel', cur.el === k.dataset.el); k.textContent = e ? short(e) : t('prev.relay', s === 'left' ? 1 : 2); });
  }

  function nav() {
    const V = ['home','bp','ep','more','all'];
    $('seg').innerHTML = V.map(k => `<button class="tab" data-view="${k}" aria-pressed="${cur.view === k}">${esc(t('nav.' + k))}</button>`).join('') + `<button class="tab" data-el="gen" aria-pressed="${cur.el === 'gen'}">${esc(t('nav.general'))}</button>`;
    let s2;
    if (cur.view === 'more') s2 = MORE.map(([k]) => `<button class="tab" data-sub="${k}" aria-pressed="${cur.sub === k}">${esc(t('more.' + k))}</button>`).join('');
    else if (cur.view === 'all') s2 = esc(t('nav.hint_all', Object.keys(KT).length));
    else if (cur.view === 'home') s2 = esc(t('nav.hint_home'));
    else s2 = [1,2,3,4].map(p => `<button class="tab" data-pg="${p}" aria-pressed="${cur.page === p}">${esc(raw((cur.view === 'bp' ? 'button_page' : 'entity_page') + N(p) + '_label') || t('nav.page', p))}</button>`).join('');
    if (cur.view !== 'all') {
      const det = detectModel();
      s2 += `<span class="opts"><select id="mdl" class="in mini" aria-label="${esc(t('model.label'))}"><option value="auto" ${modelPref === 'auto' ? 'selected' : ''}>${esc(t('model.auto', t('model.' + (det || 'eu')) + (det ? '' : ' ?')))}</option>${Object.keys(MODELS).map(k => `<option value="${k}" ${modelPref === k ? 'selected' : ''}>${esc(t('model.' + k))}</option>`).join('')}</select><label><input type="checkbox" id="tLive" ${live ? 'checked' : ''}> ${esc(t('nav.live'))}</label></span>`;
    }
    $('sub2').innerHTML = s2;
  }

  /* ----- inspector ----- */
  function field([k, label, hint]) {
    const isA = k[0] === '@', type = isA ? 'text' : TMAP(k), v = isA ? S[k.slice(1)] : raw(k), d = DEF[k], id = 'f_' + k.replace('@','');
    const tag = `<code>${esc(isA ? k.slice(1) : k)}</code>`;
    let inner = '', extra = '';
    if (type === 'bool') { const c = isEmpty(v) ? !!d : !!v; return `<label class="chk"><input type="checkbox" id="${id}" data-k="${k}" data-t="bool" ${c ? 'checked' : ''}><span>${esc(label)} ${tag}</span></label>`; }
    if (type === 'multi') { const o = optsOf(k), L = [].concat(isEmpty(v) ? (d ?? []) : v).map(String); return `<div class="fld"><span>${esc(label)} ${tag}</span><div class="mlt">${o.map(([a,b]) => `<label class="chk"><input type="checkbox" data-k="${k}" data-t="multi" value="${esc(a)}" ${L.includes(String(a)) ? 'checked' : ''}><span>${esc(b)}</span></label>`).join('')}</div>${hint ? `<small>${esc(hint)}</small>` : ''}</div>`; }
    if (type === 'select') { const o = optsOf(k), cv = isEmpty(v) ? (d ?? '') : v; inner = `<select class="in" id="${id}" data-k="${k}" data-t="select">${o.some(x => x[0] == cv) ? '' : `<option value="${esc(cv)}">${esc(cv)}</option>`}${o.map(([a,b]) => `<option value="${esc(a)}" ${a == cv ? 'selected' : ''}>${esc(b)}${/_format$/.test(k) ? '  ·  ' + esc(a) : ''}${a == d ? ' ' + esc(t('field.default_suffix')) : ''}</option>`).join('')}</select>`; }
    else if (type === 'device') { inner = `<select class="in" id="${id}" data-k="${k}" data-t="device"><option value="">${esc(t('field.pick_device'))}</option>${DEVICES.map(x => `<option value="${esc(x.id)}" ${x.id === v ? 'selected' : ''}>${esc(x.name)}${x.model ? ' · ' + esc(x.model) : ''}</option>`).join('')}${v && !DEVICES.some(x => x.id === v) ? `<option value="${esc(v)}" selected>${esc(v)}</option>` : ''}</select>`; hint = hint || t('field.devices_hint'); }
    else if (type === 'icon') { inner = `<div class="row"><span class="ico" id="pv_${k}">${I(icon(v || d, '', 'help'), 26)}</span><input class="in mono" id="${id}" data-k="${k}" data-t="icon" value="${esc(v || '')}" placeholder="${esc(d || 'mdi:lightbulb')}"></div>`; hint = hint || (t('field.icon_hint') + ' ' + (d ? t('field.default_val', d) : t('field.icon_entity'))); }
    else if (type === 'color') { const has = isRGB(v); inner = `<div class="row"><input type="color" class="col" id="${id}" data-k="${k}" data-t="color" value="${hex(has ? v : d)}"><span class="in mono" style="display:flex;align-items:center">${has ? '[' + v.join(', ') + ']' : isRGB(d) ? t('field.default') + ' [' + d.join(', ') + ']' : t('field.default')}</span>${has ? `<button class="clr" data-clr="${k}">${esc(t('field.default'))}</button>` : ''}</div><div class="sw">${SW.map(c => `<button style="background:rgb(${c})" data-sw="${k}" data-c="${c}" aria-label="Farbe ${c}"></button>`).join('')}</div>`; }
    else if (type === 'number') { const x = KT[k] || {}; inner = `<input type="number" class="in mono" id="${id}" data-k="${k}" data-t="number" ${x.mn != null ? `min="${x.mn}"` : ''} ${x.mx != null ? `max="${x.mx}"` : ''} value="${esc(v ?? '')}" placeholder="${esc(d ?? '')}">`; if (d != null) hint = (hint ? hint + ' ' : '') + t('field.default_val', d); }
    else if ((type === 'entity' || type === 'entities') && HASEL && KT[k]) {
      return `<div class="fld"><span>${esc(label)} ${tag}</span><div class="hs" data-hs="${esc(k)}"></div>${hint ? `<small>${esc(hint)}</small>` : ''}</div>`;
    }
    else if (type === 'entities') { inner = `<textarea class="in mono" id="${id}" data-k="${k}" data-t="entities" spellcheck="false" placeholder="binary_sensor.bewegung_flur">${esc([].concat(v || []).join('\n'))}</textarea>`; hint = (hint ? hint + ' ' : '') + t('field.entities_hint'); }
    else if (type === 'action') { inner = `<textarea class="in mono" id="${id}" data-k="${k}" data-t="action" spellcheck="false" rows="6" placeholder="- action: light.toggle&#10;  target:&#10;    entity_id: light.wohnzimmer">${esc(isEmpty(v) ? '' : YAML.dump(v, {lineWidth: -1}))}</textarea>`; hint = (hint ? hint + ' ' : '') + t('field.action_hint'); }
    else if (type === 'duration') { const o = (v && typeof v === 'object') ? v : {}; inner = `<div class="dur">${[['hours',t('field.hours')],['minutes',t('field.minutes')],['seconds',t('field.seconds')]].map(([p,l]) => `<label>${l}<input type="number" min="0" class="in mono" data-k="${k}" data-t="dur" data-p="${p}" value="${esc(o[p] ?? '')}"></label>`).join('')}</div>`; }
    else if (type === 'entity') {
      inner = `<div class="ep"><input class="in mono" id="${id}" data-k="${k}" data-t="entity" value="${esc(v ?? '')}" placeholder="${esc(t('field.entity_search'))}" role="combobox" aria-expanded="false" aria-controls="el_${k}" autocomplete="off" spellcheck="false"><div class="el" id="el_${k}" role="listbox" hidden></div></div>`;
      extra = `<div data-hint="${esc(k)}">${entHint(v)}</div>`;
    }
    else { const big = isA && k === '@description'; inner = big ? `<textarea class="in" id="${id}" data-k="${k}" data-t="text" rows="2">${esc(v ?? '')}</textarea>` : `<input class="in" id="${id}" data-k="${k}" data-t="text" value="${esc(v ?? '')}" ${typeof d === 'string' && d ? `placeholder="${esc(t('field.default_val', d))}"` : ''}>`; }
    return `<label class="fld" for="${id}"><span>${esc(label)} ${tag}</span>${inner}${extra}${hint ? `<small>${esc(hint)}</small>` : ''}</label>`;
  }
  function insp() {
    const d = def(cur.el);
    const gs = d.go || (cur.el.startsWith('sec:') ? '' : KSEC[(d.f.find(f => KSEC[f[0]]) || [])[0]]);
    $('insp').innerHTML = `<h2>${esc(d.t)}</h2>${d.s ? `<p class="s">${esc(d.s)}</p>` : ''}${d.x ? `<p class="hint">${esc(d.x)}</p>` : ''}${d.f.filter(f => f[0][0] === '@' || KT[f[0]]).map(field).join('')}${gs && SCH.some(s => s.id === gs) ? `<button class="btn" data-go="${gs}"><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${esc(t('field.all_fields', SECN(gs)))}</button>` : ''}`;
    ePick = null; hydrate($('insp')); mountSel();
  }
  /* Home Assistant's own selector (same look and blueprint filters as in HA); own picker is the fallback. */
  function mountSel() {
    $('insp').querySelectorAll('[data-hs]').forEach(n => {
      const k = n.dataset.hs, x = KT[k], el = document.createElement('ha-selector');
      el.hass = H(); el.selector = x.sel; el.required = false;
      const v = raw(k); el.value = isEmpty(v) ? (x.m ? [] : '') : v;
      el.addEventListener('value-changed', ev => { ev.stopPropagation(); const nv = ev.detail.value; el.value = nv; put(k, nv ?? ''); });
      n.append(el);
    });
  }
  async function loadSel() {
    if (HASEL) return;
    try {
      const h = await window.loadCardHelpers?.();
      if (h) await h.createCardElement({type: 'tile', entity: 'sun.sun'});
      for (const c of ['hui-tile-card', 'hui-entities-card']) { try { await customElements.get(c)?.getConfigElement?.(); } catch (e) {} }
    } catch (e) {}
    await Promise.race([customElements.whenDefined('ha-selector'), new Promise(r => setTimeout(r, 5000))]);
    if (customElements.get('ha-selector')) { HASEL = true; if (S && !$('app').hidden) insp(); }
  }
  const SECN = id => (SCH.find(s => s.id === id) || {}).n || id;

  /* ----- yaml + backups ----- */
  function out() {
    if (!$('yamlBox').open) return;
    $('out').textContent = YAML.dump(buildConfig(), {lineWidth: -1, noRefs: true});
    const L = backups();
    $('bks').innerHTML = L.length ? L.map((b,i) => `<div class="bk"><span>${esc(new Date(b.t).toLocaleString(LANG))} · ${esc(b.cfg.alias || '')}</span><button class="btn" data-bk="${i}">${esc(t('yaml.load_backup'))}</button></div>`).join('') : `<p style="font-size:14px;color:var(--mute)">${esc(t('yaml.no_backups'))}</p>`;
  }

  /* ----- state changes ----- */
  function all() { nav(); draw(); insp(); out(); }
  function soft() { nav(); draw(); out(); }
  function put(k, v) {
    if (k[0] === '@') S[k.slice(1)] = v;
    else if (isEmpty(v) || (DEF[k] !== undefined && same(v, DEF[k])) || (v === false && DEF[k] === undefined)) delete S.inputs[k];
    else S.inputs[k] = v;
    setDirty(true); soft();
  }

  /* ----- events ----- */
  root.addEventListener('click', e => {
    const t = e.target;
    const v = t.closest('[data-view]'); if (v) { cur.view = v.dataset.view; cur.el = cur.view === 'home' ? 'clock:' : cur.view === 'bp' ? 'bpt:' + cur.page : cur.view === 'ep' ? 'ept:' + cur.page : cur.view === 'more' ? MFIRST[cur.sub] : 'sec:' + cur.sec; all(); return; }
    const sb = t.closest('[data-sub]'); if (sb) { cur.sub = sb.dataset.sub; cur.el = MFIRST[cur.sub]; all(); return; }
    const pg = t.closest('[data-pg]'); if (pg) { cur.page = +pg.dataset.pg; cur.el = (cur.view === 'bp' ? 'bpt:' : 'ept:') + cur.page; all(); return; }
    const sc = t.closest('[data-sec]'); if (sc) { cur.sec = sc.dataset.sec; cur.el = 'sec:' + cur.sec; all(); return; }
    const go = t.closest('[data-go]'); if (go) { cur.view = 'all'; cur.sec = go.dataset.go; cur.el = 'sec:' + cur.sec; all(); return; }
    const sw = t.closest('[data-sw]'); if (sw) { put(sw.dataset.sw, sw.dataset.c.split(',').map(Number)); insp(); return; }
    const c = t.closest('[data-clr]'); if (c) { put(c.dataset.clr, null); insp(); return; }
    const bk = t.closest('[data-bk]'); if (bk) { const b = backups()[+bk.dataset.bk]; if (b) { S = {alias: b.cfg.alias || '', description: b.cfg.description || '', inputs: clone(b.cfg.use_blueprint?.input || {})}; setDirty(true); all(); toast(t('toast.backup_loaded')); } return; }
    const el = t.closest('[data-el]'); if (el) { cur.el = el.dataset.el; if (cur.view === 'all' && !cur.el.startsWith('sec:')) cur.view = 'home'; all(); if (innerWidth < 900) $('insp').scrollIntoView({behavior:'smooth', block:'start'}); }
  });
  root.addEventListener('change', e => {
    const f = e.target;
    if (f.id === 'tLive') { live = f.checked; draw(); return; }
    if (f.id === 'mdl') { modelPref = f.value; try { localStorage.setItem('nspee-model', modelPref); } catch (err) {} draw(); return; }
    if (f.id === 'auto') {
      const v = f.value;
      if (dirty && !window.confirm(t('confirm.discard'))) { fillAutoSelect(); return; }
      if (v === '__add') startNew(); else if (v !== '__new') openAuto(v);
      return;
    }
  });
  $('insp').addEventListener('input', e => {
    const f = e.target, k = f.dataset.k; if (!k) return; const ty = f.dataset.t;
    if (ty === 'bool') return put(k, f.checked);
    if (ty === 'color') { const c = fromHex(f.value); put(k, c); const s = f.nextElementSibling; if (s) s.textContent = '[' + c.join(', ') + ']'; return; }
    if (ty === 'number') return put(k, f.value === '' ? '' : Number(f.value));
    if (ty === 'entities') { const L = f.value.split(/[\n,]/).map(x => x.trim()).filter(Boolean); return put(k, L); }
    if (ty === 'multi') return put(k, [...$('insp').querySelectorAll(`[data-t=multi][data-k="${k}"]:checked`)].map(x => x.value));
    if (ty === 'dur') { const q = p => +($('insp').querySelector(`[data-t=dur][data-k="${k}"][data-p="${p}"]`).value || 0); const o = {hours:q('hours'), minutes:q('minutes'), seconds:q('seconds')}; return put(k, o.hours || o.minutes || o.seconds ? o : ''); }
    if (ty === 'action') {
      const sm = f.closest('.fld').querySelector('small');
      try { const v = f.value.trim() ? YAML.load(f.value) : ''; f.classList.remove('bad'); if (sm) { sm.classList.remove('err'); sm.textContent = t('field.action_hint'); } return put(k, v ?? ''); }
      catch (err) { f.classList.add('bad'); if (sm) { sm.classList.add('err'); sm.textContent = t('err.yaml', err.reason, (err.mark?.line ?? 0) + 1); } return; }
    }
    if (ty === 'icon') { const p = root.getElementById('pv_' + k); if (p) p.innerHTML = I(icon(f.value.trim() || DEF[k], '', 'help'), 26); }
    if (ty === 'device' || ty === 'select') return put(k, f.value);
    if (ty === 'entity') { const h = $('insp').querySelector(`[data-hint="${k}"]`), v = f.value.trim(); if (h) { h.innerHTML = entHint(v); hydrate(h); } if (root.activeElement === f) entOpen(f); }
    put(k, f.value.trim() ? f.value.trim() : '');
  });
  $('insp').addEventListener('focusin', e => { if (e.target.dataset?.t === 'entity') { entOpen(e.target, true); e.target.select(); } });
  $('insp').addEventListener('focusout', e => { if (ePick && e.target === ePick.f) entClose(); });
  $('insp').addEventListener('mousedown', e => { const o = e.target.closest('[data-pick]'); if (o) { e.preventDefault(); entPick(o.dataset.pick); } else if (e.target.closest('.el')) e.preventDefault(); });
  $('insp').addEventListener('keydown', e => {
    if (!ePick || e.target !== ePick.f) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); entMove(e.key === 'ArrowDown' ? 1 : -1); }
    else if (e.key === 'Enter') { e.preventDefault(); const x = ePick.L[ePick.a] || (ePick.L.length === 1 && ePick.L[0]); if (x) entPick(x.e); else entClose(); }
    else if (e.key === 'Escape') { e.preventDefault(); entClose(); }
  });
  $('bSave').addEventListener('click', save);
  $('bDiscard').addEventListener('click', () => { if (isNew) { AUTOS.length ? openAuto(AUTOS[0].id) : startNew(); } else openAuto(curId); });
  root.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); save(); } });
  $('yamlBox').addEventListener('toggle', out);
  $('bCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(YAML.dump(buildConfig(), {lineWidth: -1})); toast(t('toast.copied')); } catch (e) { toast(t('toast.copy_failed')); } });
  const dlg = $('dlg');
  $('bImport').addEventListener('click', () => { $('dIn').value = ''; $('dErr').textContent = ''; dlg.showModal(); });
  $('dCancel').addEventListener('click', () => dlg.close());
  $('dOk').addEventListener('click', () => {
    let y; try { y = YAML.load($('dIn').value); } catch (err) { $('dErr').textContent = t('err.yaml', err.reason, (err.mark?.line ?? 0) + 1); return; }
    if (!y || typeof y !== 'object') { $('dErr').textContent = t('err.no_content'); return; }
    const inp = y.use_blueprint ? y.use_blueprint.input : y.input || y;
    S = {alias: y.alias || S.alias, description: y.description ?? S.description, inputs: clone(inp || {})};
    dlg.close(); setDirty(true); all();
    const unk = Object.keys(S.inputs).filter(k => !KT[k]);
    toast(t('toast.imported', Object.keys(S.inputs).length) + (unk.length ? ' · ' + t('toast.unknown', unk.slice(0,3).join(', ')) : ''));
  });
  window.addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  const toast = m => { const t = $('toast'); t.textContent = m; t.classList.add('v'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('v'), 3200); };

  function applyStatic() {
    root.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    root.querySelectorAll('[data-i18n-aria]').forEach(n => n.setAttribute('aria-label', t(n.dataset.i18nAria)));
    $('lang').innerHTML = Object.entries(I18N).sort((a,b) => a[1]._name.localeCompare(b[1]._name)).map(([k,v]) => `<option value="${k}" ${k === LANG ? 'selected' : ''}>${esc(v._name)}</option>`).join('');
    $('dIn').placeholder = t('dlg.placeholder');
  }
  $('lang').addEventListener('change', e => {
    LANG = e.target.value; try { localStorage.setItem('nspee-lang', LANG); } catch (err) {}
    for (const k in dlCache) delete dlCache[k];
    applyStatic();
    if (MD) { buildSchema(MD); fillAutoSelect(); setDirty(dirty); all(); }
  });
  applyStatic();
  $('msg').textContent = t('msg.loading');
  let pend = false, lastStates = null;
  setInterval(() => { if (!$('app').hidden && (cur.view === 'home' || cur.sub === 'ss')) draw(); }, 30000);
  loadAll();
  loadSel();
  return {
    onHass() {
      const s = H().states; if (s === lastStates || pend || !S) return; lastStates = s; pend = true;
      setTimeout(() => { pend = false; if (live && !$('app').hidden) draw(); $('insp').querySelectorAll('ha-selector').forEach(e => { e.hass = H(); }); }, 1000);
    },
  };
}
