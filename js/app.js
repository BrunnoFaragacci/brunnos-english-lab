/* Brunno's English Lab — navegação, exercícios e progresso (salvo no navegador). */
(function () {
  'use strict';

  const TEMAS = window.BEL_TEMAS || [];
  const CHAVE = 'bel-progresso';
  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const conteudo = $('#conteudo');

  /* ---------------- progresso ---------------- */
  const padrao = () => ({ xp: 0, ultimoDia: null, sequencia: 0, acertos: {}, erros: {}, respondidas: 0, certas: 0, tamanhoSessao: 10, ultimoTema: null, nivel: 'medio' });
  const NIVEIS = {
    facil: { nome: 'Easy', desc: 'Mostra a fórmula e as partes da frase', xp: 5 },
    medio: { nome: 'Medium', desc: 'Sem dicas', xp: 10 },
    dificil: { nome: 'Hard', desc: 'Sem dicas; lacunas digitadas', xp: 15 }
  };
  let P;
  try { P = Object.assign(padrao(), JSON.parse(localStorage.getItem(CHAVE)) || {}); } catch (e) { P = padrao(); }
  if (!NIVEIS[P.nivel]) P.nivel = 'medio';
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(P)); } catch (e) { /* modo privado */ } };

  const hoje = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const ontem = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const sequenciaAtual = () => (P.ultimoDia === hoje() || P.ultimoDia === ontem()) ? P.sequencia : 0;
  function marcarDia() {
    const h = hoje();
    if (P.ultimoDia === h) return;
    P.sequencia = P.ultimoDia === ontem() ? P.sequencia + 1 : 1;
    P.ultimoDia = h;
  }
  function atualizarTopo() {
    $('#st-dias').textContent = sequenciaAtual();
    $('#st-xp').textContent = P.xp.toLocaleString('en-US');
  }

  const porId = id => TEMAS.find(t => t.id === id);
  const todosExercicios = () => TEMAS.flatMap(t => t.exercicios.map(e => Object.assign({ tema: t.id }, e)));
  const pctTema = t => Math.round(100 * t.exercicios.filter(e => P.acertos[e.id]).length / Math.max(1, t.exercicios.length));
  const qtdErros = () => todosExercicios().filter(e => P.erros[e.id]).length;

  /* ---------------- utilidades ---------------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const embaralhar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const comLacuna = (frase, preenchida) => esc(frase).replace('___', `<span class="lacuna">${preenchida ? esc(preenchida) : '&nbsp;&nbsp;&nbsp;'}</span>`);

  // Compara respostas ignorando maiúsculas, pontuação e contrações (doesn't = does not).
  function normalizar(s) {
    s = String(s).toLowerCase().replace(/[’‘`´]/g, "'");
    const trocas = [
      [/\bcan't\b/g, 'cannot'], [/\bcan not\b/g, 'cannot'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'],
      [/\b(\w+)n't\b/g, '$1 not'], [/\b(\w+)'ve\b/g, '$1 have'], [/\bi'm\b/g, 'i am'],
      [/\b(he|she|it|that|what|who|there)'s\b/g, '$1 is'], [/\b(you|we|they)'re\b/g, '$1 are'],
      [/\b(\w+)'ll\b/g, '$1 will'], [/\b(\w+)'d\b/g, '$1 would']
    ];
    trocas.forEach(([re, sub]) => { s = s.replace(re, sub); });
    return s.replace(/[.,!?;:"()]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  const confere = (dada, aceitas) => [].concat(aceitas).some(a => normalizar(a) === normalizar(dada));

  /* ---------------- menu ---------------- */
  const ICONES = {
    dashboard: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    lessons: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    practice: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'
  };
  const ITENS = [['dashboard', 'Dashboard'], ['lessons', 'Lessons'], ['practice', 'Practice'], ['profile', 'Profile'], ['settings', 'Settings']];
  $('#menu').innerHTML = ITENS.map(([id, nome]) =>
    `<a href="#/${id}" data-id="${id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONES[id]}</svg><span>${nome}</span></a>`).join('');

  /* ---------------- seletor de nível ---------------- */
  const seletorNivel = () => `
    <div class="niveis" role="radiogroup" aria-label="Nível">
      ${Object.entries(NIVEIS).map(([id, n]) => `
        <button class="nivel ${id} ${P.nivel === id ? 'ativo' : ''}" role="radio" aria-checked="${P.nivel === id}" data-nivel="${id}">
          <img class="ico" src="imagens/icones/${id}.webp" alt=""><b>${n.nome}</b><span>${n.desc} · ${n.xp} XP</span>
        </button>`).join('')}
    </div>`;
  // Um único ouvinte para todos os seletores da página.
  document.addEventListener('click', ev => {
    const b = ev.target.closest('.nivel[data-nivel]');
    if (!b) return;
    P.nivel = b.dataset.nivel; salvar();
    document.querySelectorAll('.nivel[data-nivel]').forEach(x => {
      const on = x.dataset.nivel === P.nivel; x.classList.toggle('ativo', on); x.setAttribute('aria-checked', on);
    });
  });

  /* ---------------- páginas ---------------- */
  // Ícones desenhados (imagens/icones/<nome>.webp).
  const ico = (nome, cls = '') => `<img class="ico ${cls}" src="imagens/icones/${nome}.webp" alt="" loading="lazy">`;

  function cartaoTema(t, destino) {
    const pct = pctTema(t);
    return `
      <div class="cartao tema">
        <div class="tema-topo">
          ${ico(t.icone, 'tema-ico')}
          <h3>${esc(t.titulo)}</h3>
        </div>
        <div class="progresso">Progress: ${pct}% <div class="barra"><i style="width:${pct}%"></i></div></div>
        <p>${esc(t.resumo)}</p>
        <div class="acoes">
          ${destino === 'licao'
            ? `<a class="btn pequeno" href="#/lessons/${t.id}">Ver lição</a><a class="btn claro pequeno" href="#/practice/${t.id}">Praticar</a>`
            : `<a class="btn pequeno" href="#/practice/${t.id}">Praticar</a><a class="btn claro pequeno" href="#/lessons/${t.id}">Ver lição</a>`}
        </div>
      </div>`;
  }
  const cartaoBloqueado = `
    <div class="cartao bloqueado">
      ${ico('proximo', 'cadeado')}
      <div><h3>Próxima aula</h3><div>O tema da sua próxima aula entra aqui.</div></div>
    </div>`;

  function paginaDashboard() {
    const ultimo = porId(P.ultimoTema);
    const erros = qtdErros();
    conteudo.innerHTML = `
      <div class="pagina">
        <div class="cartao boasvindas">
          <div>
            <h1>${ultimo ? 'Back to the lab, Brunno.' : 'Let\'s start, Brunno.'}</h1>
            <p>${ultimo ? (() => {
              const falta = ultimo.exercicios.filter(e => !P.acertos[e.id]).length;
              return `Você parou em <b>${esc(ultimo.titulo)}</b>. ${falta ? `Faltam ${falta} exercício(s) para fechar o tema.` : 'Tema completo; vale revisar no Hard.'}`;
            })() : `${TEMAS.length} aulas no laboratório até agora. Escolha por onde começar.`}</p>
          </div>
          <div class="acoes" style="display:flex;gap:10px;flex-wrap:wrap">
            ${ultimo ? `<a class="btn laranja" href="#/practice/${ultimo.id}">Continuar</a>` : ''}
            <a class="btn ${ultimo ? 'claro' : 'laranja'}" href="#/practice/mix">Treino misto</a>
            ${erros ? `<a class="btn claro" href="#/practice/review">Revisar erros (${erros})</a>` : ''}
          </div>
        </div>
        <h2 class="secao">Level</h2>
        ${seletorNivel()}
        <h2 class="secao">Continue Learning</h2>
        <div class="grade">${TEMAS.map(t => cartaoTema(t, 'pratica')).join('')}</div>
        ${cartaoBloqueado}
      </div>`;
  }

  function paginaLicoes(id) {
    const t = porId(id);
    if (t) {
      conteudo.innerHTML = `
        <div class="pagina">
          <div><a class="btn claro pequeno" href="#/lessons">← Lessons</a></div>
          <h1 class="titulo-ico">${ico(t.icone)} ${esc(t.titulo)}</h1>
          <div class="cartao ficha">${t.licao}</div>
          <div><a class="btn laranja" href="#/practice/${t.id}">Praticar este tema</a></div>
        </div>`;
      return;
    }
    conteudo.innerHTML = `
      <div class="pagina">
        <h1>Lessons</h1>
        <p class="sub">Os quadros das aulas, para consultar as regras.</p>
        <div class="grade">${TEMAS.map(t => cartaoTema(t, 'licao')).join('')}</div>
      </div>`;
  }

  function paginaPratica() {
    const erros = qtdErros();
    conteudo.innerHTML = `
      <div class="pagina">
        <h1>Practice</h1>
        <p class="sub">Sessões de ${P.tamanhoSessao} exercícios. Os que você ainda não acertou aparecem primeiro.</p>
        <h2 class="secao">Level</h2>
        ${seletorNivel()}
        <h2 class="secao">Temas</h2>
        <div class="grade">
          ${TEMAS.map(t => cartaoTema(t, 'pratica')).join('')}
          <div class="cartao tema">
            <div class="tema-topo">${ico('misto', 'tema-ico')}<h3>Treino misto</h3></div>
            <p>Exercícios de todos os temas, misturados.</p>
            <div class="acoes"><a class="btn pequeno" href="#/practice/mix">Começar</a></div>
          </div>
          <div class="cartao tema">
            <div class="tema-topo">${ico('revisao', 'tema-ico')}<h3>Revisar erros</h3></div>
            <p>${erros ? `${erros} exercício(s) que você errou e ainda não acertou.` : 'Nenhum erro pendente. Muito bem!'}</p>
            <div class="acoes">${erros ? '<a class="btn pequeno" href="#/practice/review">Revisar</a>' : '<button class="btn pequeno" disabled>Revisar</button>'}</div>
          </div>
        </div>
      </div>`;
  }

  function paginaPerfil() {
    const prec = P.respondidas ? Math.round(100 * P.certas / P.respondidas) : 0;
    conteudo.innerHTML = `
      <div class="pagina">
        <h1>Profile</h1>
        <div class="cartao numeros">
          <div class="numero"><b>${P.xp}</b><span>XP</span></div>
          <div class="numero"><b>${sequenciaAtual()}</b><span>dias seguidos</span></div>
          <div class="numero"><b>${P.respondidas}</b><span>respostas</span></div>
          <div class="numero"><b>${prec}%</b><span>de acertos</span></div>
        </div>
        <h2 class="secao">Progresso por tema</h2>
        <div class="cartao" style="display:grid;gap:16px">
          ${TEMAS.map(t => { const pct = pctTema(t); const n = t.exercicios.filter(e => P.acertos[e.id]).length;
            return `<div><div style="display:flex;justify-content:space-between;font-weight:600"><span class="titulo-ico">${ico(t.icone)} ${esc(t.titulo)}</span><span style="color:var(--suave)">${n}/${t.exercicios.length}</span></div>
            <div class="progresso" style="margin-top:6px"><div class="barra"><i style="width:${pct}%"></i></div>${pct}%</div></div>`; }).join('')}
        </div>
      </div>`;
  }

  function paginaConfig() {
    conteudo.innerHTML = `
      <div class="pagina">
        <h1>Settings</h1>
        <div class="cartao">
          <div class="linha-config" style="display:grid">
            <div><b>Nível</b><p>No Easy, as fórmulas da regra aparecem em cada exercício. No Hard, as lacunas são digitadas, sem alternativas.</p></div>
            ${seletorNivel()}
          </div>
          <div class="linha-config">
            <div><b>Exercícios por sessão</b><p>Quantidade de exercícios em cada prática.</p></div>
            <select class="campo" id="cfg-tam">${[5, 10, 15, 20].map(n => `<option ${n === P.tamanhoSessao ? 'selected' : ''}>${n}</option>`).join('')}</select>
          </div>
          <div class="linha-config">
            <div><b>Apagar progresso</b><p>Zera XP, dias seguidos, acertos e erros deste navegador.</p></div>
            <button class="btn perigo pequeno" id="cfg-zerar">Apagar</button>
          </div>
        </div>
        <p class="sub" style="margin:0">O progresso fica salvo somente neste navegador.</p>
      </div>`;
    $('#cfg-tam').onchange = e => { P.tamanhoSessao = +e.target.value; salvar(); };
    $('#cfg-zerar').onclick = () => {
      if (!confirm('Apagar todo o progresso? Não é possível desfazer.')) return;
      P = padrao(); salvar(); atualizarTopo(); paginaConfig();
    };
  }

  /* ---------------- sessão de exercícios ---------------- */
  let S = null; // sessão atual

  function iniciarSessao(modo) {
    let lista, titulo;
    if (modo === 'review') {
      lista = embaralhar(todosExercicios().filter(e => P.erros[e.id]));
      titulo = 'Revisão de erros';
    } else if (modo === 'mix') {
      lista = todosExercicios(); titulo = 'Treino misto';
    } else {
      const t = porId(modo);
      if (!t) { location.hash = '#/practice'; return; }
      lista = t.exercicios.map(e => Object.assign({ tema: t.id }, e)); titulo = t.titulo;
      P.ultimoTema = t.id; salvar();
    }
    if (modo !== 'review') {
      // Primeiro os não acertados, depois os demais; cada grupo embaralhado.
      lista = embaralhar(lista.filter(e => !P.acertos[e.id])).concat(embaralhar(lista.filter(e => P.acertos[e.id])));
      lista = embaralhar(lista.slice(0, P.tamanhoSessao));
    }
    if (!lista.length) { location.hash = '#/practice'; return; }
    S = { modo, titulo, lista, i: 0, certas: 0, xp: 0, respondido: false, resposta: null };
    mostrarExercicio();
  }

  // No Hard, as lacunas de múltipla escolha passam a ser digitadas.
  function adaptar(e) {
    if (P.nivel === 'dificil' && e.tipo === 'escolha' && e.frase && e.frase.includes('___')) {
      return Object.assign({}, e, { tipo: 'escrever', somenteLacuna: true, resposta: [e.resposta].concat(e.aceitas || []) });
    }
    return e;
  }

  // Nomes das partes da frase (cada uma tem a sua cor no CSS: .p-suj, .p-aux...).
  const PAPEIS = { suj: 'Sujeito', aux: 'Auxiliar', neg: 'Negação', vp: 'Verbo principal', modal: 'Modal', have: 'have', part: 'Particípio', comp: 'Complemento', pont: '' };

  // Frase dividida: cada pedaço com o nome embaixo. Ex.: [['He','suj'], ['lives','vp']]
  const chips = partes => `<div class="partes">${partes.map(([txt, papel, nome]) => papel === 'pont'
    ? `<span class="parte p-pont"><span class="txt">${esc(txt)}</span></span>`
    : `<span class="parte p-${papel}"><span class="txt">${esc(txt)}</span><small>${esc(nome || PAPEIS[papel] || '')}</small></span>`).join('')}</div>`;

  // Fórmula em blocos coloridos ligados por "+".
  const blocos = bl => `<div class="blocos-formula">${bl.map(([txt, papel], i) => {
    const sep = i && papel !== 'pont' ? '<span class="mais">+</span>' : '';
    return `${sep}<span class="bloco-f p-${papel}">${esc(txt)}</span>`;
  }).join('')}</div>`;

  function blocoFormulas(e) {
    if (P.nivel !== 'facil') return '';
    const t = porId(e.tema);
    if (!t || !t.formulas) return '';
    const chaves = e.f || t.formulasPadrao || Object.keys(t.formulas);
    const partes = e.partes ? `
      <div class="ajuda-sec">
        <div class="formulas-tit">Partes da frase</div>
        ${chips(e.partes)}
      </div>` : '';
    const formulas = chaves.map(k => {
      const f = t.formulas[k];
      if (!f) return '';
      if (typeof f === 'string') return `<div class="formula">${esc(f)}</div>`;
      return `
        <div class="formula">
          <div class="formula-tit">${esc(f.titulo)}</div>
          ${blocos(f.blocos)}
          <p class="formula-dica">${esc(f.dica)}</p>
          ${f.exemplo ? `<div class="formula-ex"><span>Exemplo:</span>${chips(f.exemplo)}</div>` : ''}
        </div>`;
    }).join('');
    if (!partes && !formulas) return '';
    return `<div class="formulas">
      ${partes}
      ${formulas ? `<div class="ajuda-sec"><div class="formulas-tit"><img class="ico" src="imagens/icones/formulas.webp" alt="">Fórmula</div>${formulas}</div>` : ''}
    </div>`;
  }

  function mostrarExercicio() {
    const e = S.ex = adaptar(S.lista[S.i]);
    S.respondido = false; S.resposta = null; S.montagem = [];
    const pct = Math.round(100 * S.i / S.lista.length);

    let corpo = '';
    if (e.tipo === 'escolha') {
      S.opcoes = embaralhar(e.opcoes);
      corpo = `<div class="opcoes">${S.opcoes.map((o, k) =>
        `<button class="opcao" data-k="${k}"><span class="letra">${'ABCD'[k] || k + 1}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
    } else if (e.tipo === 'escrever') {
      corpo = `<input class="campo" id="resp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${e.somenteLacuna ? 'Digite a palavra que falta' : 'Digite sua resposta em inglês'}">`;
    } else if (e.tipo === 'ordenar') {
      S.blocos = embaralhar(e.resposta.split(' ').concat(e.extras || []));
      corpo = `<div class="montagem" id="montagem"></div>
        <div class="blocos">${S.blocos.map((b, k) => `<button class="bloco" data-k="${k}">${esc(b)}</button>`).join('')}</div>`;
    }

    const fraseHtml = e.frase ? `<div class="frase">${comLacuna(e.frase)}</div>` : '';
    const ehTraducao = /Traduza/.test(e.rotulo);
    conteudo.innerHTML = `
      <div class="pagina">
        <div class="ex-cab">
          <a class="icone-btn" href="#/practice" title="Sair">✕</a>
          <div class="barra"><i style="width:${pct}%"></i></div>
          <span class="cont">${S.i + 1}/${S.lista.length}</span>
          <span class="nivel-chip ${P.nivel}">${NIVEIS[P.nivel].nome}</span>
        </div>
        <div class="cartao exercicio">
          <div class="ex-rotulo">Exercise ${S.i + 1}: ${esc(e.rotulo)} <small>· ${esc((porId(e.tema) || {}).titulo || '')}</small></div>
          ${e.enunciado ? `<div class="ex-enunciado">${esc(e.enunciado)}</div>` : ''}
          ${fraseHtml}
          ${e.traducao && !ehTraducao ? `<div class="traducao">${esc(e.traducao)}</div>` : ''}
          ${blocoFormulas(e)}
          ${corpo}
          <div id="feedback"></div>
          <div class="acoes-ex"><button class="btn" id="btn-acao" disabled>Check Answer</button></div>
        </div>
      </div>`;

    const btn = $('#btn-acao');
    if (e.tipo === 'escolha') {
      conteudo.querySelectorAll('.opcao').forEach(b => b.onclick = () => {
        if (S.respondido) return;
        conteudo.querySelectorAll('.opcao').forEach(x => x.classList.remove('sel'));
        b.classList.add('sel'); S.resposta = S.opcoes[+b.dataset.k]; btn.disabled = false;
      });
    } else if (e.tipo === 'escrever') {
      const campo = $('#resp');
      campo.oninput = () => { btn.disabled = !campo.value.trim(); };
      setTimeout(() => campo.focus(), 30);
    } else if (e.tipo === 'ordenar') {
      conteudo.querySelectorAll('.blocos .bloco').forEach(b => b.onclick = () => {
        if (S.respondido || b.classList.contains('usado')) return;
        b.classList.add('usado'); S.montagem.push(+b.dataset.k); desenharMontagem();
      });
    }
    btn.onclick = () => S.respondido ? avancar() : verificar();
  }

  function desenharMontagem() {
    const m = $('#montagem');
    m.innerHTML = S.montagem.map((k, pos) => `<button class="bloco" data-pos="${pos}">${esc(S.blocos[k])}</button>`).join('');
    m.querySelectorAll('.bloco').forEach(b => b.onclick = () => {
      if (S.respondido) return;
      const k = S.montagem.splice(+b.dataset.pos, 1)[0];
      conteudo.querySelector(`.blocos .bloco[data-k="${k}"]`).classList.remove('usado');
      desenharMontagem();
    });
    $('#btn-acao').disabled = !S.montagem.length;
  }

  function verificar() {
    const e = S.ex;
    const ganho = NIVEIS[P.nivel].xp;
    let dada, certo, correta;
    if (e.tipo === 'escolha') {
      dada = S.resposta; certo = dada === e.resposta; correta = e.resposta;
      conteudo.querySelectorAll('.opcao').forEach(b => {
        const o = S.opcoes[+b.dataset.k];
        b.disabled = true; b.classList.remove('sel');
        if (o === e.resposta) b.classList.add('certa');
        else if (o === dada) b.classList.add('errada');
      });
    } else if (e.tipo === 'escrever') {
      const campo = $('#resp');
      dada = campo.value; certo = confere(dada, e.resposta); correta = [].concat(e.resposta)[0];
      campo.disabled = true; campo.classList.add(certo ? 'certa' : 'errada');
    } else {
      dada = S.montagem.map(k => S.blocos[k]).join(' '); certo = confere(dada, e.resposta); correta = e.resposta;
      $('#montagem').classList.add(certo ? 'certa' : 'errada');
      conteudo.querySelectorAll('.bloco').forEach(b => b.disabled = true);
    }
    if (e.frase && e.frase.includes('___') && e.tipo !== 'ordenar') {
      const preench = e.tipo === 'escolha' ? e.resposta : (certo ? dada.trim() : correta);
      $('.frase').innerHTML = comLacuna(e.frase, preench);
    }

    S.respondido = true;
    P.respondidas++; marcarDia();
    if (certo) {
      S.certas++; S.xp += ganho; P.xp += ganho; P.certas++;
      P.acertos[e.id] = true; delete P.erros[e.id];
    } else {
      P.erros[e.id] = true;
    }
    salvar(); atualizarTopo();

    $('#feedback').innerHTML = `
      <div class="feedback ${certo ? 'certa' : 'errada'}">
        <div class="titulo">${certo ? `✓ Correct answer! +${ganho} XP` : '✕ Not quite.'}</div>
        ${certo ? '' : `<div>Resposta correta: <span class="resp">${esc(correta)}</span></div>`}
        ${e.explicacao ? `<div class="expl"><b>Explanation:</b> ${esc(e.explicacao)}</div>` : ''}
      </div>`;
    const btn = $('#btn-acao');
    btn.textContent = S.i + 1 < S.lista.length ? 'Continue' : 'Ver resultado';
    btn.disabled = false; btn.focus();
  }

  function avancar() {
    S.i++;
    if (S.i < S.lista.length) { mostrarExercicio(); window.scrollTo(0, 0); return; }
    const total = S.lista.length, pct = Math.round(100 * S.certas / total);
    // A planta cresce com o resultado; 100% ganha o troféu.
    const emoji = ico(pct === 100 ? 'trofeu' : pct >= 70 ? 'dificil' : pct >= 40 ? 'medio' : 'facil', 'grande');
    const erros = qtdErros();
    conteudo.innerHTML = `
      <div class="pagina">
        <div class="cartao resultado">
          <div class="grande">${emoji}</div>
          <h1>${esc(S.titulo)}: sessão concluída</h1>
          <div class="nota">${S.certas}/${total}</div>
          <p style="color:var(--suave)">${pct}% de acertos · +${S.xp} XP</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
            <button class="btn laranja" id="de-novo">Praticar de novo</button>
            ${erros ? `<a class="btn claro" href="#/practice/review">Revisar erros (${erros})</a>` : ''}
            <a class="btn claro" href="#/dashboard">Dashboard</a>
          </div>
        </div>
      </div>`;
    const modo = S.modo;
    $('#de-novo').onclick = () => (modo === 'review' && !qtdErros()) ? (location.hash = '#/practice') : iniciarSessao(modo);
    S = null;
  }

  // Teclado: 1 a 4 escolhem a alternativa; Enter confere ou avança.
  document.addEventListener('keydown', ev => {
    if (!S) return;
    const btn = $('#btn-acao');
    if (ev.key === 'Enter' && btn && !btn.disabled) { ev.preventDefault(); btn.click(); return; }
    if (!S.respondido && /^[1-4]$/.test(ev.key) && document.activeElement.tagName !== 'INPUT') {
      const b = conteudo.querySelector(`.opcao[data-k="${+ev.key - 1}"]`);
      if (b) b.click();
    }
  });

  /* ---------------- rotas ---------------- */
  function rota() {
    const [pag, arg] = (location.hash.replace(/^#\/?/, '') || 'dashboard').split('/');
    document.querySelectorAll('#menu a').forEach(a => a.classList.toggle('ativo', a.dataset.id === pag));
    S = null;
    if (pag === 'lessons') paginaLicoes(arg);
    else if (pag === 'practice') arg ? iniciarSessao(arg) : paginaPratica();
    else if (pag === 'profile') paginaPerfil();
    else if (pag === 'settings') paginaConfig();
    else { document.querySelector('#menu a[data-id="dashboard"]').classList.add('ativo'); paginaDashboard(); }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', rota);
  // Link para a página atual (ex.: "Revisar erros" ao fim de uma revisão) não dispara hashchange.
  document.addEventListener('click', ev => {
    const a = ev.target.closest('a[href^="#/"]');
    if (a && a.getAttribute('href') === location.hash) { ev.preventDefault(); rota(); }
  });
  atualizarTopo();
  rota();
})();
