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

  /* ---------------- minhas palavras ---------------- */
  // Guardadas à parte do progresso: "Apagar progresso" não apaga as palavras.
  const CHAVE_PAL = 'bel-palavras';
  let PAL;
  try { PAL = JSON.parse(localStorage.getItem(CHAVE_PAL)) || []; } catch (e) { PAL = []; }
  if (!Array.isArray(PAL)) PAL = [];
  let geradosCache = null;
  const salvarPal = () => { geradosCache = null; try { localStorage.setItem(CHAVE_PAL, JSON.stringify(PAL)); } catch (e) { /* modo privado */ } };
  const CLASSES = { subst: 'Substantivo', verbo: 'Verbo', adj: 'Adjetivo', outro: 'Expressão / outra' };
  const TEMA_VOCAB = { id: 'vocab', titulo: 'My Words', icone: 'licoes' };

  const porId = id => id === 'vocab' ? TEMA_VOCAB : TEMAS.find(t => t.id === id);
  const todosExercicios = () => TEMAS.flatMap(t => t.exercicios.map(e => Object.assign({ tema: t.id }, e))).concat(exerciciosDasPalavras());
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

  /* ---------------- exercícios criados com as palavras ---------------- */
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const verboBase = w => w.en.replace(/^to\s+/i, '').trim();
  const semArtigo = s => s.replace(/^(a|an|the)\s+/i, '').trim();
  const unicos = a => a.filter((v, i) => v && a.findIndex(x => normalizar(x) === normalizar(v)) === i);
  // Sugestão de passado/particípio para verbos regulares (o usuário confere se é irregular).
  function regular(v) {
    if (!v || /\s/.test(v)) return '';
    if (/e$/.test(v)) return v + 'd';
    if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ied';
    return v + 'ed';
  }

  function exerciciosDasPalavras() {
    if (geradosCache) return geradosCache;
    const out = [];
    PAL.forEach(w => {
      const m = { minha: true, palavra: w.en };
      const add = e => out.push(Object.assign({}, m, e));
      const pre = `w-${w.id}-`;
      const v = w.classe === 'verbo' ? verboBase(w) : w.en;
      const n = w.classe === 'subst' ? semArtigo(w.en) : w.en;
      const significado = `${w.en} = ${w.pt}`;

      // 1. Significado (precisa de outras 3 palavras para as alternativas).
      const outrosPt = unicos(embaralhar(PAL.filter(o => o !== w).map(o => o.pt))).filter(p => normalizar(p) !== normalizar(w.pt)).slice(0, 3);
      if (outrosPt.length === 3) {
        add({ id: pre + 'sig', tema: 'vocab', tipo: 'escolha', rotulo: 'Vocabulário', enunciado: `O que significa "${w.en}"?`,
          opcoes: [w.pt].concat(outrosPt), resposta: w.pt, explicacao: significado + '.' });
      }

      // 2. Escrever a palavra em inglês.
      let aceitas = [w.en];
      if (w.classe === 'verbo') aceitas.push(v, 'to ' + v);
      if (w.classe === 'subst') aceitas.push(n, 'a ' + n, 'an ' + n, 'the ' + n);
      add({ id: pre + 'en', tema: 'vocab', tipo: 'escrever', rotulo: 'Vocabulário', enunciado: `Como se diz "${w.pt}" em inglês?`,
        resposta: unicos(aceitas), explicacao: significado + '.' });

      // 3. Completar o exemplo (se a palavra aparecer nele).
      if (w.exemplo) {
        const formas = unicos([w.en, v, n, w.passado, w.participio, v + 's', v + 'es', v + 'ing', v.replace(/e$/, '') + 'ing', n + 's'])
          .sort((a, b) => b.length - a.length);
        let achada = null;
        for (const f of formas) {
          const r = w.exemplo.match(new RegExp(`(^|[^A-Za-z'])(${reEsc(f)})(?![A-Za-z'])`, 'i'));
          if (r) { achada = { txt: r[2], pos: r.index + r[1].length }; break; }
        }
        if (achada) {
          const frase = w.exemplo.slice(0, achada.pos) + '___' + w.exemplo.slice(achada.pos + achada.txt.length);
          const mesmas = PAL.filter(o => o !== w && o.classe === w.classe).map(o => o.en);
          const outras = PAL.filter(o => o !== w && o.classe !== w.classe).map(o => o.en);
          const dist = unicos(embaralhar(mesmas).concat(embaralhar(outras))).filter(x => normalizar(x) !== normalizar(achada.txt)).slice(0, 3);
          const base = { id: pre + 'ex', tema: 'vocab', rotulo: 'Complete o exemplo', frase, traducao: w.exemploPt || '',
            explicacao: `${significado}. Frase completa: ${w.exemplo}` };
          if (dist.length === 3) add(Object.assign(base, { tipo: 'escolha', enunciado: 'Qual das suas palavras completa a frase?', opcoes: [achada.txt].concat(dist), resposta: achada.txt }));
          else add(Object.assign(base, { tipo: 'escrever', somenteLacuna: true, enunciado: `Complete (dica: ${w.pt}):`, resposta: [achada.txt] }));
        }
      }

      // 4. A palavra dentro das regras das aulas, quando ela combina.
      if (w.classe === 'adj') {
        add({ id: pre + 'int', tema: 'auxiliares', f: ['int_aux'], partes: [['She', 'suj'], ['is', 'aux', 'Auxiliar (be)'], [w.en, 'comp']],
          tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: `She is ${w.en}.`, traducao: significado,
          resposta: [`Is she ${w.en}?`], explicacao: 'A frase já tem AUX (is). Basta inverter: Is she ...?' });
        add({ id: pre + 'neg', tema: 'auxiliares', f: ['neg_aux'], partes: [['They', 'suj'], ['are', 'aux', 'Auxiliar (be)'], [w.en, 'comp']],
          tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: `They are ${w.en}.`, traducao: significado,
          resposta: [`They are not ${w.en}.`], explicacao: 'Com AUX, o not vem logo depois dele: are not (aren\'t).' });
        add({ id: pre + 'hp', tema: 'hipotese-passado', f: ['certeza'], partes: [['He', 'suj'], ['must', 'modal'], ['have', 'have'], ['___', 'part'], [w.en, 'comp']],
          tipo: 'escolha', rotulo: 'Complete a frase', frase: `He must have ___ ${w.en}.`, traducao: significado,
          opcoes: ['been', 'be', 'was', 'being'], resposta: 'been', explicacao: 'Depois de must have vem o particípio: be vira been.' });
      } else if (w.classe === 'subst') {
        add({ id: pre + 'int', tema: 'auxiliares', f: ['int_do_pres'], partes: [['They', 'suj'], ['have', 'vp', 'Verbo principal (ter)'], ['the ' + n, 'comp']],
          tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: `They have the ${n}.`, traducao: significado,
          resposta: [`Do they have the ${n}?`], explicacao: 'Aqui have é o verbo principal (ter), não o auxiliar. Sem AUX, criamos o do: Do they have...?' });
        add({ id: pre + 'hp', tema: 'hipotese-passado', f: ['certeza'],
          partes: [['(it)', 'suj', 'Sujeito escondido'], ['Só pode', 'modal', 'Quase certeza'], ['ter', 'have'], ['sido', 'part'], [w.pt, 'comp']],
          tipo: 'ordenar', rotulo: 'Monte a frase', traducao: `Só pode ter sido ${w.pt}! (${n})`,
          resposta: `It must have been the ${n}!`, extras: ['has', 'be'], explicacao: 'must have + been: quase certeza sobre o passado.' });
      } else if (w.classe === 'verbo' && !/\s/.test(v)) {
        add({ id: pre + 'int', tema: 'auxiliares', f: ['int_do_pres'], partes: [['They', 'suj'], [v, 'vp']],
          tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: `They ${v}.`, traducao: significado,
          resposta: [`Do they ${v}?`], explicacao: `Sem AUX, criamos o do: Do they ${v}?` });
        add({ id: pre + 'neg', tema: 'auxiliares', f: ['neg_do_pres'], partes: [['We', 'suj'], [v, 'vp']],
          tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: `We ${v}.`, traducao: significado,
          resposta: [`We do not ${v}.`], explicacao: `Sem AUX, criamos o do antes do not: We do not (don't) ${v}.` });
        if (w.passado) {
          add({ id: pre + 'negp', tema: 'auxiliares', f: ['neg_do_past'], partes: [['She', 'suj'], [w.passado, 'vp', 'Verbo no passado']],
            tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: `She ${w.passado}.`, traducao: significado,
            resposta: [`She did not ${v}.`], explicacao: `No passado, use did not, e o verbo volta para a forma normal: ${w.passado} vira ${v}.` });
        }
        if (w.participio) {
          const ops = unicos([w.participio, v, v.replace(/e$/, '') + 'ing', w.passado, 'has ' + w.participio, 'to ' + v]).slice(0, 4);
          add({ id: pre + 'hp', tema: 'hipotese-passado', f: ['possib', 'participio'], partes: [['She', 'suj'], ['may', 'modal'], ['have', 'have'], ['___', 'part']],
            tipo: 'escolha', rotulo: 'Complete a frase', frase: 'She may have ___.', traducao: `Talvez ela tenha... (${v} = ${w.pt})`,
            opcoes: ops, resposta: w.participio, explicacao: `Depois de may have vem o particípio: ${v} vira ${w.participio}.` });
        }
      }
    });
    return (geradosCache = out);
  }
  const geradosDoTema = id => exerciciosDasPalavras().filter(e => e.tema === id);

  /* ---------------- menu ---------------- */
  const ICONES = {
    dashboard: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    lessons: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    practice: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    words: '<path d="M3 18l4-12 4 12M4.4 14h5.2"/><path d="M14.5 10.5c.8-1 4.5-1.3 4.5 1.5v6M19 13.8c-3.2 0-4.6 1-4.6 2.3 0 1.1.9 1.9 2.1 1.9 1.4 0 2.5-1 2.5-2.4"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'
  };
  const ITENS = [['dashboard', 'Dashboard'], ['lessons', 'Lessons'], ['practice', 'Practice'], ['words', 'Words'], ['profile', 'Profile'], ['settings', 'Settings']];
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

  function cartaoPalavras() {
    const n = PAL.length, ex = exerciciosDasPalavras().length;
    return `
      <div class="cartao tema">
        <div class="tema-topo">${ico('licoes', 'tema-ico')}<h3>My Words</h3></div>
        <p>${n ? `${n} palavra(s) sua(s), em ${ex} exercício(s). Elas também aparecem nos temas, quando combinam com a regra.` : 'Cadastre as palavras novas que você aprender; o site cria exercícios com elas.'}</p>
        <div class="acoes">${ex ? '<a class="btn pequeno" href="#/practice/vocab">Treinar</a>' : ''}<a class="btn ${ex ? 'claro ' : ''}pequeno" href="#/words">${n ? 'Ver palavras' : 'Cadastrar palavras'}</a></div>
      </div>`;
  }

  // Lista em texto: uma palavra por linha. Serve para copiar, enviar ao Claude e importar em outro aparelho.
  const CAMPOS_TXT = 'inglês = significado | tipo | passado | particípio | exemplo | tradução do exemplo';
  const paraTexto = () => PAL.map(w => [`${w.en} = ${w.pt}`, CLASSES[w.classe] || '', w.passado || '', w.participio || '', w.exemplo || '', w.exemploPt || '']
    .join(' | ').replace(/( \| )+$/, '')).join('\n');
  function classeDeTexto(s) {
    s = normalizar(s || '');
    if (/^subst|^noun/.test(s)) return 'subst';
    if (/^verb/.test(s)) return 'verbo';
    if (/^adj/.test(s)) return 'adj';
    return 'outro';
  }
  const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // Inclui ou atualiza (a mesma palavra em inglês não se repete).
  function gravarPalavra(dados, idEdicao) {
    const existente = PAL.find(w => w.id === idEdicao) || PAL.find(w => normalizar(w.en) === normalizar(dados.en));
    if (existente) Object.assign(existente, dados);
    else PAL.unshift(Object.assign({ id: novoId(), data: hoje() }, dados));
  }

  function paginaPalavras() {
    let edicao = null, filtro = '';
    conteudo.innerHTML = `
      <div class="pagina">
        <h1 class="titulo-ico">${ico('licoes')} My Words</h1>
        <p class="sub">Palavras novas que você está aprendendo. O site cria exercícios de vocabulário com elas e as usa nos temas, quando combinam com a regra (adjetivos com be, verbos com do e com o particípio, substantivos com "It must have been...").</p>

        <form class="cartao form-pal" id="form-pal" autocomplete="off">
          <h2 class="secao" id="form-tit" style="margin:0">Nova palavra</h2>
          <div class="campos">
            <label>Palavra em inglês<input class="campo" id="p-en" required placeholder="ex.: tired"></label>
            <label>Significado<input class="campo" id="p-pt" required placeholder="ex.: cansado"></label>
            <label>Tipo<select class="campo" id="p-classe">${Object.entries(CLASSES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
            <label class="so-verbo">Passado<input class="campo" id="p-passado" placeholder="ex.: bought"></label>
            <label class="so-verbo">Particípio<input class="campo" id="p-participio" placeholder="ex.: bought"></label>
            <label class="largo">Exemplo em inglês (opcional)<input class="campo" id="p-exemplo" placeholder="ex.: I was tired after the game."></label>
            <label class="largo">Tradução do exemplo (opcional)<input class="campo" id="p-exemploPt" placeholder="ex.: Eu estava cansado depois do jogo."></label>
          </div>
          <p class="aviso so-verbo">Para verbos regulares, o passado e o particípio são preenchidos com -ed; confira se o verbo é irregular (buy: bought, bought).</p>
          <div class="acoes"><button class="btn laranja" type="submit" id="p-salvar">Adicionar</button><button class="btn claro" type="button" id="p-cancelar" hidden>Cancelar</button></div>
        </form>

        <div class="cartao">
          <div class="lista-topo">
            <div><b id="pal-total"></b><p class="sub" style="margin:0" id="pal-ex"></p></div>
            <a class="btn" id="pal-treinar" href="#/practice/vocab">Treinar minhas palavras</a>
          </div>
          <input class="campo" id="pal-busca" placeholder="Buscar palavra">
          <div class="lista-pal" id="lista-pal"></div>
        </div>

        <div class="cartao">
          <div class="linha-config">
            <div><b>Copiar a lista</b><p>Envie ao Claude para que as próximas aulas usem as suas palavras, ou cole em outro aparelho. As palavras ficam salvas somente neste navegador.</p></div>
            <button class="btn claro pequeno" id="pal-copiar">Copiar lista</button>
          </div>
          <div class="linha-config" style="display:grid">
            <div><b>Colar uma lista</b><p>Uma palavra por linha, no formato: <code>${esc(CAMPOS_TXT)}</code>. Só "inglês = significado" já basta.</p></div>
            <textarea class="campo" id="pal-importar" rows="4" placeholder="tired = cansado | Adjetivo&#10;buy = comprar | Verbo | bought | bought"></textarea>
            <div><button class="btn claro pequeno" id="pal-importar-btn">Importar</button> <span class="aviso" id="pal-import-msg"></span></div>
          </div>
        </div>
      </div>`;

    const f = id => $('#' + id);
    const campos = ['en', 'pt', 'classe', 'passado', 'participio', 'exemplo', 'exemploPt'];
    const ajustarVerbo = () => {
      const verbo = f('p-classe').value === 'verbo';
      conteudo.querySelectorAll('.so-verbo').forEach(x => x.hidden = !verbo);
      if (verbo) {
        const r = regular(f('p-en').value.trim().replace(/^to\s+/i, ''));
        if (!f('p-passado').value.trim()) f('p-passado').value = r;
        if (!f('p-participio').value.trim()) f('p-participio').value = r;
      }
    };
    f('p-classe').onchange = ajustarVerbo;
    f('p-en').onblur = ajustarVerbo;
    ajustarVerbo();

    const limpar = () => {
      edicao = null; f('form-pal').reset(); f('form-tit').textContent = 'Nova palavra';
      f('p-salvar').textContent = 'Adicionar'; f('p-cancelar').hidden = true; ajustarVerbo();
    };
    f('p-cancelar').onclick = limpar;
    f('form-pal').onsubmit = ev => {
      ev.preventDefault();
      const d = {};
      campos.forEach(c => { d[c] = f('p-' + c).value.trim(); });
      if (!d.en || !d.pt) return;
      if (d.classe !== 'verbo') { d.passado = ''; d.participio = ''; }
      gravarPalavra(d, edicao); salvarPal(); limpar(); desenhar(); f('p-en').focus();
    };

    function desenhar() {
      const ex = exerciciosDasPalavras();
      f('pal-total').textContent = PAL.length === 1 ? '1 palavra' : `${PAL.length} palavras`;
      f('pal-ex').textContent = PAL.length
        ? `${ex.length} exercício(s) criados com elas${PAL.length < 4 ? '. Com 4 palavras ou mais, entram também as perguntas de significado com alternativas.' : '.'}`
        : 'Nenhuma palavra ainda.';
      f('pal-treinar').hidden = !ex.length;
      const lista = PAL.filter(w => !filtro || normalizar(w.en + ' ' + w.pt).includes(normalizar(filtro)));
      f('lista-pal').innerHTML = lista.map(w => {
        const meus = ex.filter(e => e.id.startsWith(`w-${w.id}-`));
        const certos = meus.filter(e => P.acertos[e.id]).length;
        const nosTemas = [...new Set(meus.filter(e => e.tema !== 'vocab').map(e => porId(e.tema).titulo))];
        return `
          <div class="item-pal">
            <div class="item-txt">
              <div><b class="en">${esc(w.en)}</b> <span class="pt">${esc(w.pt)}</span> <span class="chip">${esc(CLASSES[w.classe] || '')}</span></div>
              ${w.classe === 'verbo' && (w.passado || w.participio) ? `<small>${esc(verboBase(w))} · ${esc(w.passado || '?')} · ${esc(w.participio || '?')}</small>` : ''}
              ${w.exemplo ? `<small class="exemplo">${esc(w.exemplo)}${w.exemploPt ? ` <i>(${esc(w.exemploPt)})</i>` : ''}</small>` : ''}
              <small class="uso">${certos}/${meus.length} exercícios acertados${nosTemas.length ? ` · aparece em ${esc(nosTemas.join(' e '))}` : ''}</small>
            </div>
            <div class="item-acoes">
              <button class="btn claro pequeno" data-editar="${w.id}">Editar</button>
              <button class="btn claro pequeno" data-remover="${w.id}" title="Remover">✕</button>
            </div>
          </div>`;
      }).join('') || (PAL.length ? '<p class="sub">Nenhuma palavra encontrada.</p>' : '');
    }

    f('pal-busca').oninput = e => { filtro = e.target.value; desenhar(); };
    f('lista-pal').onclick = ev => {
      const ed = ev.target.closest('[data-editar]'), rm = ev.target.closest('[data-remover]');
      if (ed) {
        const w = PAL.find(x => x.id === ed.dataset.editar);
        if (!w) return;
        edicao = w.id;
        campos.forEach(c => { f('p-' + c).value = w[c] || ''; });
        f('form-tit').textContent = `Editar "${w.en}"`; f('p-salvar').textContent = 'Salvar'; f('p-cancelar').hidden = false;
        ajustarVerbo(); f('form-pal').scrollIntoView({ behavior: 'smooth' }); f('p-en').focus();
      } else if (rm) {
        const w = PAL.find(x => x.id === rm.dataset.remover);
        if (!w || !confirm(`Remover "${w.en}" e os exercícios criados com ela?`)) return;
        PAL = PAL.filter(x => x !== w); salvarPal();
        if (edicao === w.id) limpar();
        desenhar();
      }
    };

    f('pal-copiar').onclick = async () => {
      const txt = paraTexto();
      if (!txt) { f('pal-copiar').textContent = 'Lista vazia'; return; }
      try { await navigator.clipboard.writeText(txt); f('pal-copiar').textContent = 'Copiada!'; }
      catch (e) { f('pal-importar').value = txt; f('pal-importar').select(); f('pal-copiar').textContent = 'Selecione e copie abaixo'; }
      setTimeout(() => { const b = $('#pal-copiar'); if (b) b.textContent = 'Copiar lista'; }, 2500);
    };
    f('pal-importar-btn').onclick = () => {
      let ok = 0, ruins = 0;
      f('pal-importar').value.split(/\r?\n/).map(l => l.trim()).filter(Boolean).forEach(l => {
        const partes = l.split('|').map(s => s.trim());
        const m = partes[0].match(/^(.+?)\s*[=:]\s*(.+)$/);
        if (!m) { ruins++; return; }
        const classe = classeDeTexto(partes[1]);
        gravarPalavra({ en: m[1].trim(), pt: m[2].trim(), classe,
          passado: classe === 'verbo' ? (partes[2] || '') : '', participio: classe === 'verbo' ? (partes[3] || '') : '',
          exemplo: partes[4] || '', exemploPt: partes[5] || '' });
        ok++;
      });
      if (ok) { salvarPal(); f('pal-importar').value = ''; desenhar(); }
      f('pal-import-msg').textContent = `${ok} palavra(s) importada(s)${ruins ? `; ${ruins} linha(s) sem "=" ignorada(s)` : ''}.`;
    };

    desenhar();
  }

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
        <div class="grade">${TEMAS.map(t => cartaoTema(t, 'pratica')).join('')}${cartaoPalavras()}</div>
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
          ${cartaoPalavras()}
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
    } else if (modo === 'vocab') {
      lista = exerciciosDasPalavras(); titulo = 'My Words';
      if (!lista.length) { location.hash = '#/words'; return; }
    } else {
      const t = porId(modo);
      if (!t) { location.hash = '#/practice'; return; }
      // Os exercícios do tema e os criados com as suas palavras que combinam com ele.
      lista = t.exercicios.map(e => Object.assign({ tema: t.id }, e)).concat(geradosDoTema(t.id)); titulo = t.titulo;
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
          <div class="ex-rotulo">Exercise ${S.i + 1}: ${esc(e.rotulo)} <small>· ${esc((porId(e.tema) || {}).titulo || '')}</small>${e.minha ? ` <span class="tag-palavra" title="Exercício criado com uma palavra sua">★ ${esc(e.palavra)}</span>` : ''}</div>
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
    else if (pag === 'words') paginaPalavras();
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
