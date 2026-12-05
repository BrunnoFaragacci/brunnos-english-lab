/* Tema: Auxiliary Foundations
   Tipos de exercício: "escolha" (alternativas), "escrever" (resposta digitada) e "ordenar" (montar a frase).
   Em "escrever", basta uma forma da resposta: contrações (doesn't, isn't, can't...) são aceitas automaticamente. */
(window.BEL_TEMAS = window.BEL_TEMAS || []).push({
  id: 'auxiliares',
  titulo: 'Auxiliary Foundations',
  icone: 'auxiliares', // arquivo em imagens/icones (sem .webp)
  cor: '#fdebd3',
  resumo: 'be, have, do, can, could, may, might, must, shall, should, will, would · afirmativa, negativa e interrogativa',

  // Fórmulas mostradas no nível Easy. Cada exercício indica as suas em "f".
  formulas: {
    pres: 'PRESENT: Apply the simple present to the AUX. If there\'s no AUX, apply to the main verb.',
    past: 'PAST: Apply the simple past to the AUX. If there\'s no AUX, apply to the main verb.',
    int: 'INTERROGATIVE: invert AUX and SUBJECT. If there\'s no AUX, create a "do" and repeat.',
    neg: 'NEGATIVE: negate the AUX with the word "not". If there\'s no AUX, create a "do" and repeat.'
  },
  formulasPadrao: ['pres', 'past', 'int', 'neg'],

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
    { id: 'aux-e1', f: ['int'], tipo: 'escolha', rotulo: 'Escolha o auxiliar', frase: '___ she here?', traducao: 'Ela está aqui?',
      opcoes: ['Is', 'Does', 'Do', 'Are'], resposta: 'Is',
      explicacao: 'A frase já tem AUX (be: "She is here"). Na interrogativa, basta inverter: Is she here?' },
    { id: 'aux-e2', f: ['pres', 'neg'], tipo: 'escolha', rotulo: 'Escolha o auxiliar', frase: 'He ___ live in Santos.', traducao: 'Ele não mora em Santos.',
      opcoes: ['does not', 'do not', 'not', 'is not'], resposta: 'does not',
      explicacao: 'Sem AUX, criamos o "do". Com he/she/it no presente, ele vira "does": He does not live.' },
    { id: 'aux-e3', f: ['pres', 'int'], tipo: 'escolha', rotulo: 'Escolha o auxiliar', frase: '___ they live in Santos?', traducao: 'Eles moram em Santos?',
      opcoes: ['Do', 'Does', 'Are', 'Did'], resposta: 'Do',
      explicacao: '"They live" não tem AUX; criamos o "do" (they → do) e invertemos: Do they live in Santos?' },
    { id: 'aux-e4', f: ['past', 'neg'], tipo: 'escolha', rotulo: 'Escolha o auxiliar', frase: 'They ___ not live in Santos.', traducao: 'Eles não moravam em Santos.',
      opcoes: ['did', 'do', 'does', 'were'], resposta: 'did',
      explicacao: 'No passado sem AUX, o "do" recebe o simple past: did. O verbo volta à forma base: did not live.' },
    { id: 'aux-e5', f: ['past', 'int'], tipo: 'escolha', rotulo: 'Escolha a forma correta', frase: 'Did he ___ in Santos?', traducao: 'Ele morava em Santos?',
      opcoes: ['live', 'lived', 'lives', 'living'], resposta: 'live',
      explicacao: 'O "did" já carrega o passado; o verbo principal fica na forma base: Did he live...?' },
    { id: 'aux-e6', f: ['pres', 'neg'], tipo: 'escolha', rotulo: 'Escolha a forma correta', frase: 'She ___ not work on Mondays.', traducao: 'Ela não trabalha às segundas.',
      opcoes: ['does', 'do', 'is', 'did'], resposta: 'does',
      explicacao: 'Presente, terceira pessoa (she), sem AUX: She does not work.' },
    { id: 'aux-e7', f: ['neg', 'int'], tipo: 'escolha', rotulo: 'Encontre o AUX', enunciado: 'Qual é o auxiliar da frase "She can speak English"?',
      opcoes: ['can', 'speak', 'She', 'não há auxiliar'], resposta: 'can',
      explicacao: '"can" é auxiliar. Por isso: She cannot speak English / Can she speak English?' },
    { id: 'aux-e8', f: ['neg', 'int'], tipo: 'escolha', rotulo: 'Encontre o AUX', enunciado: 'Qual é o auxiliar da frase "He plays soccer"?',
      opcoes: ['não há auxiliar', 'plays', 'He', 'soccer'], resposta: 'não há auxiliar',
      explicacao: 'Não há AUX. Na negativa e na interrogativa, criamos o "do": He does not play / Does he play?' },
    { id: 'aux-e9', f: [], tipo: 'escolha', rotulo: 'Regra', enunciado: 'Na interrogativa, se a frase não tem AUX, o que fazemos?',
      opcoes: ['Criamos um "do" e invertemos com o sujeito', 'Colocamos "not" depois do verbo', 'Invertemos o verbo principal e o sujeito', 'Só colocamos o ponto de interrogação'],
      resposta: 'Criamos um "do" e invertemos com o sujeito',
      explicacao: 'INTERROGATIVE: inverta AUX e SUJEITO. Sem AUX, crie um "do" e repita.' },
    { id: 'aux-e10', f: ['neg'], tipo: 'escolha', rotulo: 'Escolha a frase correta', enunciado: 'Qual é a negativa correta de "They have finished"?',
      opcoes: ['They have not finished.', 'They do not have finished.', 'They not have finished.', 'They did not finished.'],
      resposta: 'They have not finished.',
      explicacao: '"have" já é o AUX; basta negar com "not": They have not finished.' },
    { id: 'aux-e11', f: ['pres', 'int'], tipo: 'escolha', rotulo: 'Escolha a frase correta', enunciado: 'Qual é a interrogativa correta de "She works here"?',
      opcoes: ['Does she work here?', 'Does she works here?', 'Works she here?', 'Do she work here?'],
      resposta: 'Does she work here?',
      explicacao: 'Sem AUX: cria-se o "do" (she → does) e o verbo volta à forma base: Does she work here?' },

    // ---- transformar ----
    { id: 'aux-t1', f: ['pres', 'neg'], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'He lives in Santos.',
      resposta: ['He does not live in Santos.'], explicacao: 'Sem AUX → cria-se o "do" (does) + not + verbo na forma base.' },
    { id: 'aux-t2', f: ['pres', 'int'], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'He lives in Santos.',
      resposta: ['Does he live in Santos?'], explicacao: 'Cria-se o "do" (does), inverte-se com o sujeito e o verbo volta à forma base.' },
    { id: 'aux-t3', f: ['int'], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'She is here.',
      resposta: ['Is she here?'], explicacao: '"is" é o AUX; basta inverter com o sujeito.' },
    { id: 'aux-t4', f: ['past', 'neg'], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'They lived in Santos.',
      resposta: ['They did not live in Santos.'], explicacao: 'Passado sem AUX → did + not + verbo na forma base.' },
    { id: 'aux-t5', f: ['past', 'int'], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'They lived in Santos.',
      resposta: ['Did they live in Santos?'], explicacao: 'Passado sem AUX → Did + sujeito + verbo na forma base.' },
    { id: 'aux-t6', f: ['neg'], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'She can speak English.',
      resposta: ['She cannot speak English.'], explicacao: '"can" é o AUX: can + not = cannot (ou can\'t).' },
    { id: 'aux-t7', f: ['int'], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'She can speak English.',
      resposta: ['Can she speak English?'], explicacao: 'Inverte-se o AUX "can" com o sujeito.' },
    { id: 'aux-t8', f: ['int'], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'It will rain tomorrow.',
      resposta: ['Will it rain tomorrow?'], explicacao: '"will" é o AUX; basta inverter.' },
    { id: 'aux-t9', f: ['pres', 'neg'], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'She works on Mondays.',
      resposta: ['She does not work on Mondays.'], explicacao: 'Sem AUX → does + not + work (forma base).' },
    { id: 'aux-t10', f: ['past', 'int'], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na INTERROGATIVA:', frase: 'They played soccer.',
      resposta: ['Did they play soccer?'], explicacao: 'Passado sem AUX → Did + they + play.' },
    { id: 'aux-t11', f: ['neg'], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'He should study more.',
      resposta: ['He should not study more.'], explicacao: '"should" é o AUX: should not (shouldn\'t).' },
    { id: 'aux-t12', f: ['neg'], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'He is studying.',
      resposta: ['He is not studying.'], explicacao: '"is" é o AUX: is not (isn\'t).' },

    // ---- traduzir ----
    { id: 'aux-tr1', f: ['neg'], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Ela não está aqui.',
      resposta: ['She is not here.'], explicacao: 'be (is) + not: She is not here / She isn\'t here.' },
    { id: 'aux-tr2', f: ['pres', 'neg'], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Ele não mora em Santos.',
      resposta: ['He does not live in Santos.'], explicacao: 'Sem AUX → does not live.' },
    { id: 'aux-tr3', f: ['past', 'int'], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Eles moravam em Santos?',
      resposta: ['Did they live in Santos?'], explicacao: 'Passado sem AUX → Did they live...?' },
    { id: 'aux-tr4', f: ['pres', 'int'], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Você mora em Santos?',
      resposta: ['Do you live in Santos?'], explicacao: 'you → do: Do you live in Santos?' },

    // ---- montar a frase ----
    { id: 'aux-o1', f: ['pres', 'int'], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Ele mora em Santos?',
      resposta: 'Does he live in Santos?', extras: ['lives', 'Do'], explicacao: 'Does + sujeito + verbo na forma base.' },
    { id: 'aux-o2', f: ['past', 'neg'], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Eles não moravam em Santos.',
      resposta: 'They did not live in Santos.', extras: ['lived'], explicacao: 'did + not + verbo na forma base.' },
    { id: 'aux-o3', f: ['int'], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Ela pode vir amanhã?',
      resposta: 'Can she come tomorrow?', extras: ['Does'], explicacao: '"can" é o AUX: basta inverter com o sujeito.' }
  ]
});
