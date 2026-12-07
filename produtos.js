'use strict';
(function () {
  const app = document.getElementById('app');
  const FOTOS = 'https://cdn.awsli.com.br/800x800/459/459712/produto/'; // fotos da própria loja
  const SPEAKER = 'M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z';
  const PAUSE = 'M6 5h4v14H6zM14 5h4v14h-4z';

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === false || v == null) continue;
      if (k === 'class') el.className = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(kid));
    return el;
  }
  function icon(d) {
    const ns = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(ns, 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'currentColor'); s.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); s.append(p);
    return s;
  }

  // um áudio por vez, nunca automático
  let current = null;
  function stop() { if (current) { current.audio.pause(); current.audio.currentTime = 0; current.set(false); current = null; } }
  function voz(url, aria) {
    if (!url) return null;
    const audio = new Audio(); audio.preload = 'none'; audio.src = url;
    const ico = h('span'); const lbl = h('span');
    const btn = h('button', { class: 'mini', type: 'button', 'aria-label': aria }, ico, lbl);
    const set = (on) => { ico.replaceChildren(icon(on ? PAUSE : SPEAKER)); lbl.textContent = on ? 'Parar' : 'Ouvir'; btn.classList.toggle('on', on); };
    set(false);
    const self = { audio, set };
    btn.addEventListener('click', () => {
      if (current === self) { stop(); return; }
      stop(); current = self;
      audio.play().then(() => set(true)).catch(() => set(false));
    });
    audio.addEventListener('ended', () => { set(false); if (current === self) current = null; });
    return btn;
  }

  const root = document.documentElement;
  let fs = 0;
  try { fs = Number(localStorage.getItem('jgc-fs')) || 0; } catch { /* sem armazenamento */ }
  const fsBtn = document.getElementById('fontsize');
  function applyFs() {
    root.classList.remove('fs-1', 'fs-2');
    if (fs) root.classList.add('fs-' + fs);
    fsBtn.textContent = ['A+ Letras', 'A++ Letras', 'A Letras'][fs];
  }
  fsBtn.addEventListener('click', () => { fs = (fs + 1) % 3; try { localStorage.setItem('jgc-fs', fs); } catch { /* ok */ } applyFs(); });
  applyFs();
  const back = document.getElementById('back');
  back.addEventListener('click', () => { location.hash = '#/'; });

  const guide = (imgs, title, text, extra) => h('div', { class: 'guide ' + (extra || '') },
    imgs.length > 1
      ? h('div', { class: 'crew', 'aria-hidden': 'true' }, imgs.map((n) => h('img', { src: `p-${n}.png`, alt: '', height: 120 })))
      : h('img', { src: `p-${imgs[0]}.png`, alt: '', width: 120, height: 240 }),
    h('div', { class: 'bubble' }, h('h1', null, title), text ? h('p', null, text) : null));

  // ícones de linha por grupo (mesmo estilo do portal de benefícios)
  const ICONES = {
    azeite: '<path d="M10 2h4v4l2 3.5V21a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9.5L10 6z"/><path d="M8 13h8M8 17h8"/>', // garrafa
    avocado: '<path d="M4 11h16l-1.8 9H5.8z"/><path d="M8 11l3-7M16 11l-3-7M9 14.5v2M15 14.5v2M12 14.5v2"/>', // cesta de frutas
    polpa: '<path d="M7 3h10M7.5 6h9M8 6c-2 1.5-3 3-3 5v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8c0-2-1-3.5-3-5"/><path d="M5 13h14"/>', // pote
    guacamole: '<path d="M3 11h18a9 8 0 0 1-18 0z"/><path d="M8 20.5h8"/><path d="M9 11L13 4l4 7"/>', // tigela com nacho
    kits: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8C10 8 8 7 8 5.5S9.5 3 12 8zM12 8c2 0 4-1 4-2.5S14.5 3 12 8z"/>', // presente
    cuidados: '<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>', // gota
  };
  function glyph(id) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'gl'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = ICONES[id] || ICONES.kits; // desenhos fixos do código
    return s;
  }

  let data;
  function card(p) {
    const img = h('img', { src: FOTOS + p.foto, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' });
    const pic = h('div', { class: 'pic foto' }, img);
    img.addEventListener('error', () => pic.remove());
    return h('article', { class: 'card', 'aria-label': p.nome }, pic,
      h('div', { class: 'body' },
        h('div', { class: 'titlerow' }, h('h3', null, p.nome), voz(p.voice, `Ouvir sobre ${p.nome}`)),
        h('p', null, p.texto),
        p.preco ? h('div', { class: 'preco' }, h('span', null, 'Preço colaborador'), h('b', null, p.preco)) : null));
  }

  // tabela de preços e passo a passo da compra com desconto
  function viewDesconto(d) {
    const head = guide(['posso-ajudar'], d.titulo, d.texto);
    const precos = h('div', { class: 'precos' }, d.precos.map((x) => h('section', { class: 'card' }, h('div', { class: 'body' },
      h('h3', null, x.produto),
      h('dl', null, x.linhas.map(([item, valor]) => h('div', null, h('dt', null, item), h('dd', null, valor))))))));
    const passos = h('ol', { class: 'guia-steps' }, d.passos.map((s, i) => h('li', { class: 'card' }, h('div', { class: 'body' },
      h('div', { class: 'guia-t' }, h('span', { class: 'guia-n', 'aria-hidden': 'true' }, String(i + 1)), h('h3', null, s.titulo)),
      h('p', null, s.texto),
      s.locais ? h('ul', null, s.locais.map((l) => h('li', null, l))) : null,
      s.whatsapp ? h('a', { class: 'btn', href: `https://wa.me/${s.whatsapp}`, target: '_blank', rel: 'noopener' }, 'Chamar no WhatsApp') : null))));
    app.replaceChildren(head, h('h2', { class: 'sec' }, 'Preços para colaboradores'), precos, h('h2', { class: 'sec' }, 'Como comprar'), passos);
  }

  function render() {
    stop();
    const g = data.grupos.find((x) => location.hash === `#/g/${x.id}`);
    const desc = location.hash === '#/desconto';
    back.hidden = !g && !desc;
    if (desc) {
      viewDesconto(data.desconto);
    } else if (g) {
      const head = guide([g.personagem], g.nome, '');
      const b = voz(g.voice, `Ouvir o nome do grupo: ${g.nome}`); if (b) head.append(b);
      app.replaceChildren(head, h('div', { class: 'list' }, g.produtos.map(card)));
    } else {
      const hero = guide(['campo-infraestrutura', 'administrativo', 'coordenador', 'fabrica', 'packing'], data.titulo, data.intro, 'hero');
      const b = voz(data.voice, 'Ouvir a explicação'); if (b) hero.append(b);
      hero.append(h('span', { class: 'enfeite folha', 'aria-hidden': 'true' }), h('span', { class: 'enfeite meio', 'aria-hidden': 'true' }));
      const banner = h('a', { class: 'faixa', href: '#/desconto' }, h('b', null, 'Colaborador tem desconto!'), h('span', null, 'Ver preços e como comprar →'));
      app.replaceChildren(hero, banner, h('div', { class: 'cat-grid', role: 'list' }, data.grupos.map((x) =>
        h('div', { class: 'tilewrap', role: 'listitem' },
          h('a', { class: 'tile', href: `#/g/${x.id}` },
            h('span', { class: 'ico', 'aria-hidden': 'true' }, glyph(x.id)),
            h('span', { class: 'tname' }, x.nome),
            h('span', { class: 'tfoot' }, h('span', { class: 'badge' }, `${x.produtos.length} ${x.produtos.length === 1 ? 'produto' : 'produtos'}`))),
          voz(x.voice, `Ouvir o nome do grupo: ${x.nome}`)))));
    }
    window.scrollTo(0, 0);
  }

  // window.PRODUTOS só existe na prévia aberta direto do computador
  (window.PRODUTOS ? Promise.resolve(window.PRODUTOS) : fetch('produtos.json', { cache: 'no-cache' }).then((r) => r.json()))
    .then((d) => { data = d; window.addEventListener('hashchange', render); render(); })
    .catch(() => app.replaceChildren(h('div', { class: 'error', role: 'alert' }, 'Não foi possível carregar os produtos.')));
})();
