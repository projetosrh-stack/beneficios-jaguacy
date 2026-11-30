'use strict';
// Portal da Política de Reembolso e Uso do Cartão Corporativo (rev. 00).
// Textos simples escritos a partir do documento oficial; o texto oficial aparece em "Texto oficial".
// Para mudar algum texto, edite a lista SECOES abaixo e publique os arquivos de novo.
(function () {
  const app = document.getElementById('app');
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === false || v == null) continue;
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(kid));
    return el;
  }
  const GLYPHS = {
    rules: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    advance: '<rect x="2" y="6" width="20" height="13" rx="2.5"/><circle cx="12" cy="12.5" r="3"/><path d="M6 6V4h12v2"/>',
    food: '<path d="M7 3v7M4.5 3v5a2.5 2.5 0 0 0 5 0V3"/><path d="M7 10v11"/><path d="M17 21V3c-2.2 1.6-3 4-3 7h3"/>',
    transport: '<rect x="4" y="4" width="16" height="13" rx="2.5"/><path d="M4 11h16M7 17v3M17 17v3M8 14h.01M16 14h.01"/>',
    car: '<path d="M5 16H3v-3l2-5h14l2 5v3h-2"/><path d="M3 13h18"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>',
    people: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.5-6 6-6s6 2.5 6 6"/><path d="M15.5 14.2c3 0 5.5 1.6 5.5 4.8"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.6 2.6L16 9.5"/>',
    alert: '<path d="M12 3L2 20h20z"/><path d="M12 10v5M12 17.5v.01"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
  };
  function glyph(name, cls) {
    const s = document.createElementNS(SVG_NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false');
    s.setAttribute('class', 'gl' + (cls ? ' ' + cls : ''));
    s.innerHTML = GLYPHS[name];
    return s;
  }
  const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  // ---------- conteúdo (fiel à política; linguagem simplificada) ----------
  const RESUMO = [
    ['R$ 50,00', 'limite de refeição por pessoa, com nota fiscal'],
    ['R$ 1,00 por km', 'com carro próprio, com foto do hodômetro'],
    ['5 dias úteis', 'de antecedência para pedir adiantamento'],
    ['10 dias', 'para devolver o que sobrou do adiantamento'],
    ['2 dias', 'de aviso ao financeiro para usar o cartão'],
  ];

  const SECOES = [
    {
      id: 'regras', icon: 'rules', char: 'coordenador', titulo: 'Regras gerais', sub: 'Para que serve e para quem vale',
      pontos: [
        ['check', 'A política explica como pedir o reembolso de despesas feitas em nome da Avocado Jaguacy.'],
        ['check', 'Vale para todos os colaboradores da Avocado Jaguacy Agroindústria Ltda.'],
        ['check', 'A empresa prefere o reembolso com prestação de contas. O adiantamento só deve ser pedido quando for necessário.'],
        ['check', 'Cada colaborador é responsável pelo controle das suas despesas. Quem aprova a prestação de contas é o diretor.'],
      ],
      oficial: '1. OBJETIVO\nO principal objetivo dessa política é estabelecer diretrizes e procedimentos para padronizar o processo e as regras de reembolso de despesas feitas em nome da AVOCADO JAGUACY AGROINDUSTRIA LTDA.\n\n2. ALCANCE\nEssa política é feita para todos os colaboradores da AVOCADO JAGUACY AGROINDUSTRIA LTDA.\n\n3. DIRETRIZES\n3.1 A empresa deverá priorizar a prática do reembolso de despesas através da prestação de contas, em detrimento ao adiantamento de despesas, o qual somente deverá ser requisitado em casos de necessidade.\n3.2 O controle eficaz das despesas deverá ser da responsabilidade de cada colaborador, cabendo ao diretor a responsabilidade pela aprovação da prestação de contas de despesas reembolsáveis pela empresa.',
    },
    {
      id: 'adiantamento', icon: 'advance', char: 'administrativo', titulo: 'Adiantamento', sub: 'Dinheiro antes da despesa',
      pontos: [
        ['check', 'Você pede o adiantamento e o seu gestor aprova, com 5 dias úteis de antecedência da data em que vai usar.'],
        ['check', 'O valor é depositado em conta corrente.'],
        ['alert', 'Não pode ser depositado em conta salário.'],
        ['check', 'Sobrou dinheiro? Devolva em até 10 dias depois de receber, com depósito na conta da empresa que pagou o adiantamento.'],
        ['check', 'Envie o comprovante do depósito ao financeiro.'],
      ],
      oficial: '4. ADIANTAMENTOS\n4.1. Todo adiantamento de despesa deverá ser solicitado pelo colaborador e aprovado pelo gestor no prazo de 05 dias úteis antes da data prevista de utilização. O valor será depositado em conta corrente. Obs.: Adiantamentos de despesas não podem ser depositados em conta salário.\n4.2. O saldo de adiantamento não utilizado deve ser devolvido no prazo de 10 dias após recebimento do mesmo, através de depósito na conta bancária da AVOCADO JAGUACY AGROINDUSTRIA LTDA, que o concedeu. O colaborador deve enviar o comprovante do depósito ao financeiro para fins de identificação e baixa na conta corrente do mesmo.',
    },
    {
      id: 'refeicao', icon: 'food', char: 'fabrica', titulo: 'Refeição', sub: 'Até R$ 50,00 por pessoa',
      pontos: [
        ['check', 'É reembolsada a refeição em viagens e em encontros de relacionamento com clientes e fornecedores.'],
        ['check', 'Limite: R$ 50,00 por pessoa, com nota fiscal (NF) que mostre a descrição dos gastos.'],
        ['alert', 'Passar do limite só com aprovação do diretor responsável.'],
        ['check', 'A empresa tem uma lista de estabelecimentos em Bauru que emitem nota fiscal eletrônica (DANFE). Se precisar, consulte o setor administrativo.'],
      ],
      oficial: '5.1 Refeição\na. Serão reembolsáveis despesas de refeição em viagens, relacionamentos, com clientes e fornecedores.\nb. O valor limite para reembolso de refeição é de R$ 50,00 (cinquenta reais) por pessoa mediante apresentação de NF com a descrição dos custos. O limite só poderá ser excedido com aprovação do diretor responsável.\nc. A AVOCADO JAGUACY AGROINDUSTRIA LTDA possui uma lista de estabelecimentos quem emitem DANFE em Bauru, se necessário consultar com o setor administrativo.',
    },
    {
      id: 'transporte', icon: 'transport', char: 'encarregado-de-pessoal', titulo: 'Transporte', sub: 'Carro alugado, passagens, Uber e táxi',
      pontos: [
        ['alert', 'Aluguel de veículo, passagem aérea, passagem rodoviária, Uber e táxi só são reembolsados com autorização do diretor responsável.'],
      ],
      oficial: '5.2 Transporte\nAluguéis de veículos, passagem aérea, passagem rodoviária, uber e taxi só serão reembolsados com autorização do diretor responsável.',
    },
    {
      id: 'quilometragem', icon: 'car', char: 'campo-infraestrutura', titulo: 'Carro próprio (km)', sub: 'R$ 1,00 por km rodado',
      pontos: [
        ['check', 'Usou o seu próprio carro em atividades da empresa? Você recebe R$ 1,00 por km rodado.'],
        ['check', 'Tire uma foto do hodômetro (o marcador de km) no início e outra no final.'],
        ['check', 'Pedágio também é reembolsado, com o comprovante.'],
        ['alert', 'A empresa não se responsabiliza por danos ou multas no veículo durante o uso.'],
      ],
      oficial: '5.3 Quilometragem\na. Caso o profissional utilize o próprio veículo para atividades da empresa, será reembolsado R$ 1,00 por KM rodado, mediante foto inicial e final do hodômetro.\nb. Se houver despesas com pedágio, será reembolsado mediante comprovante.\nc. A AVOCADO JAGUACY AGROINDUSTRIA LTDA, não se responsabiliza por danos ou multas ocorridas com o veículo durante sua utilização.',
    },
    {
      id: 'acompanhantes', icon: 'people', char: 'modelo-de-gestao', titulo: 'Refeição com clientes', sub: 'Quantos funcionários podem ir',
      pontos: [
        ['check', 'Em refeições com clientes e fornecedores, o cartão corporativo ou o reembolso valem para até dois funcionários.'],
        ['check', 'Esses funcionários precisam estar ligados à atividade.'],
      ],
      oficial: '6. ACOMPANHANTES PARA REFEIÇÕES (RELACIONAMENTO/CLIENTES/FORNECEDORES)\nSó será permitido o uso do cartão corporativo ou reembolso de despesas para até dois funcionários que estejam relacionados as atividades.',
    },
    {
      id: 'cartao', icon: 'card', char: 'oficina', titulo: 'Cartão corporativo', sub: 'Como usar o cartão da empresa',
      pontos: [
        ['check', 'Avise o financeiro com 2 dias de antecedência que vai precisar do cartão.'],
        ['alert', 'Use somente em lugares que emitem nota fiscal eletrônica (DANFE).'],
        ['check', 'Depois de usar, entregue o cartão ao financeiro junto com as notas fiscais.'],
      ],
      oficial: '7. USO DO CARTÃO CORPORATIVO\n7.1. Deverá ser usado somente em estabelecimentos que emitam Nota Fiscal Eletrônica (DANFE).\n7.2 Após o uso, deverá ser entregue ao financeiro juntamente com as Notas Fiscais.\n7.3 Informar ao financeiro com 2 dias de antecedência a necessidade do uso.',
    },
    {
      id: 'nao', icon: 'ban', char: 'coordenador', titulo: 'O que não é reembolsado', sub: 'Exemplos', nao: true,
      pontos: [
        ['ban', 'Multas de trânsito.'],
        ['ban', 'Lavagem e conserto de veículos.'],
        ['ban', 'Recarga de celular.'],
        ['ban', 'Compra de objetos de uso pessoal.'],
      ],
      oficial: '8. DESPESAS NÃO REEMBOLSAVEIS (EXEMPLOS)\nMultas de trânsitos, lavagem e reparo de veículos, recarga de celular e aquisição de objetos de uso pessoal.',
    },
  ];

  // ---------- tamanho da letra ----------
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
  const backBtn = document.getElementById('back');
  backBtn.addEventListener('click', () => { location.hash = '#/'; });

  // ---------- componentes ----------
  function guide(img, title, text, tag = 'h2', extra = '') {
    return h('div', { class: 'guide ' + extra },
      Array.isArray(img)
        ? h('div', { class: 'crew', 'aria-hidden': 'true' }, img.map((n) => h('img', { src: `p-${n}.png`, alt: '', height: 120 })))
        : h('img', { src: `p-${img}.png`, alt: '', width: 120, height: 240 }),
      h('div', { class: 'bubble' }, h(tag, null, title), text ? h('p', null, text) : null));
  }

  function secCard(s) {
    return h('article', { class: 'card' + (s.nao ? ' nao' : ''), 'aria-label': s.titulo },
      h('div', { class: 'body' },
        h('div', null, h('div', { class: 'cat-tag' }, glyph(s.icon), s.sub), h('h3', null, s.titulo)),
        h('ul', { class: 'facts' }, s.pontos.map(([ic, t]) => h('li', null, h('span', { class: 'fi' }, glyph(ic)), h('span', null, t)))),
        h('details', { class: 'more' }, h('summary', null, glyph('plus'), 'Texto oficial da política'), h('p', null, s.oficial))));
  }

  // ---------- telas ----------
  function viewHome() {
    backBtn.hidden = true;
    document.title = 'Reembolso e Cartão Corporativo · Jaguacy';
    const input = h('input', { type: 'search', placeholder: 'Procurar: refeição, km, cartão, multa…', autocomplete: 'off', 'aria-label': 'Procurar na política' });
    const results = h('div');
    function render() {
      const term = norm(input.value.trim());
      if (!term) {
        results.replaceChildren(h('div', { class: 'cat-grid', role: 'list' }, SECOES.map((s) =>
          h('div', { class: 'tilewrap', role: 'listitem' },
            h('a', { class: 'tile', href: `#/s/${s.id}` },
              h('span', { class: 'ico' }, glyph(s.icon)), h('span', { class: 'tname' }, s.titulo), h('span', { class: 'tsub' }, s.sub),
              h('span', { class: 'tfoot' }, h('span', { class: 'go', 'aria-hidden': 'true' }, glyph('arrow'))))))),
          h('p', { class: 'rodape' }, h('a', { href: '#/tudo' }, 'Ver a política inteira em uma página')));
        return;
      }
      const found = SECOES.filter((s) => norm([s.titulo, s.sub, ...s.pontos.map((p) => p[1]), s.oficial].join(' ')).includes(term));
      results.replaceChildren(found.length ? h('div', { class: 'list one' }, found.map(secCard))
        : h('div', { class: 'empty' }, guide('posso-ajudar', 'Não achei nada com essa palavra', 'Tente outra palavra ou escolha um assunto.')));
    }
    input.addEventListener('input', render);
    app.replaceChildren(
      guide(['coordenador', 'fabrica', 'administrativo', 'packing'], 'Reembolso e Cartão Corporativo', 'O que a empresa paga de volta e como usar o cartão, em poucas palavras.', 'h1', 'hero'),
      h('section', { class: 'resumo', 'aria-label': 'Resumo rápido' }, h('h2', null, 'Resumo rápido'),
        h('div', { class: 'nums' }, RESUMO.map(([n, t]) => h('div', { class: 'num' }, h('b', null, n), h('span', null, t))))),
      h('div', { class: 'searchbar' }, input), results);
    render();
  }

  function viewSecao(id) {
    const s = SECOES.find((x) => x.id === id);
    if (!s) { location.hash = '#/'; return; }
    backBtn.hidden = false;
    document.title = `${s.titulo} · Reembolso Jaguacy`;
    const i = SECOES.indexOf(s);
    const next = SECOES[i + 1];
    app.replaceChildren(guide(s.char, s.titulo, s.sub), h('div', { class: 'list one' }, secCard(s)),
      next ? h('p', { class: 'rodape' }, 'Próximo assunto: ', h('a', { href: `#/s/${next.id}` }, next.titulo)) : h('p', { class: 'rodape' }, h('a', { href: '#/' }, 'Voltar ao início')));
  }

  function viewTudo() {
    backBtn.hidden = false;
    document.title = 'Política completa · Reembolso Jaguacy';
    app.replaceChildren(guide('posso-ajudar', 'Política de Reembolso e Uso do Cartão Corporativo', 'Todos os assuntos em uma página.'),
      h('div', { class: 'list one' }, SECOES.map(secCard)));
  }

  function route() {
    const hash = decodeURIComponent(location.hash.replace(/^#/, '') || '/');
    const m = /^\/s\/([\w-]+)$/.exec(hash);
    if (m) viewSecao(m[1]);
    else if (hash === '/tudo') viewTudo();
    else viewHome();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);
  route();
})();
