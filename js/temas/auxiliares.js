/* Tema: Auxiliary Foundations
   Tipos de exercício: "escolha" (alternativas), "escrever" (resposta digitada) e "ordenar" (montar a frase).
   Em "escrever", basta uma forma da resposta: contrações (doesn't, isn't, can't...) são aceitas automaticamente. */
(window.BEL_TEMAS = window.BEL_TEMAS || []).push({
  id: 'auxiliares',
  titulo: 'Auxiliary Foundations',
  icone: 'auxiliares', // arquivo em imagens/icones (sem .webp)
  cor: '#fdebd3',
  resumo: 'be, have, do, can, could, may, might, must, shall, should, will, would · afirmativa, negativa e interrogativa',

  // Nível Easy: fórmulas em blocos coloridos. Cada exercício escolhe as suas em "f";
  // "partes" divide a frase do exercício em sujeito, auxiliar, verbo etc.
  formulas: {
    int_aux: {
      titulo: 'Pergunta quando a frase JÁ TEM auxiliar',
      blocos: [['Auxiliar', 'aux'], ['Sujeito', 'suj'], ['Resto da frase', 'comp'], ['?', 'pont']],
      dica: 'Só troque de lugar: o auxiliar vai para antes do sujeito.',
      exemplo: [['Is', 'aux'], ['she', 'suj'], ['happy', 'comp'], ['?', 'pont']]
    },
    int_do_pres: {
      titulo: 'Pergunta SEM auxiliar, no presente',
      blocos: [['Do / Does', 'aux'], ['Sujeito', 'suj'], ['Verbo sem -s', 'vp'], ['Resto da frase', 'comp'], ['?', 'pont']],
      dica: 'Crie o "do" no começo: does para he, she e it; do para I, you, we e they. O verbo perde o -s.',
      exemplo: [['Does', 'aux'], ['she', 'suj'], ['play', 'vp'], ['guitar', 'comp'], ['?', 'pont']]
    },
    int_do_past: {
      titulo: 'Pergunta SEM auxiliar, no passado',
      blocos: [['Did', 'aux'], ['Sujeito', 'suj'], ['Verbo no presente', 'vp'], ['Resto da frase', 'comp'], ['?', 'pont']],
      dica: 'O "did" já mostra que é passado; por isso o verbo volta para a forma normal (watched vira watch).',
      exemplo: [['Did', 'aux'], ['you', 'suj'], ['watch', 'vp'], ['the game', 'comp'], ['?', 'pont']]
    },
    neg_aux: {
      titulo: 'Negativa quando a frase JÁ TEM auxiliar',
      blocos: [['Sujeito', 'suj'], ['Auxiliar', 'aux'], ['not', 'neg'], ['Resto da frase', 'comp']],
      dica: 'Coloque "not" logo depois do auxiliar. Pode juntar: is not = isn\'t, can not = can\'t.',
      exemplo: [['She', 'suj'], ['is', 'aux'], ['not', 'neg'], ['happy', 'comp']]
    },
    neg_do_pres: {
      titulo: 'Negativa SEM auxiliar, no presente',
      blocos: [['Sujeito', 'suj'], ['do / does', 'aux'], ['not', 'neg'], ['Verbo sem -s', 'vp'], ['Resto da frase', 'comp']],
      dica: 'Crie o "do" antes do not: does not para he, she e it; do not para os outros. O verbo perde o -s.',
      exemplo: [['She', 'suj'], ['does', 'aux'], ['not', 'neg'], ['play', 'vp'], ['guitar', 'comp']]
    },
    neg_do_past: {
      titulo: 'Negativa SEM auxiliar, no passado',
      blocos: [['Sujeito', 'suj'], ['did', 'aux'], ['not', 'neg'], ['Verbo no presente', 'vp'], ['Resto da frase', 'comp']],
      dica: 'Use did not (didn\'t) para todos. O verbo volta para a forma normal: watched vira watch.',
      exemplo: [['I', 'suj'], ['did', 'aux'], ['not', 'neg'], ['watch', 'vp'], ['the game', 'comp']]
    },
    achar: {
      titulo: 'Como achar o auxiliar',
      blocos: [['be · have · do · can · could · may · might · must · shall · should · will · would', 'aux']],
      dica: 'Se uma dessas palavras aparece antes do verbo principal, ela é o auxiliar. Se nenhuma aparece, a frase não tem auxiliar e, na negativa ou na pergunta, ganha um do, does ou did.',
      exemplo: [['She', 'suj'], ['can', 'aux'], ['swim', 'vp']]
    }
  },
  formulasPadrao: ['int_aux', 'neg_aux'],

  licao: `
    <h3>Os auxiliares</h3>
    <div class="chips">
      <span class="chip">be</span><span class="chip">have</span><span class="chip">do</span><span class="chip">can</span>
      <span class="chip">could</span><span class="chip">may</span><span class="chip">might</span><span class="chip">must</span>
      <span class="chip">shall</span><span class="chip">should</span><span class="chip">will</span><span class="chip">would</span>
    </div>
    <h3>As quatro regras</h3>
    <div class="regra"><b>PRESENT:</b> aplique o simple present no AUX. Sem AUX, aplique no verbo principal.</div>
    <div class="regra"><b>PAST:</b> aplique o simple past no AUX. Sem AUX, aplique no verbo principal.</div>
    <div class="regra"><b>INTERROGATIVE:</b> inverta AUX e SUJEITO. Sem AUX, crie um "do" e repita a regra.</div>
    <div class="regra"><b>NEGATIVE:</b> negue o AUX com "not". Sem AUX, crie um "do" e repita a regra.</div>
    <h3>Exemplos</h3>
    <table>
      <tr><th></th><th>Com AUX (be)</th><th>Sem AUX (presente)</th><th>Sem AUX (passado)</th></tr>
      <tr><th>AFF</th><td class="en">She is here.</td><td class="en">He lives in Santos.</td><td class="en">They lived in Santos.</td></tr>
      <tr><th>NEG</th><td class="en">She is not here.</td><td class="en">He does not live in Santos.</td><td class="en">They did not live in Santos.</td></tr>
      <tr><th>INT</th><td class="en">Is she here?</td><td class="en">Does he live in Santos?</td><td class="en">Did they live in Santos?</td></tr>
    </table>
    <p class="pt">Quando o "do" aparece, é ele que recebe o tempo e a pessoa (does, did); o verbo principal volta à forma base: <span class="en">He lives</span> → <span class="en">He does not live</span>.</p>
  `,

  exercicios: [
    // ---- múltipla escolha ----
    { id: 'aux-e1', f: ['int_aux'], partes: [['___', 'aux'], ['she', 'suj'], ['here', 'comp'], ['?', 'pont']], tipo: 'escolha', rotulo: 'Escolha o auxiliar', frase: '___ she here?', traducao: 'Ela está aqui?',
      opcoes: ['Is', 'Does', 'Do', 'Are'], resposta: 'Is',
      explicacao: 'A frase já tem AUX (be: "She is here"). Na interrogativa, basta inverter: Is she here?' },
    { id: 'aux-e2', f: ['neg_do_pres'], partes: [['He', 'suj'], ['___', 'aux', 'Auxiliar + not'], ['live', 'vp'], ['in Santos', 'comp']], tipo: 'escolha', rotulo: 'Escolha o auxiliar', frase: 'He ___ live in Santos.', traducao: 'Ele não mora em Santos.',
      opcoes: ['does not', 'do not', 'not', 'is not'], resposta: 'does not',
      explicacao: 'Sem AUX, criamos o "do". Com he/she/it no presente, ele vira "does": He does not live.' },
    { id: 'aux-e3', f: ['int_do_pres'], partes: [['___', 'aux'], ['they', 'suj'], ['live', 'vp'], ['in Santos', 'comp'], ['?', 'pont']], tipo: 'escolha', rotulo: 'Escolha o auxiliar', frase: '___ they live in Santos?', traducao: 'Eles moram em Santos?',
      opcoes: ['Do', 'Does', 'Are', 'Did'], resposta: 'Do',
      explicacao: '"They live" não tem AUX; criamos o "do" (they → do) e invertemos: Do they live in Santos?' },
    { id: 'aux-e4', f: ['neg_do_past'], partes: [['They', 'suj'], ['___', 'aux'], ['not', 'neg'], ['live', 'vp'], ['in Santos', 'comp']], tipo: 'escolha', rotulo: 'Escolha o auxiliar', frase: 'They ___ not live in Santos.', traducao: 'Eles não moravam em Santos.',
      opcoes: ['did', 'do', 'does', 'were'], resposta: 'did',
      explicacao: 'No passado sem AUX, o "do" recebe o simple past: did. O verbo volta à forma base: did not live.' },
    { id: 'aux-e5', f: ['int_do_past'], partes: [['Did', 'aux'], ['he', 'suj'], ['___', 'vp'], ['in Santos', 'comp'], ['?', 'pont']], tipo: 'escolha', rotulo: 'Escolha a forma correta', frase: 'Did he ___ in Santos?', traducao: 'Ele morava em Santos?',
      opcoes: ['live', 'lived', 'lives', 'living'], resposta: 'live',
      explicacao: 'O "did" já carrega o passado; o verbo principal fica na forma base: Did he live...?' },
    { id: 'aux-e6', f: ['neg_do_pres'], partes: [['She', 'suj'], ['___', 'aux'], ['not', 'neg'], ['work', 'vp'], ['on Mondays', 'comp']], tipo: 'escolha', rotulo: 'Escolha a forma correta', frase: 'She ___ not work on Mondays.', traducao: 'Ela não trabalha às segundas.',
      opcoes: ['does', 'do', 'is', 'did'], resposta: 'does',
      explicacao: 'Presente, terceira pessoa (she), sem AUX: She does not work.' },
    { id: 'aux-e7', f: ['achar'], tipo: 'escolha', rotulo: 'Encontre o AUX', enunciado: 'Qual é o auxiliar da frase "She can speak English"?',
      opcoes: ['can', 'speak', 'She', 'não há auxiliar'], resposta: 'can',
      explicacao: '"can" é auxiliar. Por isso: She cannot speak English / Can she speak English?' },
    { id: 'aux-e8', f: ['achar'], tipo: 'escolha', rotulo: 'Encontre o AUX', enunciado: 'Qual é o auxiliar da frase "He plays soccer"?',
      opcoes: ['não há auxiliar', 'plays', 'He', 'soccer'], resposta: 'não há auxiliar',
      explicacao: 'Não há AUX. Na negativa e na interrogativa, criamos o "do": He does not play / Does he play?' },
    { id: 'aux-e9', f: [], tipo: 'escolha', rotulo: 'Regra', enunciado: 'Na interrogativa, se a frase não tem AUX, o que fazemos?',
      opcoes: ['Criamos um "do" e invertemos com o sujeito', 'Colocamos "not" depois do verbo', 'Invertemos o verbo principal e o sujeito', 'Só colocamos o ponto de interrogação'],
      resposta: 'Criamos um "do" e invertemos com o sujeito',
      explicacao: 'INTERROGATIVE: inverta AUX e SUJEITO. Sem AUX, crie um "do" e repita.' },
    { id: 'aux-e10', f: ['neg_aux'], partes: [['They', 'suj'], ['have', 'aux'], ['finished', 'vp']], tipo: 'escolha', rotulo: 'Escolha a frase correta', enunciado: 'Qual é a negativa correta de "They have finished"?',
      opcoes: ['They have not finished.', 'They do not have finished.', 'They not have finished.', 'They did not finished.'],
      resposta: 'They have not finished.',
      explicacao: '"have" já é o AUX; basta negar com "not": They have not finished.' },
    { id: 'aux-e11', f: ['int_do_pres'], partes: [['She', 'suj'], ['works', 'vp'], ['here', 'comp']], tipo: 'escolha', rotulo: 'Escolha a frase correta', enunciado: 'Qual é a interrogativa correta de "She works here"?',
      opcoes: ['Does she work here?', 'Does she works here?', 'Works she here?', 'Do she work here?'],
      resposta: 'Does she work here?',
      explicacao: 'Sem AUX: cria-se o "do" (she → does) e o verbo volta à forma base: Does she work here?' },

    // ---- transformar ----
    { id: 'aux-t1', f: ['neg_do_pres'], partes: [['He', 'suj'], ['lives', 'vp'], ['in Santos', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'He lives in Santos.',
      resposta: ['He does not live in Santos.'], explicacao: 'Sem AUX → cria-se o "do" (does) + not + verbo na forma base.' },
    { id: 'aux-t2', f: ['int_do_pres'], partes: [['He', 'suj'], ['lives', 'vp'], ['in Santos', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'He lives in Santos.',
      resposta: ['Does he live in Santos?'], explicacao: 'Cria-se o "do" (does), inverte-se com o sujeito e o verbo volta à forma base.' },
    { id: 'aux-t3', f: ['int_aux'], partes: [['She', 'suj'], ['is', 'aux', 'Auxiliar (be)'], ['here', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'She is here.',
      resposta: ['Is she here?'], explicacao: '"is" é o AUX; basta inverter com o sujeito.' },
    { id: 'aux-t4', f: ['neg_do_past'], partes: [['They', 'suj'], ['lived', 'vp', 'Verbo principal (passado)'], ['in Santos', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'They lived in Santos.',
      resposta: ['They did not live in Santos.'], explicacao: 'Passado sem AUX → did + not + verbo na forma base.' },
    { id: 'aux-t5', f: ['int_do_past'], partes: [['They', 'suj'], ['lived', 'vp', 'Verbo principal (passado)'], ['in Santos', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'They lived in Santos.',
      resposta: ['Did they live in Santos?'], explicacao: 'Passado sem AUX → Did + sujeito + verbo na forma base.' },
    { id: 'aux-t6', f: ['neg_aux'], partes: [['She', 'suj'], ['can', 'aux'], ['speak', 'vp'], ['English', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'She can speak English.',
      resposta: ['She cannot speak English.'], explicacao: '"can" é o AUX: can + not = cannot (ou can\'t).' },
    { id: 'aux-t7', f: ['int_aux'], partes: [['She', 'suj'], ['can', 'aux'], ['speak', 'vp'], ['English', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'She can speak English.',
      resposta: ['Can she speak English?'], explicacao: 'Inverte-se o AUX "can" com o sujeito.' },
    { id: 'aux-t8', f: ['int_aux'], partes: [['It', 'suj'], ['will', 'aux'], ['rain', 'vp'], ['tomorrow', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'It will rain tomorrow.',
      resposta: ['Will it rain tomorrow?'], explicacao: '"will" é o AUX; basta inverter.' },
    { id: 'aux-t9', f: ['neg_do_pres'], partes: [['She', 'suj'], ['works', 'vp'], ['on Mondays', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'She works on Mondays.',
      resposta: ['She does not work on Mondays.'], explicacao: 'Sem AUX → does + not + work (forma base).' },
    { id: 'aux-t10', f: ['int_do_past'], partes: [['They', 'suj'], ['played', 'vp', 'Verbo principal (passado)'], ['soccer', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'They played soccer.',
      resposta: ['Did they play soccer?'], explicacao: 'Passado sem AUX → Did + they + play.' },
    { id: 'aux-t11', f: ['neg_aux'], partes: [['He', 'suj'], ['should', 'aux'], ['study', 'vp'], ['more', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'He should study more.',
      resposta: ['He should not study more.'], explicacao: '"should" é o AUX: should not (shouldn\'t).' },
    { id: 'aux-t12', f: ['neg_aux'], partes: [['He', 'suj'], ['is', 'aux', 'Auxiliar (be)'], ['studying', 'vp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'He is studying.',
      resposta: ['He is not studying.'], explicacao: '"is" é o AUX: is not (isn\'t).' },

    // ---- traduzir ----
    { id: 'aux-tr1', f: ['neg_aux'], partes: [['Ela', 'suj'], ['não', 'neg'], ['está', 'aux', 'Auxiliar (be)'], ['aqui', 'comp']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Ela não está aqui.',
      resposta: ['She is not here.'], explicacao: 'be (is) + not: She is not here / She isn\'t here.' },
    { id: 'aux-tr2', f: ['neg_do_pres'], partes: [['Ele', 'suj'], ['não', 'neg'], ['mora', 'vp'], ['em Santos', 'comp']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Ele não mora em Santos.',
      resposta: ['He does not live in Santos.'], explicacao: 'Sem AUX → does not live.' },
    { id: 'aux-tr3', f: ['int_do_past'], partes: [['Eles', 'suj'], ['moravam', 'vp', 'Verbo principal (passado)'], ['em Santos', 'comp'], ['?', 'pont']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Eles moravam em Santos?',
      resposta: ['Did they live in Santos?'], explicacao: 'Passado sem AUX → Did they live...?' },
    { id: 'aux-tr4', f: ['int_do_pres'], partes: [['Você', 'suj'], ['mora', 'vp'], ['em Santos', 'comp'], ['?', 'pont']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Você mora em Santos?',
      resposta: ['Do you live in Santos?'], explicacao: 'you → do: Do you live in Santos?' },

    // ---- montar a frase ----
    { id: 'aux-o1', f: ['int_do_pres'], partes: [['Ele', 'suj'], ['mora', 'vp'], ['em Santos', 'comp'], ['?', 'pont']], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Ele mora em Santos?',
      resposta: 'Does he live in Santos?', extras: ['lives', 'Do'], explicacao: 'Does + sujeito + verbo na forma base.' },
    { id: 'aux-o2', f: ['neg_do_past'], partes: [['Eles', 'suj'], ['não', 'neg'], ['moravam', 'vp', 'Verbo principal (passado)'], ['em Santos', 'comp']], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Eles não moravam em Santos.',
      resposta: 'They did not live in Santos.', extras: ['lived'], explicacao: 'did + not + verbo na forma base.' },
    { id: 'aux-o3', f: ['int_aux'], partes: [['Ela', 'suj'], ['pode', 'aux', 'Auxiliar (can)'], ['vir', 'vp'], ['amanhã', 'comp'], ['?', 'pont']], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Ela pode vir amanhã?',
      resposta: 'Can she come tomorrow?', extras: ['Does'], explicacao: '"can" é o AUX: basta inverter com o sujeito.' }
  ]
});
