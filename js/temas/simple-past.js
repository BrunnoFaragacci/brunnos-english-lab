/* Tema: Simple Past (aulas de dezembro de 2026: Simple Past + pronúncia do -ED). Formato explicado no README. */
(window.BEL_TEMAS = window.BEL_TEMAS || []).push({
  id: 'simple-past',
  titulo: 'Simple Past',
  icone: 'simple-past',
  cor: '#e6e2fb',
  resumo: 'I worked, she went · did e didn\'t + verbo normal · was e were · o som do -ed: /id/, /t/ ou /d/',

  formulas: {
    afirmativa: {
      titulo: 'Afirmativa: sujeito + verbo no passado (sem auxiliar)',
      blocos: [['Sujeito', 'suj'], ['Verbo no passado', 'vp'], ['Resto da frase', 'comp']],
      dica: 'Na afirmativa não entra auxiliar e o verbo é o mesmo para todo mundo: I worked, she worked, they worked. Nada de -s na terceira pessoa.',
      exemplo: [['He', 'suj'], ['ate', 'vp', 'eat vira ate'], ['last night', 'comp']]
    },
    negativa: {
      titulo: 'Negativa: didn\'t + verbo normal',
      blocos: [['Sujeito', 'suj'], ['didn\'t', 'aux', 'Auxiliar (did + not)'], ['Verbo normal', 'vp'], ['Resto da frase', 'comp']],
      dica: 'Quem mostra o passado é o didn\'t. Por isso o verbo volta à forma normal: didn\'t go (nunca "didn\'t went").',
      exemplo: [['I', 'suj'], ['didn\'t', 'aux', 'Auxiliar'], ['live', 'vp', 'verbo normal'], ['in Brazil', 'comp']]
    },
    pergunta: {
      titulo: 'Pergunta: Did + sujeito + verbo normal?',
      blocos: [['Did', 'aux', 'Auxiliar'], ['Sujeito', 'suj'], ['Verbo normal', 'vp'], ['Resto da frase', 'comp'], ['?', 'pont']],
      dica: 'A pergunta começa com Did e o verbo fica na forma normal: Did he eat...? (nunca "Did he ate...?").',
      exemplo: [['Did', 'aux', 'Auxiliar'], ['you', 'suj'], ['live', 'vp', 'verbo normal'], ['in Brazil', 'comp'], ['?', 'pont']]
    },
    waswere: {
      titulo: 'To be no passado: was e were',
      blocos: [['Sujeito', 'suj'], ['was / were', 'aux', 'To be no passado'], ['Resto da frase', 'comp']],
      dica: 'O to be é a exceção: was com I, he, she e it; were com you, we e they. Negativa: wasn\'t / weren\'t. Pergunta: Was she...? Were you...?',
      exemplo: [['She', 'suj'], ['was', 'aux', 'To be (she)'], ['French', 'comp']]
    },
    ortografia: {
      titulo: 'Escrevendo o -ed: as regrinhas',
      blocos: [['Verbo', 'vp'], ['+ ED', 'comp', 'regra geral']],
      dica: 'Regra geral: verbo + ED (worked, jumped). Termina em E: só + D (lived, liked). Consoante + Y: tire o Y e ponha IED (studied). Irregulares fogem da regra: saw, ate, went, met.',
      exemplo: [['She', 'suj'], ['studied', 'vp', 'study vira studied'], ['English', 'comp']]
    },
    pronuncia: {
      titulo: 'Pronúncia do -ED: /id/, /t/ ou /d/',
      blocos: [['Som de T ou D', 'aux', 'vira /id/'], ['Som sem vibração', 'vp', 'vira /t/'], ['Som com vibração', 'comp', 'vira /d/']],
      dica: 'Olhe o último som do verbo (sem o -ed). Terminou em som de T ou D: /id/ e ganha uma sílaba (wanted, needed). Som sem vibração na garganta (p, k, f, sh, ch, s): /t/ (helped, watched). Som com vibração (l, n, r, v, g, b, m, vogal): /d/ (called, loved). Nos dois últimos casos, nada de sílaba extra: helped é uma sílaba só.',
      exemplo: [['She', 'suj'], ['wanted', 'vp', 'want termina em T: /id/'], ['a coffee', 'comp']]
    }
  },
  formulasPadrao: ['afirmativa', 'negativa', 'pergunta'],

  licao: `
    <h3>Para que serve</h3>
    <p class="pt">O simple past fala de coisas que já terminaram, num momento definido do passado.</p>
    <table>
      <tr><th>Uso</th><th>Exemplo</th></tr>
      <tr><td class="pt">Uma ação concluída no passado</td><td class="en">We saw a movie last week.</td></tr>
      <tr><td class="pt">Várias ações concluídas, em sequência</td><td class="en">I finished work, walked to the beach and met my friends.</td></tr>
      <tr><td class="pt">Uma duração no passado que já acabou</td><td class="en">She lived in Paris for eight years.</td></tr>
      <tr><td class="pt">Hábitos do passado</td><td class="en">They collected comic books when they were kids.</td></tr>
    </table>
    <h3>As três dicas</h3>
    <div class="regra"><b>1.</b> Cada verbo tem <b>uma forma só</b> no passado, para todos os sujeitos. A exceção é o <span class="en">to be</span>, que tem duas: <span class="en">was</span> e <span class="en">were</span>.</div>
    <div class="regra"><b>2.</b> Na pergunta e na negativa, quem mostra o passado é o <span class="en">did / didn't</span> — e o verbo fica na <b>forma normal</b>.</div>
    <div class="regra"><b>3.</b> Na afirmativa <b>não entra auxiliar</b> e o verbo não muda na terceira pessoa: <span class="en">she worked</span> (sem -s).</div>
    <h3>Estrutura: verbos</h3>
    <table>
      <tr><th></th><th>Fórmula</th><th>Exemplos</th></tr>
      <tr><td class="pt">Pergunta</td><td class="en">Did + sujeito + verbo normal</td><td class="en">Did you live in Brazil?<br>Did he eat last night?</td></tr>
      <tr><td class="pt">Afirmativa</td><td class="en">Sujeito + verbo no passado</td><td class="en">I lived in Brazil.<br>He ate last night.</td></tr>
      <tr><td class="pt">Negativa</td><td class="en">Sujeito + didn't + verbo normal</td><td class="en">I didn't live in Brazil.<br>He didn't eat last night.</td></tr>
    </table>
    <h3>Estrutura: to be</h3>
    <table>
      <tr><th></th><th>Fórmula</th><th>Exemplos</th></tr>
      <tr><td class="pt">Pergunta</td><td class="en">Was/Were + sujeito + ...</td><td class="en">Were you hungry?<br>Was she French?</td></tr>
      <tr><td class="pt">Afirmativa</td><td class="en">Sujeito + was/were + ...</td><td class="en">I was hungry.<br>She was French.</td></tr>
      <tr><td class="pt">Negativa</td><td class="en">Sujeito + wasn't/weren't + ...</td><td class="en">I wasn't hungry.<br>She wasn't French.</td></tr>
    </table>
    <p class="pt"><span class="en">was</span> com I, he, she e it; <span class="en">were</span> com you, we e they.</p>
    <h3>Escrevendo o passado dos verbos regulares</h3>
    <div class="regra"><b>Regra geral:</b> verbo + <b>ED</b>. <span class="en">work → worked, jump → jumped, start → started</span></div>
    <div class="regra"><b>Termina em E:</b> só acrescente <b>D</b>. <span class="en">live → lived, like → liked</span></div>
    <div class="regra"><b>Termina em consoante + Y:</b> tire o Y e ponha <b>IED</b>. <span class="en">study → studied, justify → justified</span></div>
    <div class="regra"><b>Bônus:</b> alguns verbos curtos dobram a última consoante: <span class="en">stop → stopped</span>.</div>
    <p class="pt">Os irregulares são exceção e estão na lista de verbos irregulares — sempre confira nela: <span class="en">see → saw, eat → ate, go → went, meet → met</span>.</p>
    <h3>Pronúncia do -ED: /id/, /t/ ou /d/</h3>
    <p class="pt">O som do -ed depende do <b>último som do verbo</b> (antes do -ed). Coloque os dedos no pescoço e sinta: som com vibração na garganta é <b>voiced</b>; sem vibração, <b>voiceless</b>.</p>
    <table>
      <tr><th>Som do -ed</th><th>Quando</th><th>Exemplos</th></tr>
      <tr><td class="en">/id/</td><td class="pt">O verbo termina em som de <b>T</b> ou <b>D</b>. Ganha uma sílaba extra.</td><td class="en">wanted, needed, started, painted, decided</td></tr>
      <tr><td class="en">/t/</td><td class="pt">O verbo termina em som <b>sem vibração</b> (p, k, f, gh, sh, ch, ss, c, x).</td><td class="en">helped, looked, laughed, washed, watched, kissed, danced, fixed</td></tr>
      <tr><td class="en">/d/</td><td class="pt">O verbo termina em som <b>com vibração</b> (l, n, r, g, v, z, b, m ou vogal).</td><td class="en">called, cleaned, offered, damaged, loved, used, amazed, rubbed, claimed, played</td></tr>
    </table>
    <div class="regra"><b>Só o /id/ ganha sílaba:</b> <span class="en">wan-ted</span> tem duas sílabas, mas <span class="en">helped</span> e <span class="en">cleaned</span> têm uma só. Nada de falar "help-id" ou "clean-id".</div>
    <p class="pt">Exceções: estes adjetivos com -ed se pronunciam com /id/: <span class="en">aged, blessed, crooked, naked, wicked, wretched</span>.</p>
  `,

  exercicios: [
    // ---- afirmativa: regulares e irregulares ----
    { id: 'past-1', f: ['afirmativa'], partes: [['She', 'suj'], ['___', 'vp'], ['yesterday', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "work" no passado:', frase: 'She ___ yesterday.', traducao: 'Ela trabalhou ontem.',
      opcoes: ['worked', 'works', 'work', 'working'], resposta: 'worked', explicacao: 'Afirmativa no passado: verbo + ED, sem auxiliar e sem -s. She worked.' },
    { id: 'past-2', f: ['afirmativa'], partes: [['We', 'suj'], ['___', 'vp'], ['a movie last week', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "see" no passado:', frase: 'We ___ a movie last week.', traducao: 'Nós vimos um filme semana passada.',
      opcoes: ['saw', 'seed', 'see', 'sees'], resposta: 'saw', explicacao: 'see é irregular: o passado é saw. Não existe "seed" como passado de see.' },
    { id: 'past-3', f: ['afirmativa'], partes: [['He', 'suj'], ['___', 'vp'], ['last night', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "eat" no passado:', frase: 'He ___ last night.', traducao: 'Ele comeu ontem à noite.',
      opcoes: ['ate', 'eated', 'eat', 'eats'], resposta: 'ate', explicacao: 'eat é irregular: o passado é ate.' },
    { id: 'past-4', f: ['afirmativa'], partes: [['They', 'suj'], ['___', 'vp'], ['to the beach last Sunday', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "go" no passado:', frase: 'They ___ to the beach last Sunday.', traducao: 'Eles foram à praia no domingo passado.',
      opcoes: ['went', 'goed', 'go', 'goes'], resposta: 'went', explicacao: 'go é irregular: o passado é went.' },
    { id: 'past-5', f: ['afirmativa'], partes: [['I', 'suj'], ['___', 'vp'], ['my friends at the gym', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "meet" no passado:', frase: 'I ___ my friends at the gym.', traducao: 'Eu encontrei meus amigos na academia.',
      opcoes: ['met', 'meeted', 'meet', 'meets'], resposta: 'met', explicacao: 'meet é irregular: o passado é met.' },

    // ---- negativa e pergunta com did ----
    { id: 'past-6', f: ['negativa'], partes: [['He', 'suj'], ['ate', 'vp', 'Verbo no passado'], ['last night', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'He ate last night.',
      resposta: ['He did not eat last night.'], explicacao: 'Na negativa entra o didn\'t e o verbo volta à forma normal: ate vira eat. He didn\'t eat last night.' },
    { id: 'past-7', f: ['negativa'], partes: [['She', 'suj'], ['lived', 'vp', 'Verbo no passado'], ['in Brazil', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'She lived in Brazil.',
      resposta: ['She did not live in Brazil.'], explicacao: 'didn\'t + verbo normal: She didn\'t live in Brazil.' },
    { id: 'past-8', f: ['negativa'], partes: [['I', 'suj'], ['___', 'aux', 'Auxiliar + verbo'], ['to the gym yesterday', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', frase: 'I ___ to the gym yesterday.', traducao: 'Eu não fui à academia ontem.',
      opcoes: ['didn\'t go', 'didn\'t went', 'don\'t went', 'not went'], resposta: 'didn\'t go', explicacao: 'Quem mostra o passado é o didn\'t; o verbo fica normal: didn\'t go. "Didn\'t went" é o erro clássico.' },
    { id: 'past-9', f: ['pergunta'], partes: [['He', 'suj'], ['ate', 'vp', 'Verbo no passado'], ['last night', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'He ate last night.',
      resposta: ['Did he eat last night?'], explicacao: 'Pergunta começa com Did e o verbo volta à forma normal: Did he eat last night?' },
    { id: 'past-10', f: ['pergunta'], partes: [['You', 'suj'], ['lived', 'vp', 'Verbo no passado'], ['in Brazil', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'You lived in Brazil.',
      resposta: ['Did you live in Brazil?'], explicacao: 'Did + sujeito + verbo normal: Did you live in Brazil?' },
    { id: 'past-11', f: ['pergunta'], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Ela assistiu ao jogo ontem à noite?',
      resposta: 'Did she watch the game last night?', extras: ['watched', 'does'], explicacao: 'Did + she + watch (verbo normal). O passado já está no Did.' },

    // ---- to be no passado: was / were ----
    { id: 'past-12', f: ['waswere'], partes: [['She', 'suj'], ['___', 'aux', 'To be no passado'], ['tired yesterday', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "to be" no passado:', frase: 'She ___ tired yesterday.', traducao: 'Ela estava cansada ontem.',
      opcoes: ['was', 'were', 'is', 'did'], resposta: 'was', explicacao: 'she + was.' },
    { id: 'past-13', f: ['waswere'], partes: [['They', 'suj'], ['___', 'aux', 'To be no passado'], ['at home last night', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "to be" no passado:', frase: 'They ___ at home last night.', traducao: 'Eles estavam em casa ontem à noite.',
      opcoes: ['were', 'was', 'are', 'did'], resposta: 'were', explicacao: 'they + were.' },
    { id: 'past-14', f: ['waswere'], partes: [['She', 'suj'], ['was', 'aux', 'To be no passado'], ['French', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'She was French.',
      resposta: ['She was not French.'], explicacao: 'Com o to be, o not vem logo depois: She wasn\'t French.' },
    { id: 'past-15', f: ['waswere'], partes: [['You', 'suj'], ['were', 'aux', 'To be no passado'], ['hungry', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'You were hungry.',
      resposta: ['Were you hungry?'], explicacao: 'Com o to be, basta inverter: Were you hungry?' },
    { id: 'past-16', f: ['waswere'], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Ele estava no trabalho ontem?',
      resposta: 'Was he at work yesterday?', extras: ['were', 'did'], explicacao: 'he + was; na pergunta, o was vem antes do sujeito.' },

    // ---- ortografia do -ed e usos ----
    { id: 'past-17', f: ['ortografia'], partes: [['She', 'suj'], ['___', 'vp'], ['English last night', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "study" no passado:', frase: 'She ___ English last night.', traducao: 'Ela estudou inglês ontem à noite.',
      opcoes: ['studied', 'studyed', 'studies', 'study'], resposta: 'studied', explicacao: 'study termina em consoante (d) + Y: tire o Y e ponha IED.' },
    { id: 'past-18', f: ['ortografia'], partes: [['They', 'suj'], ['___', 'vp'], ['in Santos for ten years', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "live" no passado:', frase: 'They ___ in Santos for ten years.', traducao: 'Eles moraram em Santos por dez anos.',
      opcoes: ['lived', 'liveed', 'livd', 'living'], resposta: 'lived', explicacao: 'live já termina em E: só acrescente D.' },
    { id: 'past-19', f: ['ortografia'], partes: [['The bus', 'suj', 'Sujeito (= it)'], ['___', 'vp'], ['at the corner', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "stop" no passado:', frase: 'The bus ___ at the corner.', traducao: 'O ônibus parou na esquina.',
      opcoes: ['stopped', 'stoped', 'stops', 'stoping'], resposta: 'stopped', explicacao: 'Bônus: stop é curto e termina em consoante depois de vogal, então dobra a última letra: stopped.' },
    { id: 'past-20', f: ['ortografia'], partes: [['She', 'suj'], ['studies', 'vp'], ['English every day', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Passe para o PASSADO, trocando "every day" por "yesterday":', frase: 'She studies English every day.',
      resposta: ['She studied English yesterday.'], explicacao: 'studies volta a study e ganha o -ed com a regrinha do Y: studied.' },
    { id: 'past-21', f: ['afirmativa'], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Nós vimos um filme semana passada.',
      resposta: ['We saw a movie last week.'], explicacao: 'see no passado é saw; semana passada = last week.' },
    { id: 'past-22', f: ['negativa'], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Eu não fui à academia ontem.',
      resposta: ['I did not go to the gym yesterday.'], explicacao: 'Negativa no passado: didn\'t + verbo normal (go, não went).' },
    { id: 'past-23', f: ['afirmativa'], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Ela morou em Paris por oito anos.',
      resposta: 'She lived in Paris for eight years.', extras: ['lives', 'did'], explicacao: 'Duração no passado que já acabou: lived, sem auxiliar.' },
    { id: 'past-24', f: [], tipo: 'escolha', rotulo: 'Complete a frase', frase: 'They collected comic books ___ .', traducao: 'Eles colecionavam gibis quando eram crianças.',
      opcoes: ['when they were kids', 'every day', 'tomorrow', 'right now'], resposta: 'when they were kids', explicacao: 'collected é passado: combina com "when they were kids" (hábito do passado), não com every day, tomorrow ou right now.' },

    // ---- pronúncia do -ED (ouça a frase e escolha o som) ----
    { id: 'past-25', f: ['pronuncia'], tipo: 'escolha', rotulo: 'Pronúncia do -ED', enunciado: 'Ouça a frase. Como soa o -ED de "wanted"?', frase: 'She wanted a coffee.', traducao: 'Ela queria um café.',
      opcoes: ['/id/', '/t/', '/d/'], resposta: '/id/', explicacao: 'want termina em som de T: o -ed soa /id/ e ganha uma sílaba (wan-ted).' },
    { id: 'past-26', f: ['pronuncia'], tipo: 'escolha', rotulo: 'Pronúncia do -ED', enunciado: 'Ouça a frase. Como soa o -ED de "watched"?', frase: 'He watched a movie last night.', traducao: 'Ele assistiu a um filme ontem à noite.',
      opcoes: ['/t/', '/id/', '/d/'], resposta: '/t/', explicacao: 'watch termina em som de CH, sem vibração na garganta: o -ed soa /t/, sem sílaba extra.' },
    { id: 'past-27', f: ['pronuncia'], tipo: 'escolha', rotulo: 'Pronúncia do -ED', enunciado: 'Ouça a frase. Como soa o -ED de "called"?', frase: 'I called my friend yesterday.', traducao: 'Eu liguei para o meu amigo ontem.',
      opcoes: ['/d/', '/t/', '/id/'], resposta: '/d/', explicacao: 'call termina em som de L, com vibração: o -ed soa /d/, sem sílaba extra.' },
    { id: 'past-28', f: ['pronuncia'], tipo: 'escolha', rotulo: 'Pronúncia do -ED', enunciado: 'Ouça a frase. Como soa o -ED de "needed"?', frase: 'I needed to buy some milk.', traducao: 'Eu precisei comprar leite.',
      opcoes: ['/id/', '/d/', '/t/'], resposta: '/id/', explicacao: 'need termina em som de D: o -ed soa /id/ e ganha uma sílaba (nee-ded).' },
    { id: 'past-29', f: ['pronuncia'], tipo: 'escolha', rotulo: 'Pronúncia do -ED', enunciado: 'Ouça a frase. Como soa o -ED de "laughed"?', frase: 'They laughed a lot at the game.', traducao: 'Eles riram muito no jogo.',
      opcoes: ['/t/', '/d/', '/id/'], resposta: '/t/', explicacao: 'laugh termina em som de F, sem vibração: o -ed soa /t/.' },
    { id: 'past-30', f: ['pronuncia'], tipo: 'escolha', rotulo: 'Pronúncia do -ED', enunciado: 'Ouça a frase. Como soa o -ED de "loved"?', frase: 'She loved the tennis match.', traducao: 'Ela adorou a partida de tênis.',
      opcoes: ['/d/', '/id/', '/t/'], resposta: '/d/', explicacao: 'love termina em som de V, com vibração: o -ed soa /d/.' },
    { id: 'past-31', f: ['pronuncia'], tipo: 'escolha', rotulo: 'Pronúncia do -ED', enunciado: 'Ouça a frase. Como soa o -ED de "painted"?', frase: 'Anna painted a beautiful picture.', traducao: 'A Anna pintou um quadro lindo.',
      opcoes: ['/id/', '/t/', '/d/'], resposta: '/id/', explicacao: 'paint termina em som de T: o -ed soa /id/ e ganha uma sílaba (pain-ted).' },
    { id: 'past-32', f: ['pronuncia'], tipo: 'escolha', rotulo: 'Pronúncia do -ED', enunciado: 'Ouça a frase. Como soa o -ED de "cleaned"?', frase: 'She cleaned the entire house.', traducao: 'Ela limpou a casa inteira.',
      opcoes: ['/d/', '/id/', '/t/'], resposta: '/d/', explicacao: 'clean termina em som de N, com vibração: o -ed soa /d/. Uma sílaba só, nada de "clean-id".' }
  ]
});
