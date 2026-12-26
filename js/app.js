/* Brunno's English Lab — navegação, exercícios e progresso (salvo no navegador). */
(function () {
  'use strict';

  const TEMAS = window.BEL_TEMAS || [];
  const CHAVE = 'bel-progresso';
  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const conteudo = $('#conteudo');

  /* ---------------- progresso ---------------- */
  const padrao = () => ({ xp: 0, ultimoDia: null, sequencia: 0, acertos: {}, erros: {}, revisao: {}, respondidas: 0, certas: 0, tamanhoSessao: 10, ultimoTema: null, nivel: 'medio' });
  const NIVEIS = {
    facil: { nome: 'Easy', desc: 'Mostra a fórmula e as partes da frase', xp: 5 },
    medio: { nome: 'Medium', desc: 'Sem dicas', xp: 10 },
    dificil: { nome: 'Hard', desc: 'Sem dicas; lacunas digitadas', xp: 15 }
  };
  let P;
  try { P = Object.assign(padrao(), JSON.parse(localStorage.getItem(CHAVE)) || {}); } catch (e) { P = padrao(); }
  if (!NIVEIS[P.nivel]) P.nivel = 'medio';
  const gravarProgresso = () => { try { localStorage.setItem(CHAVE, JSON.stringify(P)); } catch (e) { /* modo privado */ } };
  const salvar = () => { P.mod = Date.now(); gravarProgresso(); agendarSync(); };

  const hoje = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const ontem = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const sequenciaAtual = () => (P.ultimoDia === hoje() || P.ultimoDia === ontem()) ? P.sequencia : 0;

  /* ---------------- revisão espaçada ---------------- */
  // Cada exercício respondido ganha um vencimento: acertando, ele volta em
  // 1, 3, 7, 15, 30 e depois 60 dias; errando, volta amanhã e a etapa zera.
  // P.revisao[id] = { etapa, vence }: etapa é o índice do próximo intervalo.
  const INTERVALOS_REVISAO = [1, 3, 7, 15, 30, 60];
  const fmtData = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const somarDias = n => { const d = new Date(); d.setDate(d.getDate() + n); return fmtData(d); };
  // Número estável a partir do id (para espalhar vencimentos e montar o treino do dia).
  const hashTexto = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };

  // Migração suave: quem já tinha acertos/erros antes da revisão espaçada entra
  // no sistema sem enxurrada (acertos espalhados em 7 dias, erros vencendo hoje).
  function garantirRevisao() {
    if (!P.revisao || typeof P.revisao !== 'object' || Array.isArray(P.revisao)) P.revisao = {};
    Object.keys(P.erros || {}).forEach(id => {
      if (!P.revisao[id]) P.revisao[id] = { etapa: 0, vence: hoje() };
    });
    Object.keys(P.acertos || {}).forEach(id => {
      if (!P.revisao[id]) P.revisao[id] = { etapa: 1, vence: somarDias(hashTexto(id) % 7) };
    });
  }

  // Registra a resposta e devolve em quantos dias o exercício volta.
  function registrarRevisao(id, certo) {
    garantirRevisao();
    if (!certo) {
      P.revisao[id] = { etapa: 0, vence: somarDias(1) };
      return 1;
    }
    const atual = P.revisao[id];
    const etapa = atual ? Math.min(atual.etapa || 0, INTERVALOS_REVISAO.length - 1) : 0;
    const dias = INTERVALOS_REVISAO[etapa];
    P.revisao[id] = { etapa: Math.min(etapa + 1, INTERVALOS_REVISAO.length - 1), vence: somarDias(dias) };
    return dias;
  }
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
  // Palavras removidas ficam registradas (id + hora) para a remoção valer nos outros aparelhos.
  const CHAVE_REMOV = 'bel-palavras-removidas';
  let REMOV;
  try { REMOV = JSON.parse(localStorage.getItem(CHAVE_REMOV)) || []; } catch (e) { REMOV = []; }
  if (!Array.isArray(REMOV)) REMOV = [];
  let geradosCache = null;
  const salvarLocal = () => {
    geradosCache = null;
    try { localStorage.setItem(CHAVE_PAL, JSON.stringify(PAL)); localStorage.setItem(CHAVE_REMOV, JSON.stringify(REMOV)); } catch (e) { /* modo privado */ }
  };
  const salvarPal = () => { salvarLocal(); agendarSync(); };

  /* ---------------- conta e base de dados (Supabase) ---------------- */
  // Com a conta, as palavras ficam na tabela palavras_conta (cada usuário só lê e altera a própria linha).
  // A chave abaixo é publicável: sozinha não dá acesso a nenhuma lista.
  const NUVEM = { url: 'https://lmesriakaberoxiwpxwu.supabase.co', chave: 'sb_publishable_6WOnDC4kLCz84nV6EX1dOQ_G8YMHxws' };
  const sb = window.supabase ? window.supabase.createClient(NUVEM.url, NUVEM.chave, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'bel-conta' }
  }) : null;
  let USUARIO = null;
  let estadoSync = { txt: '', erro: false };
  let aoSincronizar = null; // a página aberta (Words ou Account) se redesenha após sincronizar
  try { localStorage.removeItem('bel-sync'); } catch (e) { /* versão anterior, com código */ }

  // Junta as duas listas: em cada palavra vale a versão alterada por último (inclusive remoções).
  function mesclar(remotas) {
    const mapa = new Map();
    const por = x => { if (!x || !x.id) return; const a = mapa.get(x.id); if (!a || (x.mod || 0) > (a.mod || 0)) mapa.set(x.id, x); };
    PAL.forEach(por); REMOV.forEach(por); (remotas || []).forEach(por);
    const vivas = [...mapa.values()].filter(x => !x.removido);
    // A mesma palavra incluída em dois aparelhos: fica a mais recente.
    const porEn = new Map();
    vivas.forEach(w => { const k = normalizar(w.en); const a = porEn.get(k); if (!a || (w.mod || 0) > (a.mod || 0)) porEn.set(k, w); });
    const agora = Date.now();
    vivas.forEach(w => { if (porEn.get(normalizar(w.en)) !== w) mapa.set(w.id, { id: w.id, removido: true, mod: agora }); });
    PAL = [...porEn.values()].sort((a, b) => (b.criado || 0) - (a.criado || 0));
    REMOV = [...mapa.values()].filter(x => x.removido);
  }

  // Progresso de dois aparelhos: XP e contagens ficam com o maior valor, os acertos se somam,
  // e o resto (erros, nível, dias seguidos) vem do aparelho usado por último.
  function mesclarProgresso(r) {
    if (!r || !r.mod) return;
    const local = P;
    const novo = (r.mod || 0) > (local.mod || 0) ? r : local, velho = novo === r ? local : r;
    // "Apagar progresso" depois da última atividade do outro aparelho: vale só o zerado.
    if ((novo.zerado || 0) > (velho.mod || 0)) { P = Object.assign(padrao(), novo); return; }
    const m = Object.assign(padrao(), novo);
    m.xp = Math.max(local.xp || 0, r.xp || 0);
    m.respondidas = Math.max(local.respondidas || 0, r.respondidas || 0);
    m.certas = Math.max(local.certas || 0, r.certas || 0);
    m.acertos = Object.assign({}, velho.acertos, novo.acertos);
    // Revisão espaçada: vale a do aparelho usado por último, sem perder ids do outro.
    m.revisao = Object.assign({}, velho.revisao, novo.revisao);
    if ((velho.ultimoDia || '') > (novo.ultimoDia || '')) { m.ultimoDia = velho.ultimoDia; m.sequencia = velho.sequencia; }
    else if (velho.ultimoDia === novo.ultimoDia) m.sequencia = Math.max(velho.sequencia || 0, novo.sequencia || 0);
    m.mod = Math.max(local.mod || 0, r.mod || 0);
    P = m;
    garantirRevisao();
  }

  let syncTimer = null, sincronizando = false, pendente = false;
  const agendarSync = () => { if (!USUARIO) return; clearTimeout(syncTimer); syncTimer = setTimeout(sincronizar, 1500); };
  const avisar = () => { if (aoSincronizar) aoSincronizar(); };
  async function sincronizar() {
    if (!sb || !USUARIO) return true;
    if (sincronizando) { pendente = true; return true; }
    sincronizando = true;
    estadoSync = { txt: 'Sincronizando...', erro: false }; avisar();
    let ok = true;
    try {
      const r = await sb.from('palavras_conta').select('palavras, progresso').maybeSingle();
      if (r.error) throw r.error;
      mesclar(r.data ? r.data.palavras : []);
      mesclarProgresso(r.data ? r.data.progresso : null);
      salvarLocal(); gravarProgresso(); atualizarTopo();
      const w = await sb.from('palavras_conta').upsert({ user_id: USUARIO.id, palavras: PAL.concat(REMOV), progresso: P, atualizado: new Date().toISOString() });
      if (w.error) throw w.error;
      estadoSync = { txt: 'Salvo na sua conta às ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + '.', erro: false };
    } catch (e) {
      ok = false;
      estadoSync = { txt: 'Sem conexão com a sua conta. As mudanças ficam neste navegador e são enviadas na próxima conexão.', erro: true };
    } finally {
      sincronizando = false; avisar();
      if (pendente) { pendente = false; sincronizar(); }
    }
    return ok;
  }
  // Ao voltar para o site (outra aba, celular desbloqueado), busca o que mudou em outros aparelhos.
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sincronizar(); });
  window.addEventListener('online', () => sincronizar());

  let recuperandoSenha = false;
  if (sb) {
    sb.auth.onAuthStateChange((evento, sessao) => {
      const antes = USUARIO && USUARIO.id;
      USUARIO = sessao ? sessao.user : null;
      if (evento === 'PASSWORD_RECOVERY') { recuperandoSenha = true; location.hash = '#/account'; }
      if (USUARIO && USUARIO.id !== antes) setTimeout(sincronizar, 0);
      atualizarConta(); avisar();
      // Dashboard, Profile e Settings mostram textos diferentes com e sem conta.
      if (USUARIO && USUARIO.id === antes) return;
      const pag = (location.hash.replace(/^#\/?/, '') || 'dashboard').split('/')[0];
      if (['dashboard', 'profile', 'settings'].includes(pag)) rota();
    });
  }
  const nomeConta = () => {
    const n = USUARIO && USUARIO.email ? USUARIO.email.split('@')[0].split(/[._-]/)[0].replace(/\d+$/, '') : '';
    return n ? n.charAt(0).toUpperCase() + n.slice(1) : 'Brunno';
  };
  // Topo: saudação e botão da conta ("Entrar" ou a inicial do nome).
  function atualizarConta() {
    const el = document.querySelector('.saudacao');
    if (el) el.textContent = 'Hi, ' + nomeConta();
    const b = document.getElementById('conta-btn');
    if (!b) return;
    b.classList.toggle('logado', !!USUARIO);
    b.title = USUARIO ? 'Minha conta: ' + USUARIO.email : 'Entrar ou criar conta';
    b.innerHTML = USUARIO
      ? `<span class="avatar">${nomeConta().charAt(0)}</span><span class="rot">Conta</span>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg><span>Entrar</span>`;
  }
  const CLASSES = { subst: 'Substantivo', verbo: 'Verbo', adj: 'Adjetivo', outro: 'Expressão / outra' };
  const TEMA_VOCAB = { id: 'vocab', titulo: 'My Words', icone: 'licoes' };

  const porId = id => id === 'vocab' ? TEMA_VOCAB : TEMAS.find(t => t.id === id);
  const todosExercicios = () => TEMAS.flatMap(t => t.exercicios.map(e => Object.assign({ tema: t.id }, e))).concat(exerciciosDasPalavras());
  const pctTema = t => Math.round(100 * t.exercicios.filter(e => P.acertos[e.id]).length / Math.max(1, t.exercicios.length));
  // Exercícios cuja revisão venceu (vence hoje ou antes).
  const vencidos = () => {
    garantirRevisao();
    const h = hoje();
    return todosExercicios().filter(e => P.revisao[e.id] && P.revisao[e.id].vence <= h);
  };
  // A revisão do dia: os vencidos; sem vencidos, os erros pendentes.
  const listaRevisao = () => {
    const v = vencidos();
    return v.length ? v : todosExercicios().filter(e => P.erros[e.id]);
  };

  /* ---------------- utilidades ---------------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const embaralhar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const comLacuna = (frase, preenchida) => esc(frase).replace('___', `<span class="lacuna">${preenchida ? esc(preenchida) : '&nbsp;&nbsp;&nbsp;'}</span>`);

  /* ---------------- áudio (voz do navegador) ---------------- */
  const SVG_SOM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9.5 9.5 0 0 1 0 13"/></svg>';
  const SVG_CALENDARIO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
  const SVG_TARTARUGA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="10" cy="14" rx="7" ry="4.5"/><path d="M6 11.5c1.5-1 6.5-1 8 0M17 12.5c1.8-.8 3.5.2 3.5 1.5 0 1.2-1.5 2-3.2 1.6"/><path d="M5 18l-1.5 2M14 18l1 2"/></svg>';
  const SVG_FONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/></svg>';

  // Fala um texto em inglês com a voz do próprio aparelho (sem custo).
  function falar(texto, velocidade) {
    try {
      const synth = window.speechSynthesis;
      if (!synth || !texto) return;
      synth.cancel();
      const fala = new SpeechSynthesisUtterance(String(texto));
      fala.lang = 'en-US';
      fala.rate = velocidade || 1;
      const vozes = synth.getVoices ? synth.getVoices() : [];
      const voz = vozes.find(v => /^en[-_]US/i.test(v.lang)) || vozes.find(v => /^en/i.test(v.lang));
      if (voz) fala.voice = voz;
      synth.speak(fala);
    } catch (e) { /* aparelho sem voz: o exercício continua sem áudio */ }
  }
  // Botões de ouvir em qualquer página: data-falar guarda o texto.
  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-falar]');
    if (b) falar(b.dataset.falar, parseFloat(b.dataset.velocidade) || 1);
  });
  const btnOuvir = (texto, rotulo, classe) =>
    `<button type="button" class="${classe || 'btn-ouvir'}" data-falar="${esc(texto)}">${SVG_SOM}<span>${esc(rotulo || 'Ouvir')}</span></button>`;

  // A frase em inglês do exercício, para ouvir antes de responder. Com lacuna,
  // a voz faz uma pausa no lugar dela, sem revelar a resposta. Exercício sem
  // frase em inglês (traduzir do português, vocabulário) não tem botão.
  function fraseParaOuvir(e) {
    // Exercício de ouvido pode trazer o áudio separado (e.audio), com a frase
    // escondida até a resposta (e.esconderFrase), como no tema American T.
    if (e.audio) return e.audio;
    if (!e.frase || /Traduza/.test(e.rotulo || '')) return null;
    return e.frase.replace('___', '... ');
  }
  // A frase correta completa, para ouvir no feedback.
  function fraseCorreta(e, correta) {
    if (e.tipo === 'ditado') return e.fraseDitado;
    if (e.frase && !/Traduza/.test(e.rotulo || '')) return e.frase.replace('___', correta);
    if (e.tipo === 'ordenar' || e.tipo === 'escrever') return correta;
    if (e.tipo === 'escolha' && /[.!?]$/.test(correta) && !/[ãõçáéíóúâêôà]/i.test(correta)) return correta;
    return null;
  }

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
    if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(v)) return v + v.slice(-1) + 'ed'; // stop: stopped
    return v + 'ed';
  }
  // Verbos irregulares: base passado particípio.
  const IRREGULARES = {};
  ('arise arose arisen|awake awoke awoken|be was been|bear bore born|beat beat beaten|become became become|begin began begun|bend bent bent|bet bet bet|bind bound bound|bite bit bitten|bleed bled bled|blow blew blown|break broke broken|breed bred bred|bring brought brought|build built built|burn burnt burnt|burst burst burst|buy bought bought|catch caught caught|choose chose chosen|come came come|cost cost cost|creep crept crept|cut cut cut|deal dealt dealt|dig dug dug|do did done|draw drew drawn|dream dreamt dreamt|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feed fed fed|feel felt felt|fight fought fought|find found found|fly flew flown|forbid forbade forbidden|forget forgot forgotten|forgive forgave forgiven|freeze froze frozen|get got gotten|give gave given|go went gone|grow grew grown|hang hung hung|have had had|hear heard heard|hide hid hidden|hit hit hit|hold held held|hurt hurt hurt|keep kept kept|know knew known|lay laid laid|lead led led|learn learnt learnt|leave left left|lend lent lent|let let let|lie lay lain|light lit lit|lose lost lost|make made made|mean meant meant|meet met met|pay paid paid|prove proved proven|put put put|quit quit quit|read read read|ride rode ridden|ring rang rung|rise rose risen|run ran run|say said said|see saw seen|seek sought sought|sell sold sold|send sent sent|set set set|sew sewed sewn|shake shook shaken|shine shone shone|shoot shot shot|show showed shown|shrink shrank shrunk|shut shut shut|sing sang sung|sink sank sunk|sit sat sat|sleep slept slept|slide slid slid|speak spoke spoken|speed sped sped|spend spent spent|spill spilt spilt|spin spun spun|split split split|spread spread spread|stand stood stood|steal stole stolen|stick stuck stuck|sting stung stung|stink stank stunk|strike struck struck|swear swore sworn|sweep swept swept|swim swam swum|swing swung swung|take took taken|teach taught taught|tear tore torn|tell told told|think thought thought|throw threw thrown|understand understood understood|upset upset upset|wake woke woken|wear wore worn|weep wept wept|win won won|wind wound wound|withdraw withdrew withdrawn|write wrote written')
    .split('|').forEach(l => { const [b, p, pp] = l.split(' '); IRREGULARES[b] = [p, pp]; });
  // Os aprendidos como regulares no inglês americano (learned, burned...).
  ['learn', 'burn', 'dream', 'spill'].forEach(b => { IRREGULARES[b] = [b + 'ed', b + 'ed']; });
  function formasVerbo(v) {
    // Verbo com partícula (give up): conjuga a primeira palavra.
    const [pri, ...resto] = v.trim().split(/\s+/);
    const fim = resto.length ? ' ' + resto.join(' ') : '';
    const [pa, pp] = IRREGULARES[pri.toLowerCase()] || [regular(pri), regular(pri)];
    return pa ? [pa + fim, pp + fim] : ['', ''];
  }
  // Forma de he/she/it: works, watches, studies, has. Em "give up", muda a primeira palavra.
  function terceiraPessoa(v) {
    const [pri, ...resto] = v.trim().split(/\s+/);
    let t;
    if (/^have$/i.test(pri)) t = 'has';
    else if (/[^aeiou]y$/i.test(pri)) t = pri.slice(0, -1) + 'ies';
    else if (/^[^aeiou]*u?[aeiou]z$/i.test(pri)) t = pri + 'zes'; // quiz: quizzes
    else if (/(s|x|z|ch|sh|o)$/i.test(pri)) t = pri + 'es';
    else t = pri + 's';
    return [t].concat(resto).join(' ');
  }
  // Auxiliares e modais não entram nas frases de do/does/did.
  const NAO_VERBO_COMUM = new Set(['be', 'can', 'could', 'may', 'might', 'must', 'shall', 'should', 'will', 'would', 'ought']);

  /* ---------------- preenchimento automático ---------------- */
  // Tradução e tipo: Google Tradutor (serviço público, sem chave); reserva: MyMemory.
  // Exemplo: Free Dictionary API. Passado/particípio: tabela acima.
  async function traduzir(q, comDicionario) {
    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt&hl=en&dt=t' + (comDicionario ? '&dt=bd' : '') + '&q=' + encodeURIComponent(q);
    try {
      const r = await fetch(url);
      if (r.ok) {
        const d = await r.json();
        const txt = (d[0] || []).map(x => x[0]).join('').trim();
        if (txt) return { txt, secoes: d[1] || [] };
      }
    } catch (e) { /* tenta a reserva */ }
    try {
      const r = await fetch('https://api.mymemory.translated.net/get?langpair=en|pt-BR&q=' + encodeURIComponent(q));
      const d = await r.json();
      const txt = ((d.responseData || {}).translatedText || '').replace(/\/[ao]s?\b/g, '').trim();
      if (txt && d.responseStatus === 200) return { txt, secoes: [] };
    } catch (e) { /* sem conexão */ }
    return null;
  }
  async function dicionario(palavra) {
    try {
      const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(palavra));
      return r.ok ? await r.json() : null;
    } catch (e) { return null; }
  }
  const CLASSE_POS = { noun: 'subst', verb: 'verbo', adjective: 'adj' };

  // Recebe só a palavra em inglês e devolve os demais campos (ou null sem conexão).
  async function buscarDados(en) {
    const base = en.trim().replace(/^to\s+/i, '');
    const [tr, dic] = await Promise.all([traduzir(base, true), dicionario(base)]);
    if (!tr) return null;
    let pt = tr.txt;
    if (base === base.toLowerCase() && !/\s/.test(base)) pt = pt.toLowerCase();
    // Tipo: a classe em que a tradução principal aparece; senão a primeira listada.
    const secao = tr.secoes.find(s => (s[1] || []).some(t => normalizar(t) === normalizar(pt))) || tr.secoes[0];
    let pos = secao ? secao[0] : '';
    if (!pos && dic && dic[0] && dic[0].meanings && dic[0].meanings[0]) pos = dic[0].meanings[0].partOfSpeech;
    const classe = CLASSE_POS[pos] || 'outro';
    const d = { en: classe === 'verbo' ? base : en.trim(), pt, classe, passado: '', participio: '', exemplo: '', exemploPt: '' };
    // Substantivo leva o artigo (a mesa, o carro), para as frases ficarem naturais.
    if (classe === 'subst' && secao) {
      const ent = (secao[2] || []).find(e => normalizar(e[0]) === normalizar(pt));
      if (ent && (ent[4] === 'a' || ent[4] === 'o') && !/^(a|o|as|os|um|uma) /.test(pt)) d.pt = ent[4] + ' ' + pt;
    }
    if (classe === 'verbo') [d.passado, d.participio] = formasVerbo(base);
    // Exemplo curto do dicionário, da mesma classe, que contenha a palavra.
    if (dic) {
      const formas = unicos([base, d.passado, d.participio, base + 's', base + 'es', base + 'ing', base.replace(/e$/, '') + 'ing', base + 'd', base + 'ed']);
      const re = new RegExp(`(^|[^A-Za-z'])(${formas.map(reEsc).join('|')})(?![A-Za-z'])`, 'i');
      const exemplos = [];
      dic.forEach(ent => (ent.meanings || []).forEach(m => (m.definitions || []).forEach(df => {
        if (df.example) exemplos.push({ txt: df.example.trim(), mesma: m.partOfSpeech === pos });
      })));
      const bom = exemplos.filter(x => re.test(x.txt) && x.txt.length <= 90).filter(x => x.mesma)[0];
      if (bom) {
        d.exemplo = bom.txt.charAt(0).toUpperCase() + bom.txt.slice(1);
        if (!/[.!?]$/.test(d.exemplo)) d.exemplo += '.';
        const t = await traduzir(d.exemplo, false);
        if (t) d.exemploPt = t.txt;
      }
    }
    return d;
  }

  // Palavras da aula do American T e o jeito do T de cada uma (para o My Words).
  const JEITOS_T = {};
  [['dropping', 'Dropping: o T some', 'O T some, não é pronunciado. É o dropping.',
    ['twenty', 'seventy', 'ninety', 'castle', 'listen', 'often']],
   ['flapping', 'Flapping: vira D rapidinho', 'O T entre vogais vira um D rapidinho. É o flapping.',
    ['water', 'better', 'butter', 'little', 'bottle', 'middle']],
   ['glottal', 'Glottal stop: trava na garganta', 'O T antes do som de N vira uma travada na garganta. É o glottal stop.',
    ['mountain', 'kitten', 'cotton', 'eaten', 'important', 'threatened', 'frightened', 'manhattan']],
   ['reducing', 'Reducing: fica fraquinho', 'O T fica fraco e curto na fala rápida. É o reducing.',
    ['ten', 'tower']]].forEach(([chave, resposta, explicacao, palavras]) =>
    palavras.forEach(pal => { JEITOS_T[pal] = { chave, resposta, explicacao }; }));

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
        add({ id: pre + 'sp', tema: 'simple-present', f: ['be'], partes: [['You', 'suj'], ['___', 'aux', 'To be'], [w.en, 'comp']],
          tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "to be" no presente:', frase: `You ___ ${w.en}.`, traducao: significado,
          opcoes: ['are', 'is', 'am', 'be'], resposta: 'are', explicacao: 'you + are.' });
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
        add({ id: pre + 'sp', tema: 'simple-present', f: ['be'], partes: [['It', 'suj'], ['___', 'aux', 'To be'], ['the ' + n, 'comp']],
          tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "to be" no presente:', frase: `It ___ the ${n}.`, traducao: significado,
          opcoes: ['is', 'are', 'am', 'be'], resposta: 'is', explicacao: 'it + is.' });
        add({ id: pre + 'int', tema: 'auxiliares', f: ['int_do_pres'], partes: [['They', 'suj'], ['have', 'vp', 'Verbo principal (ter)'], ['the ' + n, 'comp']],
          tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: `They have the ${n}.`, traducao: significado,
          resposta: [`Do they have the ${n}?`], explicacao: 'Aqui have é o verbo principal (ter), não o auxiliar. Sem AUX, criamos o do: Do they have...?' });
        add({ id: pre + 'hp', tema: 'hipotese-passado', f: ['certeza'],
          partes: [['(it)', 'suj', 'Sujeito escondido'], ['Só pode', 'modal', 'Quase certeza'], ['ter', 'have'], ['sido', 'part'], [w.pt, 'comp']],
          tipo: 'ordenar', rotulo: 'Monte a frase', traducao: `Só pode ter sido ${w.pt}! (${n})`,
          resposta: `It must have been the ${n}!`, extras: ['has', 'be'], explicacao: 'must have + been: quase certeza sobre o passado.' });
      } else if (w.classe === 'verbo' && !NAO_VERBO_COMUM.has(v.split(/\s+/)[0].toLowerCase())) {
        const v3 = terceiraPessoa(v), [v1, ...particula] = v.split(/\s+/), comFim = x => [x].concat(particula).join(' ');
        const regra3 = /^have$/i.test(v1) ? 'has' : /ies$/.test(v3.split(' ')[0]) && /y$/i.test(v1) ? 'ies' : /(s|x|z|ch|sh|o)$/i.test(v1) ? 'es' : 's';
        add({ id: pre + 'sp', tema: 'simple-present', f: [regra3], partes: [['She', 'suj'], ['___', 'vp']],
          tipo: 'escolha', rotulo: 'Complete a frase', enunciado: `Use o verbo "${v}" no presente:`, frase: 'She ___.', traducao: significado,
          opcoes: unicos([v3, v, comFim(v1 + 's'), comFim(v1 + 'es'), comFim(v1 + 'ies')]).slice(0, 4), resposta: v3,
          explicacao: `Com he, she e it, ${v} vira ${v3}.` });
        add({ id: pre + 'int', tema: 'auxiliares', f: ['int_do_pres'], partes: [['They', 'suj'], [v, 'vp']],
          tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: `They ${v}.`, traducao: significado,
          resposta: [`Do they ${v}?`], explicacao: `Sem AUX, criamos o do: Do they ${v}?` });
        add({ id: pre + 'neg', tema: 'auxiliares', f: ['neg_do_pres'], partes: [['We', 'suj'], [v, 'vp']],
          tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: `We ${v}.`, traducao: significado,
          resposta: [`We do not ${v}.`], explicacao: `Sem AUX, criamos o do antes do not: We do not (don't) ${v}.` });
        if (w.passado) {
          add({ id: pre + 'past', tema: 'simple-past', f: ['afirmativa'], partes: [['She', 'suj'], ['___', 'vp'], ['yesterday', 'comp']],
            tipo: 'escolha', rotulo: 'Complete a frase', enunciado: `Use o verbo "${v}" no passado:`, frase: 'She ___ yesterday.', traducao: significado,
            opcoes: unicos([w.passado, v, v3, comFim(v1 + 'ed')]).slice(0, 4), resposta: w.passado,
            explicacao: `No passado, ${v} vira ${w.passado}.` });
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
      // 5. Palavra da aula do American T: classificar o jeito do T.
      const jeitoT = JEITOS_T[normalizar(w.en)];
      if (jeitoT) {
        const fraseT = w.exemplo && new RegExp('\\b' + reEsc(n) + '\\b', 'i').test(w.exemplo) ? w.exemplo : `The word is ${w.en}.`;
        add({ id: pre + 'amt', tema: 'american-t', f: [jeitoT.chave], tipo: 'escolha', rotulo: 'O som do T',
          enunciado: `Ouça a frase. Em "${w.en}", o que acontece com o T?`, frase: fraseT, traducao: significado,
          opcoes: ['Dropping: o T some', 'Flapping: vira D rapidinho', 'Glottal stop: trava na garganta', 'Reducing: fica fraquinho'],
          resposta: jeitoT.resposta, explicacao: jeitoT.explicacao });
      }
    });
    return (geradosCache = out);
  }
  const geradosDoTema = id => exerciciosDasPalavras().filter(e => e.tema === id);

  /* ---------------- ditado (listening) ---------------- */
  // Exercício de ditado gerado a partir de uma frase conhecida: a frase não
  // aparece, só o áudio. O id é o do exercício de origem, para a revisão
  // espaçada ser a mesma.
  const comoDitado = (origem, frase, traducao) => Object.assign({}, origem, {
    tipo: 'ditado', rotulo: 'Ditado · Listening & Writing',
    fraseDitado: frase, traducaoDitado: traducao || '', frase: null, enunciado: null, partes: null, f: []
  });
  function ditadosPossiveis() {
    const porIdDitado = new Map();
    const add = d => { if (d && d.fraseDitado && !porIdDitado.has(d.id)) porIdDitado.set(d.id, d); };
    todosExercicios().forEach(e => {
      if (e.tipo === 'ordenar') add(comoDitado(e, e.resposta, e.traducao));
      else if (e.tipo === 'escolha' && e.frase && e.frase.includes('___')) {
        add(comoDitado(e, e.frase.replace('___', e.resposta), e.traducao));
      } else if (e.tipo === 'escrever' && !e.somenteLacuna) {
        const resp = [].concat(e.resposta)[0];
        if (resp && resp.trim().split(/\s+/).length > 2) {
          add(comoDitado(e, resp, /Traduza/.test(e.rotulo || '') ? e.frase : ''));
        }
      }
    });
    // Exemplos das palavras do My Words (mesmo id do exercício de completar o exemplo).
    PAL.forEach(w => {
      if (w.exemplo) add(comoDitado(
        { id: `w-${w.id}-ex`, tema: 'vocab', minha: true, palavra: w.en }, w.exemplo, w.exemploPt));
    });
    return [...porIdDitado.values()];
  }

  /* ---------------- treino de hoje ---------------- */
  // Ordem estável dentro do dia: o cartão e a sessão mostram a mesma composição.
  const ordemDoDia = lista => lista.slice().sort((a, b) =>
    hashTexto(hoje() + '|' + a.id) - hashTexto(hoje() + '|' + b.id));
  // Monta a sessão do dia: até 2 de ditado, revisões vencidas com prioridade e
  // exercícios novos (preferindo o último tema); faltando de um grupo, completa
  // com os outros. Sem repetir exercício.
  function montarTreinoHoje() {
    const total = P.tamanhoSessao;
    const todos = todosExercicios();
    const usados = new Set();
    const pegar = (lista, n) => {
      const fora = [];
      for (const e of lista) {
        if (fora.length >= n) break;
        if (!usados.has(e.id)) { usados.add(e.id); fora.push(e); }
      }
      return fora;
    };
    const venc = ordemDoDia(vencidos());
    const novosBrutos = todos.filter(e => !P.acertos[e.id] && !P.erros[e.id]);
    const novos = ordemDoDia(novosBrutos.filter(e => e.tema === P.ultimoTema))
      .concat(ordemDoDia(novosBrutos.filter(e => e.tema !== P.ultimoTema)));
    const ditados = ordemDoDia(ditadosPossiveis());
    const resto = ordemDoDia(todos);

    const nDitado = Math.min(2, total, ditados.length);
    const restante = total - nDitado;
    const alvoNovos = restante >= 4 ? Math.max(2, Math.round(restante / 4)) : (restante > 0 ? 1 : 0);
    let revisoes = pegar(venc, Math.max(0, restante - alvoNovos));
    let novosSel = pegar(novos, restante - revisoes.length);
    if (revisoes.length + novosSel.length < restante) {
      revisoes = revisoes.concat(pegar(venc, restante - revisoes.length - novosSel.length));
    }
    let ditadosSel = pegar(ditados, nDitado);
    let lista = revisoes.concat(novosSel, ditadosSel);
    if (lista.length < total) {
      // Completa com novos, vencidos restantes e, por fim, qualquer exercício
      // (esses últimos contam como revisão no cartão).
      const extraNovos = pegar(novos, total - lista.length);
      novosSel = novosSel.concat(extraNovos);
      lista = lista.concat(extraNovos);
      const extraRev = pegar(venc.concat(resto), total - lista.length);
      revisoes = revisoes.concat(extraRev);
      lista = lista.concat(extraRev);
    }
    if (lista.length < total) {
      const extraDitado = pegar(ditados, total - lista.length);
      ditadosSel = ditadosSel.concat(extraDitado);
      lista = lista.concat(extraDitado);
    }
    return {
      lista: embaralhar(lista),
      revisoes: revisoes.length,
      novos: novosSel.length,
      ditados: ditadosSel.length
    };
  }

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

  // Cartão "Treino de hoje" (prévia do Gemini): composição da sessão do dia,
  // com barra segmentada e chips de legenda.
  function cartaoTreinoHoje() {
    const t = montarTreinoHoje();
    const seg = (n, classe) => n ? `<span class="seg ${classe}" style="flex:${n}"></span>` : '';
    const chip = (n, classe, rotulo) => n ? `<span class="chip-comp ${classe}">${n} ${rotulo}</span>` : '';
    const partes = [
      t.revisoes ? `${t.revisoes} ${t.revisoes === 1 ? 'revisão vencida' : 'revisões vencidas'}` : '',
      t.novos ? `${t.novos} ${t.novos === 1 ? 'novo' : 'novos'}` : '',
      t.ditados ? `${t.ditados} de ditado` : ''
    ].filter(Boolean).join(' · ');
    return `
      <div class="cartao treino-hoje">
        <div class="th-corpo">
          <div class="th-titulo">${SVG_CALENDARIO}<h2>Treino de hoje</h2><span class="selo-diario">DIÁRIO</span></div>
          <p class="th-linha">${partes || 'Nenhum exercício por enquanto.'}</p>
          <div class="barra-comp" role="img" aria-label="${esc(partes)}">
            ${seg(t.revisoes, 'rev')}${seg(t.novos, 'nov')}${seg(t.ditados, 'dit')}
          </div>
          <div class="chips-comp">
            ${chip(t.revisoes, 'rev', t.revisoes === 1 ? 'revisão vencida' : 'revisões vencidas')}
            ${chip(t.novos, 'nov', t.novos === 1 ? 'novo' : 'novos')}
            ${chip(t.ditados, 'dit', 'de ditado')}
          </div>
        </div>
        <a class="btn laranja th-comecar" href="#/practice/today">Começar →</a>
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
    const agora = Date.now();
    if (existente) Object.assign(existente, dados, { mod: agora });
    else PAL.unshift(Object.assign({ id: novoId(), data: hoje(), criado: agora }, dados, { mod: agora }));
  }

  function paginaPalavras() {
    let edicao = null, filtro = '';
    conteudo.innerHTML = `
      <div class="pagina">
        <h1 class="titulo-ico">${ico('licoes')} My Words</h1>
        <p class="sub">Palavras novas que você está aprendendo. O site cria exercícios de vocabulário com elas e as usa nos temas, quando combinam com a regra (adjetivos com be, verbos com do e com o particípio, substantivos com "It must have been...").</p>

        <form class="cartao form-pal" id="form-pal" autocomplete="off">
          <h2 class="secao" id="form-tit" style="margin:0">Nova palavra</h2>
          <div class="linha-nova">
            <input class="campo" id="p-en" required placeholder="Palavra em inglês (ex.: tired)" aria-label="Palavra em inglês">
            <button class="btn laranja" type="submit" id="p-salvar">Adicionar</button>
          </div>
          <p class="aviso" id="p-status">O significado, o tipo, o passado e o particípio (verbos) e um exemplo com tradução são buscados automaticamente.</p>
          <div id="p-detalhes" hidden>
          <div class="campos">
            <label>Significado<input class="campo" id="p-pt" placeholder="ex.: cansado"></label>
            <label>Tipo<select class="campo" id="p-classe">${Object.entries(CLASSES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
            <label class="so-verbo">Passado<input class="campo" id="p-passado" placeholder="ex.: bought"></label>
            <label class="so-verbo">Particípio<input class="campo" id="p-participio" placeholder="ex.: bought"></label>
            <label class="largo">Exemplo em inglês (opcional)<input class="campo" id="p-exemplo" placeholder="ex.: I was tired after the game."></label>
            <label class="largo">Tradução do exemplo (opcional)<input class="campo" id="p-exemploPt" placeholder="ex.: Eu estava cansado depois do jogo."></label>
          </div>
          <div class="acoes"><button class="btn claro" type="button" id="p-rebuscar">Buscar de novo</button><button class="btn claro" type="button" id="p-cancelar">Cancelar</button></div>
          </div>
        </form>

        <div class="aviso-conta" id="aviso-conta"></div>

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
            <div><b>Copiar a lista</b><p>Envie ao Claude para que as próximas aulas usem as suas palavras.</p></div>
            <button class="btn claro pequeno" id="pal-copiar">Copiar lista</button>
          </div>
          <div class="linha-config" style="display:grid">
            <div><b>Colar uma lista</b><p>Uma palavra em inglês por linha; o resto é buscado automaticamente. Também aceita a lista copiada acima (<code>${esc(CAMPOS_TXT)}</code>).</p></div>
            <textarea class="campo" id="pal-importar" rows="4" placeholder="tired&#10;buy&#10;table"></textarea>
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
        const [pa, pp] = formasVerbo(f('p-en').value.trim().replace(/^to\s+/i, ''));
        if (!f('p-passado').value.trim()) f('p-passado').value = pa;
        if (!f('p-participio').value.trim()) f('p-participio').value = pp;
      }
    };
    f('p-classe').onchange = ajustarVerbo;
    const status = (txt, erro) => { f('p-status').textContent = txt; f('p-status').classList.toggle('erro', !!erro); };
    const mostrarDetalhes = on => { f('p-detalhes').hidden = !on; };
    const preencher = d => { campos.forEach(c => { f('p-' + c).value = d[c] || ''; }); ajustarVerbo(); };
    const ocupado = on => { f('p-salvar').disabled = on; f('p-rebuscar').disabled = on; f('p-salvar').textContent = on ? 'Buscando...' : (edicao ? 'Salvar' : 'Adicionar'); };

    const limpar = () => {
      edicao = null; f('form-pal').reset(); f('form-tit').textContent = 'Nova palavra';
      mostrarDetalhes(false); ocupado(false);
    };
    f('p-cancelar').onclick = () => { limpar(); status(''); };
    f('p-rebuscar').onclick = async () => {
      const en = f('p-en').value.trim();
      if (!en) return;
      ocupado(true); status('Buscando...');
      const d = await buscarDados(en);
      ocupado(false);
      if (d) { preencher(d); status('Dados buscados de novo. Confira e clique em Salvar.'); }
      else status('Não foi possível buscar agora (sem conexão?). Preencha os campos.', true);
    };
    f('form-pal').onsubmit = async ev => {
      ev.preventDefault();
      const en = f('p-en').value.trim();
      if (!en) return;
      // Edição (ou preenchimento manual): grava o que está nos campos.
      if (!f('p-detalhes').hidden) {
        const d = {};
        campos.forEach(c => { d[c] = f('p-' + c).value.trim(); });
        if (!d.pt) { status('Preencha o significado.', true); f('p-pt').focus(); return; }
        if (d.classe !== 'verbo') { d.passado = ''; d.participio = ''; }
        gravarPalavra(d, edicao); salvarPal(); limpar(); desenhar();
        status(`"${d.en}" salva.`); f('p-en').focus();
        return;
      }
      // Nova palavra: só o inglês; o resto é buscado.
      const ja = PAL.find(w => normalizar(w.en) === normalizar(en.replace(/^to\s+/i, '')));
      if (ja) { status(`"${ja.en}" já está na lista (${ja.pt}).`, true); return; }
      ocupado(true); status(`Buscando "${en}"...`);
      const d = await buscarDados(en);
      ocupado(false);
      if (!d) {
        status('Não foi possível buscar os dados agora (sem conexão?). Preencha abaixo e clique em Adicionar.', true);
        f('p-classe').value = 'outro'; mostrarDetalhes(true); ajustarVerbo(); f('p-pt').focus();
        return;
      }
      gravarPalavra(d); salvarPal(); limpar(); desenhar();
      status(`"${d.en}" adicionada: ${d.pt} (${CLASSES[d.classe]}). Se algo estiver errado, clique em Editar.`);
      f('p-en').focus();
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
              <small class="uso">${certos}/${meus.length} exercícios acertados${nosTemas.length ? ` · aparece em ${esc(nosTemas.join(', '))}` : ''}</small>
            </div>
            <div class="item-acoes">
              <button class="btn-ouvir pequeno" data-falar="${esc(w.exemplo ? `${w.en}. ${w.exemplo}` : w.en)}" title="Ouvir a palavra${w.exemplo ? ' e o exemplo' : ''}">${SVG_SOM}<span>Ouvir</span></button>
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
        f('form-tit').textContent = `Editar "${w.en}"`; mostrarDetalhes(true); ocupado(false); status('Altere o que precisar e clique em Salvar.');
        ajustarVerbo(); f('form-pal').scrollIntoView({ behavior: 'smooth' }); f('p-en').focus();
      } else if (rm) {
        const w = PAL.find(x => x.id === rm.dataset.remover);
        if (!w || !confirm(`Remover "${w.en}" e os exercícios criados com ela?`)) return;
        PAL = PAL.filter(x => x !== w); REMOV.push({ id: w.id, removido: true, mod: Date.now() }); salvarPal();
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
    f('pal-importar-btn').onclick = async () => {
      const linhas = f('pal-importar').value.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      if (!linhas.length) return;
      const btn = f('pal-importar-btn'), msg = f('pal-import-msg');
      let ok = 0, falhas = [];
      btn.disabled = true;
      for (let k = 0; k < linhas.length; k++) {
        const partes = linhas[k].split('|').map(s => s.trim());
        const m = partes[0].match(/^(.+?)\s*[=:]\s*(.+)$/);
        if (m) {
          const classe = classeDeTexto(partes[1]);
          gravarPalavra({ en: m[1].trim(), pt: m[2].trim(), classe,
            passado: classe === 'verbo' ? (partes[2] || '') : '', participio: classe === 'verbo' ? (partes[3] || '') : '',
            exemplo: partes[4] || '', exemploPt: partes[5] || '' });
          ok++;
        } else {
          msg.textContent = `Buscando ${k + 1} de ${linhas.length}: ${partes[0]}...`;
          const d = await buscarDados(partes[0]);
          if (d) { gravarPalavra(d); ok++; } else falhas.push(partes[0]);
        }
      }
      btn.disabled = false;
      if (ok) salvarPal();
      if (!$('#pal-importar')) return; // saiu da página durante a busca
      f('pal-importar').value = falhas.join('\n');
      desenhar();
      msg.textContent = `${ok} palavra(s) incluída(s).${falhas.length ? ` Não foi possível buscar ${falhas.length}; elas ficaram no campo para tentar de novo.` : ''}`;
    };

    function desenharAviso() {
      const el = $('#aviso-conta');
      if (!el) return;
      el.className = 'aviso-conta' + (USUARIO ? (estadoSync.erro ? ' erro' : ' ok') : '');
      el.innerHTML = USUARIO
        ? esc(estadoSync.txt || 'As palavras ficam salvas na sua conta.')
        : 'As palavras estão só neste navegador. <a href="#/account">Entre ou crie uma conta</a> para salvá-las, junto com o seu progresso.';
    }
    aoSincronizar = () => { if (!$('#lista-pal')) return; desenhar(); desenharAviso(); };

    desenhar();
    desenharAviso();
    sincronizar();
  }

  /* ---------------- conta ---------------- */
  const TRADUZ_ERRO = m => {
    m = String(m || '');
    if (/Invalid login credentials/i.test(m)) return 'E-mail ou senha incorretos.';
    if (/Email not confirmed/i.test(m)) return 'Confirme o seu e-mail primeiro: abra o link que enviamos e depois entre aqui.';
    if (/already registered|already been registered/i.test(m)) return 'Esse e-mail já tem conta. Use "Entrar".';
    if (/Password should be at least/i.test(m)) return 'A senha precisa ter pelo menos 6 caracteres.';
    if (/rate limit|too many/i.test(m)) return 'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.';
    if (/valid email|invalid format/i.test(m)) return 'Digite um e-mail válido.';
    if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return 'Sem conexão com a internet.';
    return m;
  };
  let modoConta = 'entrar';

  function paginaConta() {
    conteudo.innerHTML = `<div class="pagina"><div class="conta-pagina" id="conta"></div></div>`;
    const el = $('#conta');
    aoSincronizar = () => { if ($('#conta')) desenharConta(); };
    function desenharConta() {
      if (!sb) {
        el.innerHTML = `<div class="cartao conta-cartao"><h1>Account</h1><p class="aviso erro">Não foi possível carregar o sistema de contas. Verifique a internet e recarregue a página.</p></div>`;
        return;
      }
      if (USUARIO && recuperandoSenha) {
        el.innerHTML = `
          <div class="cartao conta-cartao">
            <h1>Nova senha</h1>
            <form class="conta-form" id="conta-nova" autocomplete="on">
              <label>Nova senha (mínimo de 6 caracteres)<input class="campo" type="password" id="c-nova" minlength="6" required autocomplete="new-password"></label>
              <button class="btn laranja" type="submit">Salvar nova senha</button>
              <p class="aviso" id="c-msg"></p>
            </form>
          </div>`;
        $('#conta-nova').onsubmit = async ev => {
          ev.preventDefault();
          const { error } = await sb.auth.updateUser({ password: $('#c-nova').value });
          if (error) { $('#c-msg').textContent = TRADUZ_ERRO(error.message); $('#c-msg').classList.add('erro'); return; }
          recuperandoSenha = false; desenharConta();
        };
        return;
      }
      if (USUARIO) {
        const acertados = Object.keys(P.acertos).length;
        el.innerHTML = `
          <div class="cartao conta-cartao">
            <div class="conta-perfil">
              <span class="avatar grande-av">${esc(nomeConta().charAt(0))}</span>
              <div><h1>${esc(nomeConta())}</h1><div class="sub">${esc(USUARIO.email || '')}</div></div>
            </div>
            <div class="conta-salvo">
              <div><b>${PAL.length}</b><span>palavras</span></div>
              <div><b>${P.xp.toLocaleString('en-US')}</b><span>XP</span></div>
              <div><b>${acertados}</b><span>exercícios acertados</span></div>
              <div><b>${sequenciaAtual()}</b><span>dias seguidos</span></div>
            </div>
            <p class="aviso-conta ${estadoSync.erro ? 'erro' : 'ok'}">${esc(estadoSync.txt || 'Palavras e progresso ficam salvos na sua conta.')}</p>
            <p class="sub">Entre com este e-mail em qualquer navegador ou aparelho para continuar de onde parou.</p>
            <div class="acoes">
              <button class="btn claro pequeno" id="conta-sync">Sincronizar agora</button>
              <button class="btn claro pequeno" id="conta-sair">Sair</button>
            </div>
          </div>`;
        $('#conta-sync').onclick = () => sincronizar();
        $('#conta-sair').onclick = async () => {
          const ok = await sincronizar();
          if (!ok && !confirm('Não foi possível salvar as últimas mudanças na conta. Sair mesmo assim? Elas serão perdidas.')) return;
          if (ok && !confirm('Sair da conta neste navegador? Palavras e progresso continuam salvos na conta e saem deste navegador.')) return;
          await sb.auth.signOut();
          PAL = []; REMOV = []; salvarLocal();
          P = padrao(); gravarProgresso(); atualizarTopo();
          estadoSync = { txt: '', erro: false };
          desenharConta();
        };
        return;
      }
      const criar = modoConta === 'criar';
      el.innerHTML = `
        <div class="cartao conta-cartao">
          <div class="conta-cab">
            <img class="conta-logo" src="imagens/icones/logo.webp" alt="">
            <h1>${criar ? 'Criar conta' : 'Entrar'}</h1>
            <p class="sub">Salve as suas palavras e o seu progresso (XP, dias seguidos, acertos) e continue de qualquer navegador ou aparelho.</p>
          </div>
          <div class="abas-conta">
            <button class="${criar ? '' : 'ativa'}" data-modo="entrar" type="button">Entrar</button>
            <button class="${criar ? 'ativa' : ''}" data-modo="criar" type="button">Criar conta</button>
          </div>
          <form class="conta-form" id="conta-form" autocomplete="on">
            <label>E-mail<input class="campo" type="email" id="c-email" required autocomplete="email" autocapitalize="off" spellcheck="false"></label>
            <label>Senha${criar ? ' (mínimo de 6 caracteres)' : ''}<input class="campo" type="password" id="c-senha" minlength="6" required autocomplete="${criar ? 'new-password' : 'current-password'}"></label>
            <button class="btn laranja" type="submit" id="c-btn">${criar ? 'Criar conta' : 'Entrar'}</button>
            ${criar ? '' : '<button class="link" type="button" id="c-esqueci">Esqueci a senha</button>'}
            <p class="aviso" id="c-msg"></p>
          </form>
          ${PAL.length || P.xp ? '<p class="aviso">O que você já fez neste navegador vai junto para a conta.</p>' : ''}
        </div>`;
      el.querySelectorAll('[data-modo]').forEach(b => b.onclick = () => { modoConta = b.dataset.modo; desenharConta(); });
      const msg = (t, erro) => { $('#c-msg').textContent = t; $('#c-msg').classList.toggle('erro', !!erro); };
      const voltar = location.origin + location.pathname;
      $('#conta-form').onsubmit = async ev => {
        ev.preventDefault();
        const email = $('#c-email').value.trim(), senha = $('#c-senha').value;
        $('#c-btn').disabled = true; msg(criar ? 'Criando a conta...' : 'Entrando...');
        try {
          if (criar) {
            const { data, error } = await sb.auth.signUp({ email, password: senha, options: { emailRedirectTo: voltar } });
            if (error) throw error;
            if (data.user && Array.isArray(data.user.identities) && !data.user.identities.length) throw new Error('already registered');
            if (!data.session) {
              modoConta = 'entrar'; desenharConta();
              $('#c-email').value = email;
              msg(`Conta criada. Enviamos um e-mail para ${email}: abra o link de confirmação e você volta para o site já conectado.`);
              return;
            }
          } else {
            const { error } = await sb.auth.signInWithPassword({ email, password: senha });
            if (error) throw error;
          }
        } catch (e) {
          msg(TRADUZ_ERRO(e.message), true);
          // E-mail ainda não confirmado: oferece reenviar o link.
          if (/Email not confirmed/i.test(e.message)) {
            const r = document.createElement('button');
            r.type = 'button'; r.className = 'link'; r.textContent = 'Reenviar o e-mail de confirmação';
            r.onclick = async () => {
              const { error } = await sb.auth.resend({ type: 'signup', email, options: { emailRedirectTo: voltar } });
              msg(error ? TRADUZ_ERRO(error.message) : `Enviamos de novo o e-mail de confirmação para ${email}. Abra o link e você volta para o site já conectado.`, !!error);
              r.remove();
            };
            $('#c-msg').after(r);
          }
        }
        const b = $('#c-btn'); if (b) b.disabled = false;
      };
      const esq = $('#c-esqueci');
      if (esq) esq.onclick = async () => {
        const email = $('#c-email').value.trim();
        if (!email) { msg('Digite o seu e-mail acima e clique de novo em "Esqueci a senha".', true); return; }
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: voltar });
        msg(error ? TRADUZ_ERRO(error.message) : `Enviamos um e-mail para ${email} com o link para criar uma nova senha.`, !!error);
      };
    }
    desenharConta();
    sincronizar();
  }

  function paginaDashboard() {
    const ultimo = porId(P.ultimoTema);
    const revisao = listaRevisao().length;
    conteudo.innerHTML = `
      <div class="pagina">
        ${USUARIO ? '' : `<a class="faixa-conta" href="#/account">${ico('estrela')}<span><b>Salve o seu progresso.</b> Entre ou crie uma conta para guardar XP, acertos e palavras e continuar em qualquer aparelho.</span><span class="btn pequeno">Entrar</span></a>`}
        ${cartaoTreinoHoje()}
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
            ${revisao ? `<a class="btn claro" href="#/practice/review">Revisão de hoje (${revisao})</a>` : ''}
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
    const venc = vencidos().length;
    const revisao = listaRevisao().length;
    conteudo.innerHTML = `
      <div class="pagina">
        <h1>Practice</h1>
        <p class="sub">Sessões de ${P.tamanhoSessao} exercícios. Os que você ainda não acertou aparecem primeiro.</p>
        ${cartaoTreinoHoje()}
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
            <div class="tema-topo"><span class="tema-ico-svg">${SVG_FONE}</span><h3>Ditado</h3></div>
            <p>Ouça a frase em inglês e digite o que entendeu, sem ver o texto.</p>
            <div class="acoes"><a class="btn pequeno" href="#/practice/listening">Começar</a></div>
          </div>
          <div class="cartao tema">
            <div class="tema-topo">${ico('revisao', 'tema-ico')}<h3>Revisão de hoje</h3></div>
            <p>${venc ? `${venc} exercício(s) com a revisão vencida.` : revisao ? `${revisao} exercício(s) que você errou e ainda não acertou.` : 'Nenhuma revisão vencida. Muito bem!'}</p>
            <div class="acoes">${revisao ? '<a class="btn pequeno" href="#/practice/review">Revisar</a>' : '<button class="btn pequeno" disabled>Revisar</button>'}</div>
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
            <div><b>Apagar progresso</b><p>Zera XP, dias seguidos, acertos, erros e a revisão espaçada deste navegador.</p></div>
            <button class="btn perigo pequeno" id="cfg-zerar">Apagar</button>
          </div>
        </div>
        <p class="sub" style="margin:0">${USUARIO ? 'O progresso fica salvo na sua conta.' : 'O progresso fica salvo somente neste navegador. <a href="#/account">Entre na sua conta</a> para guardá-lo.'}</p>
      </div>`;
    $('#cfg-tam').onchange = e => { P.tamanhoSessao = +e.target.value; salvar(); };
    $('#cfg-zerar').onclick = () => {
      if (!confirm('Apagar todo o progresso? Não é possível desfazer.')) return;
      P = padrao(); P.zerado = Date.now(); salvar(); atualizarTopo(); paginaConfig();
    };
  }

  /* ---------------- sessão de exercícios ---------------- */
  let S = null; // sessão atual

  function iniciarSessao(modo) {
    let lista, titulo, pronta = false;
    if (modo === 'review') {
      lista = embaralhar(listaRevisao());
      titulo = 'Revisão de hoje';
      pronta = true;
    } else if (modo === 'today') {
      lista = montarTreinoHoje().lista;
      titulo = 'Treino de hoje';
      pronta = true;
    } else if (modo === 'listening') {
      lista = embaralhar(ditadosPossiveis()).slice(0, P.tamanhoSessao);
      titulo = 'Ditado';
      pronta = true;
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
    if (!pronta) {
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
    } else if (e.tipo === 'ditado') {
      // Ditado: a frase não aparece; só os botões de ouvir e o campo.
      corpo = `
        <div class="ditado-acoes">
          <button type="button" class="btn laranja btn-ditado" data-falar="${esc(e.fraseDitado)}">${SVG_SOM}<span>Ouvir a frase</span></button>
          <button type="button" class="btn claro btn-ditado" data-falar="${esc(e.fraseDitado)}" data-velocidade="0.7">${SVG_TARTARUGA}<span>Ouvir devagar</span></button>
        </div>
        <input class="campo" id="resp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Digite o que você ouviu, em inglês…">`;
    }

    const fraseHtml = e.frase && !e.esconderFrase ? `<div class="frase">${comLacuna(e.frase)}</div>` : '';
    const paraOuvir = e.tipo === 'ditado' ? null : fraseParaOuvir(e);
    const ouvirHtml = paraOuvir ? `<div class="ouvir-linha">${btnOuvir(paraOuvir, 'Ouvir')}</div>` : '';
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
          ${e.tipo === 'ditado' ? '<div class="ex-enunciado">Ouça a frase e digite o que você entendeu:</div>' : ''}
          ${fraseHtml}
          ${ouvirHtml}
          ${e.traducao && !ehTraducao ? `<div class="traducao">${esc(e.traducao)}</div>` : ''}
          ${blocoFormulas(e)}
          ${corpo}
          <div id="feedback"></div>
          <div class="acoes-ex"><button class="btn" id="btn-acao" disabled>Check Answer</button>${e.tipo === 'ditado' ? '<button class="btn claro" id="btn-pular">Pular</button>' : ''}</div>
        </div>
      </div>`;

    const btn = $('#btn-acao');
    if (e.tipo === 'escolha') {
      conteudo.querySelectorAll('.opcao').forEach(b => b.onclick = () => {
        if (S.respondido) return;
        conteudo.querySelectorAll('.opcao').forEach(x => x.classList.remove('sel'));
        b.classList.add('sel'); S.resposta = S.opcoes[+b.dataset.k]; btn.disabled = false;
      });
    } else if (e.tipo === 'escrever' || e.tipo === 'ditado') {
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
    const pular = $('#btn-pular');
    if (pular) pular.onclick = () => { if (!S.respondido) avancar(); }; // pular não registra resposta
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
    } else if (e.tipo === 'escrever' || e.tipo === 'ditado') {
      const campo = $('#resp');
      dada = campo.value;
      correta = e.tipo === 'ditado' ? e.fraseDitado : [].concat(e.resposta)[0];
      certo = confere(dada, e.tipo === 'ditado' ? [correta] : e.resposta);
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
    // A revisão é registrada antes de marcar acerto/erro, para a migração
    // suave não tratar um exercício novo como acerto antigo.
    const voltaEm = registrarRevisao(e.id, certo);
    if (certo) {
      S.certas++; S.xp += ganho; P.xp += ganho; P.certas++;
      P.acertos[e.id] = true; delete P.erros[e.id];
    } else {
      P.erros[e.id] = true;
    }
    salvar(); atualizarTopo();

    const fraseAudio = fraseCorreta(e, correta);
    const chipsFeedback = `
      <div class="chips-feedback">
        ${fraseAudio ? btnOuvir(fraseAudio, 'Ouvir a frase', 'chip-acao') : ''}
        <span class="chip-acao estatico">${SVG_CALENDARIO}<span>Volta para revisão ${voltaEm === 1 ? 'amanhã' : `em ${voltaEm} dias`}</span></span>
      </div>`;
    $('#feedback').innerHTML = `
      <div class="feedback ${certo ? 'certa' : 'errada'}">
        <div class="titulo">${certo ? `✓ Correct answer! +${ganho} XP` : '✕ Not quite.'}${certo && fraseAudio ? ` <span class="resp">${esc(fraseAudio)}</span>` : ''}</div>
        ${certo ? '' : `<div>Resposta correta: <span class="resp">${esc(correta)}</span></div>`}
        ${e.tipo === 'ditado' && e.traducaoDitado ? `<div class="expl">${esc(e.traducaoDitado)}</div>` : ''}
        ${e.explicacao && e.tipo !== 'ditado' ? `<div class="expl"><b>Explanation:</b> ${esc(e.explicacao)}</div>` : ''}
        ${chipsFeedback}
      </div>`;
    const pular = $('#btn-pular');
    if (pular) pular.hidden = true;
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
    const revisao = listaRevisao().length;
    conteudo.innerHTML = `
      <div class="pagina">
        <div class="cartao resultado">
          <div class="grande">${emoji}</div>
          <h1>${esc(S.titulo)}: sessão concluída</h1>
          <div class="nota">${S.certas}/${total}</div>
          <p style="color:var(--suave)">${pct}% de acertos · +${S.xp} XP</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
            <button class="btn laranja" id="de-novo">Praticar de novo</button>
            ${revisao ? `<a class="btn claro" href="#/practice/review">Revisão de hoje (${revisao})</a>` : ''}
            <a class="btn claro" href="#/dashboard">Dashboard</a>
          </div>
        </div>
      </div>`;
    const modo = S.modo;
    $('#de-novo').onclick = () => (modo === 'review' && !listaRevisao().length) ? (location.hash = '#/practice') : iniciarSessao(modo);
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
    S = null; aoSincronizar = null;
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* sem voz */ }
    const pagAtual = () => (location.hash.replace(/^#\/?/, '') || 'dashboard').split('/')[0];
    if (['dashboard', 'profile'].includes(pagAtual())) { const esta = pagAtual(); aoSincronizar = () => { if (!S && !sincronizando && pagAtual() === esta) rota(); }; }
    // Retorno do e-mail de confirmação ou de nova senha: o Supabase lê os dados do endereço.
    if (/access_token=|error_description=/.test(location.hash)) { paginaDashboard(); return; }
    if (pag === 'lessons') paginaLicoes(arg);
    else if (pag === 'practice') arg ? iniciarSessao(arg) : paginaPratica();
    else if (pag === 'profile') paginaPerfil();
    else if (pag === 'settings') paginaConfig();
    else if (pag === 'words') paginaPalavras();
    else if (pag === 'account') paginaConta();
    else { document.querySelector('#menu a[data-id="dashboard"]').classList.add('ativo'); paginaDashboard(); }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', rota);
  // Link para a página atual (ex.: "Revisão de hoje" ao fim de uma revisão) não dispara hashchange.
  document.addEventListener('click', ev => {
    const a = ev.target.closest('a[href^="#/"]');
    if (a && a.getAttribute('href') === location.hash) { ev.preventDefault(); rota(); }
  });
  garantirRevisao();
  atualizarTopo();
  rota();
  atualizarConta();
})();
