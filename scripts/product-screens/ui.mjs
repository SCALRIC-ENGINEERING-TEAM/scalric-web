const esc = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const PATHS = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  phone:
    'M6.5 3h3l1.5 5-2 1.5a12 12 0 0 0 5.500 5.500L16 13l5 1.500v3a3 3 0 0 1-3 3A15 15 0 0 1 3.5 6a3 3 0 0 1 3-3z',
  mic: 'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3',
  bell: 'M6 16V10a6 6 0 0 1 12 0v6l1.500 2h-15zM10 21h4',
  star: 'M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1.100 5.800L12 16.800l-5.300 2.800 1.100-5.800-4.300-4.100 5.900-.8z',
  pin: 'M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11zM12 12.200a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400z',
  send: 'M4 12l16-8-6 16-2.500-6.500z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20a7.500 7.500 0 0 1 15 0',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.500V12l3 2',
};

export const icon = (name, size = 14) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="${PATHS[name]}"/></svg>`;

export const pill = (text, tone = 'soft') => `<span class="pill ${tone}">${esc(text)}</span>`;

export const avatar = (name) =>
  `<span class="av">${esc(
    name
      .split(' ')
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase(),
  )}</span>`;

const text = (title, sub) =>
  `<span class="tx"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span>`;

export const rows = (items) =>
  `<div class="rows">${items
    .map(
      ([title, sub, tag, tone]) =>
        `<div class="row">${avatar(title)}${text(title, sub)}${tag ? pill(tag, tone) : ''}</div>`,
    )
    .join('')}</div>`;

export const stats = (items) =>
  `<div class="stats">${items
    .map(
      ([value, label, delta]) =>
        `<div class="stat"><b>${esc(value)}${delta ? `<em>${esc(delta)}</em>` : ''}</b><small>${esc(label)}</small></div>`,
    )
    .join('')}</div>`;

export const bars = (values, labels, height = 70) =>
  `<div class="bars" style="height:${height + 14}px">${values
    .map(
      (value, i) =>
        `<div><i style="height:${(value / Math.max(...values)) * height}px" class="${i === values.length - 1 ? 'hi' : ''}"></i><small>${esc(labels[i])}</small></div>`,
    )
    .join('')}</div>`;

export const checks = (items) =>
  `<div class="rows">${items
    .map(
      ([title, sub, state]) =>
        `<div class="row"><span class="box ${state}">${state === 'done' ? icon('check', 11) : state === 'warn' ? '!' : ''}</span>${text(title, sub)}</div>`,
    )
    .join('')}</div>`;

export const chat = (messages) =>
  `<div class="chat">${messages
    .map(([side, message]) => `<p class="${side}">${esc(message)}</p>`)
    .join('')}</div>`;

export const wave = (label) =>
  `<div class="wave"><span class="rec">${icon('mic', 12)}</span><span class="wv">${Array.from(
    { length: 30 },
    (_, i) => `<i style="height:${4 + Math.abs(Math.sin(i * 1.7) * 14)}px"></i>`,
  ).join('')}</span><small>${esc(label)}</small></div>`;

export const calendar = (days, events) =>
  `<div class="cal"><div class="days">${days.map((d) => `<small>${esc(d)}</small>`).join('')}</div><div class="grid" style="grid-template-columns:repeat(${days.length},1fr)">${events
    .map(
      ([col, row, span, title, sub, tone]) =>
        `<div class="ev ${tone || ''}" style="grid-column:${col};grid-row:${row}/span ${span}"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</div>`,
    )
    .join('')}</div></div>`;

export const table = (head, body, widths) =>
  `<div class="tbl">${[head, ...body]
    .map(
      (cells, i) =>
        `<div class="${i ? 'tr' : 'th'}" style="grid-template-columns:${widths}">${cells
          .map((cell) =>
            Array.isArray(cell)
              ? `<span>${pill(cell[0], cell[1])}</span>`
              : `<span>${esc(cell)}</span>`,
          )
          .join('')}</div>`,
    )
    .join('')}</div>`;

export const doc = (title, lines, footer = '') =>
  `<div class="doc"><b>${esc(title)}</b>${lines
    .map(([label, value]) => `<p><span>${esc(label)}</span><em>${esc(value)}</em></p>`)
    .join('')}${footer}</div>`;

export const note = (sections) =>
  `<div class="doc">${sections
    .map(([label, body]) => `<h4>${esc(label)}</h4><p class="para">${esc(body)}</p>`)
    .join('')}</div>`;

export const button = (label) => `<span class="btn">${esc(label)}</span>`;

export const split = (left, right, widths = '1fr 1fr') =>
  `<div class="split" style="grid-template-columns:${widths}"><div>${left}</div><div>${right}</div></div>`;

export const side = (title, body) => `<div class="card"><h4>${esc(title)}</h4>${body}</div>`;

export const toast = (name, title, sub) =>
  `<div class="toast"><span class="ti">${icon(name, 15)}</span>${text(title, sub)}</div>`;

export const kanban = (columns) =>
  `<div class="kan" style="grid-template-columns:repeat(${columns.length},1fr)">${columns
    .map(
      ([title, cards]) =>
        `<div><h4>${esc(title)} <i>${cards.length}</i></h4>${cards
          .map(
            ([name, sub]) => `<div class="kc"><b>${esc(name)}</b><small>${esc(sub)}</small></div>`,
          )
          .join('')}</div>`,
    )
    .join('')}</div>`;

export const steps = (items) =>
  `<div class="steps">${items
    .map(
      ([label, sub, state]) =>
        `<div class="${state}"><i>${state === 'done' ? icon('check', 11) : ''}</i><b>${esc(label)}</b><small>${esc(sub)}</small></div>`,
    )
    .join('')}</div>`;

export const progress = (items) =>
  `<div class="prog">${items
    .map(
      ([label, percent, value]) =>
        `<div><p><span>${esc(label)}</span><b>${esc(value ?? `${percent}%`)}</b></p><i><u style="width:${percent}%"></u></i></div>`,
    )
    .join('')}</div>`;

export const windowScreen = (title, tag, body, float = '') =>
  `<div class="win"><header><span class="logo"></span><b>${esc(title)}</b>${tag ? pill(tag, 'soft') : ''}</header><main>${body}</main></div>${float}`;

export const phoneScreen = (title, sub, body, left = '', right = '') =>
  `<div class="phone"><header><small>${esc(sub)}</small><b>${esc(title)}</b></header><main>${body}</main></div><div class="fl l">${left}</div><div class="fl r">${right}</div>`;

export const page = (cards) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=block" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:${384 * 4}px;display:grid;grid-template-columns:repeat(4,384px);font-family:Manrope,'Segoe UI',sans-serif;color:#14213d;-webkit-font-smoothing:antialiased}
.shot{position:relative;width:384px;height:240px;overflow:hidden;background:#f3f6fb;--c:#5b93f5;--d:#1155d9}
.win{position:absolute;left:18px;top:16px;width:348px;height:240px;background:#fff;border:1px solid #e3e9f3;border-radius:12px;box-shadow:0 10px 24px -18px rgba(20,33,61,.3);overflow:hidden}
.win header{display:flex;align-items:center;gap:8px;height:36px;padding:0 12px;border-bottom:1px solid #e8edf5}
.win header b{font-size:13px;font-weight:800;flex:1;white-space:nowrap;overflow:hidden}
.logo{width:16px;height:16px;border-radius:5px;background:linear-gradient(135deg,var(--c),var(--d))}
.win main{padding:9px 12px}
.pill{display:inline-block;white-space:nowrap;font-size:9.5px;font-weight:800;padding:3px 8px;border-radius:20px;background:color-mix(in srgb,var(--c) 18%,#fff);color:var(--d)}
.pill.solid{background:var(--d);color:#fff}.pill.warn{background:#fff1d6;color:#9a5b00}.pill.ok{background:#dcf7e9;color:#0c7a4b}.pill.bad{background:#ffe3e3;color:#b42323}.pill.grey{background:#eef1f6;color:#56627a}
.av{flex:none;width:25px;height:25px;border-radius:50%;display:grid;place-items:center;font-size:9.5px;font-weight:800;color:#fff;background:linear-gradient(135deg,var(--c),var(--d))}
.tx{flex:1;min-width:0;display:block}.tx b,.tx small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tx b{font-size:11.5px;font-weight:800;line-height:1.35}.tx small{font-size:9.5px;font-weight:600;color:#6b7890}
.rows{display:grid;gap:4px}.row{display:flex;align-items:center;gap:8px;padding:4px 8px;border-radius:9px;background:#f5f7fb}
.stats{display:flex;gap:7px;margin-bottom:7px}.stat{flex:1;border:1px solid #e8edf5;border-radius:10px;padding:6px 9px}.stat b{display:flex;align-items:baseline;gap:5px;font-size:17px;font-weight:800;line-height:1.3}.stat em{font-style:normal;font-size:9px;color:#0c7a4b}.stat small{display:block;font-size:9px;font-weight:700;color:#6b7890;white-space:nowrap}
.bars{display:flex;align-items:flex-end;gap:9px}.bars div{flex:1;text-align:center}.bars i{display:block;border-radius:5px 5px 2px 2px;background:color-mix(in srgb,var(--c) 52%,#fff)}.bars i.hi{background:var(--d)}.bars small{display:block;font-size:8.5px;font-weight:700;color:#6b7890;margin-top:3px}
.box{flex:none;width:18px;height:18px;border-radius:6px;display:grid;place-items:center;border:2px solid #cfd7e6;font-size:11px;font-weight:800}.box.done{background:var(--d);border-color:var(--d);color:#fff}.box.warn{background:#f59e0b;border-color:#f59e0b;color:#fff}
.chat{display:grid;gap:5px}.chat p{max-width:80%;font-size:10.5px;font-weight:600;line-height:1.4;padding:6px 10px;border-radius:12px;background:#eef1f7;justify-self:start;border-bottom-left-radius:4px}.chat p.me{justify-self:end;background:var(--d);color:#fff;border-radius:12px 12px 4px 12px}
.wave{display:flex;align-items:center;gap:8px;margin-bottom:8px;padding:5px 9px;border:1px solid #e3e9f2;border-radius:30px}.rec{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--d);color:#fff}.wv{flex:1;display:flex;align-items:center;gap:2.5px;height:20px}.wv i{width:3px;border-radius:3px;background:var(--c)}.wave small{font-size:9.5px;font-weight:800;color:var(--d)}
.days{display:flex;margin-bottom:5px}.days small{flex:1;text-align:center;font-size:9.5px;font-weight:800;color:#6b7890}
.cal .grid{display:grid;grid-template-rows:repeat(5,28px);gap:4px;background:repeating-linear-gradient(#e8edf5 0 1px,transparent 1px 32px)}
.ev{border-radius:7px;padding:4px 6px;overflow:hidden;background:color-mix(in srgb,var(--c) 24%,#fff);border-left:3px solid var(--d)}.ev b,.ev small{display:block;white-space:nowrap;overflow:hidden;font-size:9.5px;font-weight:800;line-height:1.3}.ev small{font-size:8.5px;font-weight:600;opacity:.75}.ev.solid{background:var(--d);color:#fff}.ev.open{background:#fff;border:1.5px dashed var(--c);color:var(--d)}
.tbl{display:grid}.th,.tr{display:grid;align-items:center;gap:6px;padding:0 4px}.th{font-size:8.5px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:#8592a8;padding-bottom:5px}.tr{height:28px;border-top:1px solid #edf1f7;font-size:10.5px;font-weight:700}.tr span,.th span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.doc{border:1px solid #e8edf5;border-radius:10px;padding:9px 11px}.doc>b{display:block;font-size:12px;font-weight:800;margin-bottom:4px}.doc p{display:flex;justify-content:space-between;gap:8px;font-size:10px;font-weight:600;padding:4px 0;border-top:1px solid #f0f3f8}.doc p em{font-style:normal;font-weight:800;white-space:nowrap}.doc p.para{display:block;border:0;line-height:1.45;padding:1px 0 6px;color:#33415f}
h4{font-size:9px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--d);margin-bottom:4px}h4 i{font-style:normal;color:#8592a8}
.btn{display:block;margin-top:7px;text-align:center;font-size:10.5px;font-weight:800;padding:7px 8px;border-radius:8px;background:var(--d);color:#fff;white-space:nowrap}
.split{display:grid;gap:9px}.split>div{min-width:0}.card{background:#f5f7fb;border-radius:10px;padding:8px 9px}.card .row{background:#fff}.card p.big{font-size:22px;font-weight:800;line-height:1.2}.card p.sm{font-size:9.5px;font-weight:600;color:#56627a;line-height:1.45}
.toast{display:flex;align-items:center;gap:8px;background:#fff;border-radius:12px;padding:8px 10px;box-shadow:0 14px 28px -12px rgba(20,33,61,.42);border:1px solid #edf1f7}.ti{flex:none;width:28px;height:28px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(135deg,var(--c),var(--d));color:#fff}
.win~.toast{position:absolute;right:10px;top:171px;width:205px}
.kan{display:grid;gap:7px}.kan>div{background:#f5f7fb;border-radius:10px;padding:7px 6px}.kc{background:#fff;border-radius:8px;padding:6px 7px;margin-top:5px;box-shadow:0 2px 6px -3px rgba(20,33,61,.25)}.kc b,.kc small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kc b{font-size:10px;font-weight:800}.kc small{font-size:8.5px;font-weight:600;color:#6b7890}
.steps{display:flex;margin-bottom:9px}.steps>div{flex:1;text-align:center;position:relative}.steps>div::before{content:'';position:absolute;top:9px;left:-50%;width:100%;height:2px;background:#dbe2ee}.steps>div:first-child::before{display:none}.steps i{position:relative;display:grid;place-items:center;width:20px;height:20px;margin:0 auto 4px;border-radius:50%;background:#fff;border:2px solid #cfd7e6;color:#fff}.steps .done i,.steps .done::before{background:var(--d);border-color:var(--d)}.steps .now::before{background:var(--d)}.steps .now i{border:5px solid var(--d)}.steps b{display:block;font-size:9.5px;font-weight:800}.steps small{display:block;font-size:8.5px;font-weight:600;color:#6b7890}
.prog{display:grid;gap:7px}.prog p{display:flex;justify-content:space-between;font-size:10px;font-weight:700;margin-bottom:3px}.prog p b{font-weight:800}.prog i{display:block;height:6px;border-radius:6px;background:#e9eef6}.prog u{display:block;height:6px;border-radius:6px;background:linear-gradient(90deg,var(--c),var(--d))}
.phone{position:absolute;left:117px;top:10px;width:150px;height:260px;background:#fff;border:4px solid #14213d;border-radius:24px;overflow:hidden;box-shadow:0 18px 34px -14px rgba(20,33,61,.45)}
.phone header{padding:11px 11px 9px;background:linear-gradient(135deg,var(--c),var(--d));color:#fff}.phone header small{display:block;font-size:8.5px;font-weight:700;opacity:.9}.phone header b{display:block;font-size:12.5px;font-weight:800;white-space:nowrap}
.phone main{padding:8px}.phone .row{padding:5px 6px;gap:6px}.phone .av{width:22px;height:22px;font-size:8.5px}.phone .tx b{font-size:10px}.phone .tx small{font-size:8.5px}.phone .pill{font-size:8.5px;padding:2px 6px}.phone .btn{font-size:9.5px;padding:6px}
.fl{position:absolute;display:grid;gap:8px;width:116px}.fl.l{left:8px;top:48px}.fl.r{right:8px;top:92px}
.fl .toast{padding:7px;gap:6px}.fl .ti{width:23px;height:23px;border-radius:7px}.fl .tx b{font-size:9.5px}.fl .tx small{font-size:8px}
.map{position:relative;height:150px;border-radius:10px;overflow:hidden;background:#eef2f6}.map svg{position:absolute;inset:0}
.photos{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px}.photos svg{display:block;width:100%;height:52px;border-radius:8px}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.tile{border-radius:9px;padding:7px 8px;background:#f5f7fb;border:1.5px solid transparent}.tile b,.tile small{display:block;white-space:nowrap}.tile b{font-size:11px;font-weight:800}.tile small{font-size:8.5px;font-weight:700;color:#6b7890}.tile.on{background:color-mix(in srgb,var(--c) 20%,#fff);border-color:var(--d)}.tile.solid{background:var(--d);color:#fff}.tile.solid small{color:#fff;opacity:.85}
.stamps{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:2px 0 6px}.stamps i{aspect-ratio:1;border-radius:50%;border:1.5px dashed var(--c);display:grid;place-items:center;color:#fff}.stamps i.on{border:0;background:var(--d)}
.gap{margin-top:8px}
</style></head><body>${cards.map((body) => `<section class="shot">${body}</section>`).join('')}</body></html>`;
