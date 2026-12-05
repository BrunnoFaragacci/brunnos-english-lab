/* Tema: Past Hypothesis (how to speculate on the past)
   Estrutura: subject + modal + have + participle. */
(window.BEL_TEMAS = window.BEL_TEMAS || []).push({
  id: 'hipotese-passado',
  titulo: 'Past Hypothesis',
  icone: 'hipotese', // arquivo em imagens/icones (sem .webp)
  cor: '#dff3f3',
  resumo: 'subject + modal + have + participle · could have, may/might have, must have, can\'t have',

  // Nível Easy: fórmulas em blocos coloridos. Cada exercício escolhe as suas em "f";
  // "partes" divide a frase do exercício em sujeito, auxiliar, verbo etc.
  formulas: {
    estrutura: {
      titulo: 'A fórmula de toda hipótese sobre o passado',
      blocos: [['Sujeito', 'suj'], ['Modal', 'modal'], ['have', 'have'], ['Particípio', 'part'], ['Resto da frase', 'comp']],
      dica: 'O "have" nunca muda (nada de has ou had) e o verbo vai para o particípio (a forma do "tenho feito": done, been, gone).',
      exemplo: [['They', 'suj'], ['could', 'modal'], ['have', 'have'], ['called', 'part'], ['us', 'comp']]
    },
    possib: {
      titulo: 'TALVEZ tenha acontecido (possibilidade)',
      blocos: [['Sujeito', 'suj'], ['could / may / might', 'modal'], ['have', 'have'], ['Particípio', 'part']],
      dica: 'Use quando você acha que pode ter acontecido, mas não tem certeza. Em português: "pode ter", "talvez tenha".',
      exemplo: [['He', 'suj'], ['may', 'modal'], ['have', 'have'], ['lost', 'part'], ['his phone', 'comp']]
    },
    certeza: {
      titulo: 'SÓ PODE ter acontecido (quase certeza)',
      blocos: [['Sujeito', 'suj'], ['must', 'modal'], ['have', 'have'], ['Particípio', 'part']],
      dica: 'Use quando as pistas mostram que aconteceu. Em português: "deve ter", "só pode ter".',
      exemplo: [['The door', 'suj'], ['must', 'modal'], ['have', 'have'], ['been', 'part'], ['open', 'comp']]
    },
    imposs: {
      titulo: 'NÃO PODE ter acontecido (impossível)',
      blocos: [['Sujeito', 'suj'], ['can\'t', 'modal'], ['have', 'have'], ['Particípio', 'part']],
      dica: 'Use quando você tem certeza de que não aconteceu. Em português: "não pode ter".',
      exemplo: [['They', 'suj'], ['can\'t', 'modal'], ['have', 'have'], ['finished', 'part'], ['already', 'comp']]
    },
    participio: {
      titulo: 'Como formar o particípio',
      blocos: [['Verbo regular + ed', 'part'], ['Verbo irregular: forma própria', 'part']],
      dica: 'Regulares: want vira wanted, play vira played. Irregulares mais comuns: be vira been, go vira gone, see vira seen, get vira gotten, have vira had, forget vira forgotten.',
      exemplo: [['She', 'suj'], ['could', 'modal'], ['have', 'have'], ['played', 'part']]
    }
  },
  formulasPadrao: ['estrutura'],

  licao: `
    <h3>Estrutura</h3>
    <div class="regra"><b>subject + modal + present perfect</b> (have + verbo no particípio)</div>
    <table>
      <tr><th>Parte</th><th>Exemplos</th></tr>
      <tr><td>subject</td><td class="en">she, somebody, it, they...</td></tr>
      <tr><td>modal</td><td class="en">could, may, might / must / can't</td></tr>
      <tr><td>present perfect</td><td class="en">have + particípio (been, gone, wanted, rained...)</td></tr>
    </table>
    <h3>O que cada modal indica</h3>
    <table>
      <tr><th>Modal</th><th>Sentido</th><th>Exemplo</th></tr>
      <tr><td class="en">could / may / might have</td><td>possibilidade (talvez)</td><td><span class="en">It might have rained.</span><br><span class="pt">Talvez tenha chovido.</span></td></tr>
      <tr><td class="en">must have</td><td>quase certeza (só pode)</td><td><span class="en">It must have been him!</span><br><span class="pt">Só pode ter sido ele!</span></td></tr>
      <tr><td class="en">can't have</td><td>impossibilidade (não pode)</td><td><span class="en">It can't have been her dream!</span><br><span class="pt">Não pode ter sido o sonho dela!</span></td></tr>
    </table>
    <h3>Exemplos da aula</h3>
    <ul>
      <li><span class="pt">Ela deve ter ficado doente.</span> → <span class="en">She may have gotten sick.</span></li>
      <li><span class="pt">O GTA pode ter vazado no Twitter.</span> → <span class="en">GTA could have leaked on Twitter.</span></li>
      <li><span class="pt">Talvez tenha chovido.</span> → <span class="en">It might have rained.</span></li>
      <li><span class="pt">Só pode ter sido ele!</span> → <span class="en">It must have been him!</span></li>
    </ul>
    <h3>Why did Elisa choose California as a destination?</h3>
    <ul>
      <li class="en">She could have wanted to visit a friend.</li>
      <li class="en">Somebody could have invited her.</li>
      <li class="en">It can't have been her dream!</li>
      <li class="en">She may have had a secret boyfriend.</li>
      <li class="en">She might have wanted to go alone because she could've thought that her parents would've ruined her experience.</li>
    </ul>
    <p class="pt">Atenção: depois do modal, "have" nunca muda (nada de "has" ou "had"). Na fala, "could have" vira <span class="en">could've</span>.</p>
  `,

  exercicios: [
    // ---- múltipla escolha ----
    { id: 'hp-e1', f: ['possib'], partes: [['It', 'suj'], ['___', 'modal', 'Modal + have'], ['rained', 'part']], tipo: 'escolha', rotulo: 'Complete a frase', frase: 'It ___ rained.', traducao: 'Talvez tenha chovido.',
      opcoes: ['might have', 'must has', 'might had', 'can have'], resposta: 'might have', aceitas: ['may have', 'could have'],
      explicacao: '"might have rained" indica uma possibilidade no passado: modal + have + particípio.' },
    { id: 'hp-e2', f: ['certeza'], partes: [['It', 'suj'], ['___', 'modal', 'Modal + have'], ['been', 'part'], ['him', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', frase: 'It ___ been him!', traducao: 'Só pode ter sido ele!',
      opcoes: ['must have', 'might has', 'can\'t have', 'must had'], resposta: 'must have',
      explicacao: '"must have" expressa quase certeza: só pode ter sido.' },
    { id: 'hp-e3', f: ['imposs'], partes: [['It', 'suj'], ['___', 'modal', 'Modal + have'], ['been', 'part'], ['her dream', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', frase: 'It ___ been her dream!', traducao: 'Não pode ter sido o sonho dela!',
      opcoes: ['can\'t have', 'must have', 'could have', 'can\'t has'], resposta: 'can\'t have',
      explicacao: '"can\'t have" indica que algo é impossível: não pode ter sido.' },
    { id: 'hp-e4', f: ['estrutura', 'participio'], partes: [['She', 'suj'], ['may', 'modal'], ['have', 'have'], ['___', 'part'], ['a secret boyfriend', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', frase: 'She may have ___ a secret boyfriend.', traducao: 'Ela pode ter tido um namorado secreto.',
      opcoes: ['had', 'have', 'has', 'having'], resposta: 'had',
      explicacao: 'Depois de "may have" vem o particípio: had.' },
    { id: 'hp-e5', f: ['estrutura', 'participio'], partes: [['Somebody', 'suj'], ['could', 'modal'], ['have', 'have'], ['___', 'part'], ['her', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', frase: 'Somebody could have ___ her.', traducao: 'Alguém pode ter convidado ela.',
      opcoes: ['invited', 'invite', 'invites', 'inviting'], resposta: 'invited',
      explicacao: 'could have + particípio: invited.' },
    { id: 'hp-e6', f: ['possib'], partes: [['GTA', 'suj'], ['___', 'modal', 'Modal + have'], ['leaked', 'part'], ['on Twitter', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', frase: 'GTA ___ leaked on Twitter.', traducao: 'O GTA pode ter vazado no Twitter.',
      opcoes: ['could have', 'could has', 'could', 'can has'], resposta: 'could have', aceitas: ['may have', 'might have'],
      explicacao: 'Possibilidade no passado: could have leaked.' },
    { id: 'hp-e7', f: ['possib', 'certeza', 'imposs'], tipo: 'escolha', rotulo: 'Sentido', enunciado: 'Qual modal indica quase certeza sobre o passado?',
      opcoes: ['must have', 'might have', 'could have', 'can\'t have'], resposta: 'must have',
      explicacao: 'must have = só pode / deve ter (certeza). may, might, could have = talvez. can\'t have = impossível.' },
    { id: 'hp-e8', f: ['possib', 'certeza', 'imposs'], tipo: 'escolha', rotulo: 'Sentido', enunciado: 'Qual modal indica que algo é impossível no passado?',
      opcoes: ['can\'t have', 'must have', 'may have', 'could have'], resposta: 'can\'t have',
      explicacao: 'can\'t have = não pode ter (impossível).' },
    { id: 'hp-e9', f: ['estrutura'], tipo: 'escolha', rotulo: 'Especule', enunciado: 'Why did Elisa choose California as a destination? Escolha a hipótese correta.',
      opcoes: ['She could have wanted to visit a friend.', 'She could wanted to visit a friend.', 'She could has wanted to visit a friend.', 'She could have want to visit a friend.'],
      resposta: 'She could have wanted to visit a friend.',
      explicacao: 'modal + have + particípio: could have wanted.' },
    { id: 'hp-e10', f: ['estrutura'], tipo: 'escolha', rotulo: 'Especule', enunciado: 'Why did she want to go alone? Escolha a hipótese correta.',
      opcoes: ['She might have wanted some privacy.', 'She might has wanted some privacy.', 'She might have wanting some privacy.', 'She might wanted have some privacy.'],
      resposta: 'She might have wanted some privacy.',
      explicacao: '"have" não muda depois do modal, e o verbo vai para o particípio.' },
    { id: 'hp-e11', f: ['certeza', 'imposs'], tipo: 'escolha', rotulo: 'Especule', enunciado: 'A porta está aberta e ninguém tem a chave além do João. Qual frase faz mais sentido?',
      opcoes: ['João must have opened the door.', 'João can\'t have opened the door.', 'João must has opened the door.', 'João might opened the door.'],
      resposta: 'João must have opened the door.',
      explicacao: 'Só ele tem a chave: há quase certeza → must have opened.' },

    // ---- completar (digitar o particípio) ----
    { id: 'hp-c1', f: ['estrutura', 'participio'], partes: [['She', 'suj'], ['could', 'modal'], ['have', 'have'], ['___', 'part'], ['to visit a friend', 'comp']], tipo: 'escrever', rotulo: 'Complete com o particípio', enunciado: 'Verbo: want', frase: 'She could have ___ to visit a friend.',
      resposta: ['wanted'], somenteLacuna: true, explicacao: 'want → wanted (regular).' },
    { id: 'hp-c2', f: ['estrutura', 'participio'], partes: [['It', 'suj'], ['must', 'modal'], ['have', 'have'], ['___', 'part'], ['him', 'comp']], tipo: 'escrever', rotulo: 'Complete com o particípio', enunciado: 'Verbo: be', frase: 'It must have ___ him.',
      resposta: ['been'], somenteLacuna: true, explicacao: 'be → been (irregular).' },
    { id: 'hp-c3', f: ['estrutura', 'participio'], partes: [['They', 'suj'], ['may', 'modal'], ['have', 'have'], ['___', 'part'], ['to the beach', 'comp']], tipo: 'escrever', rotulo: 'Complete com o particípio', enunciado: 'Verbo: go', frase: 'They may have ___ to the beach.',
      resposta: ['gone'], somenteLacuna: true, explicacao: 'go → gone (irregular).' },
    { id: 'hp-c4', f: ['estrutura', 'participio'], partes: [['He', 'suj'], ['might', 'modal'], ['have', 'have'], ['___', 'part'], ['the keys', 'comp']], tipo: 'escrever', rotulo: 'Complete com o particípio', enunciado: 'Verbo: forget', frase: 'He might have ___ the keys.',
      resposta: ['forgotten'], somenteLacuna: true, explicacao: 'forget → forgotten (irregular).' },
    { id: 'hp-c5', f: ['estrutura', 'participio'], partes: [['She', 'suj'], ['can\'t', 'modal'], ['have', 'have'], ['___', 'part'], ['the message', 'comp']], tipo: 'escrever', rotulo: 'Complete com o particípio', enunciado: 'Verbo: see', frase: 'She can\'t have ___ the message.',
      resposta: ['seen'], somenteLacuna: true, explicacao: 'see → seen (irregular).' },
    { id: 'hp-c6', f: ['estrutura', 'participio'], partes: [['She', 'suj'], ['may', 'modal'], ['have', 'have'], ['___', 'part'], ['sick', 'comp']], tipo: 'escrever', rotulo: 'Complete com o particípio', enunciado: 'Verbo: get', frase: 'She may have ___ sick.',
      resposta: ['gotten', 'got'], somenteLacuna: true, explicacao: 'get → gotten (inglês americano) ou got (britânico).' },

    // ---- traduzir ----
    { id: 'hp-tr1', f: ['possib'], partes: [['(it)', 'suj', 'Sujeito escondido'], ['Talvez', 'modal', 'Possibilidade'], ['tenha', 'have'], ['chovido', 'part']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Talvez tenha chovido.',
      resposta: ['It might have rained.', 'It may have rained.', 'It could have rained.', 'Maybe it rained.'],
      explicacao: 'Possibilidade: It might have rained.' },
    { id: 'hp-tr2', f: ['certeza'], partes: [['(it)', 'suj', 'Sujeito escondido'], ['Só pode', 'modal', 'Certeza'], ['ter', 'have'], ['sido', 'part'], ['ele', 'comp']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Só pode ter sido ele!',
      resposta: ['It must have been him!', 'It must have been he!'], explicacao: 'Certeza: must have been.' },
    { id: 'hp-tr3', f: ['possib', 'certeza'], partes: [['Ela', 'suj'], ['deve', 'modal'], ['ter', 'have'], ['ficado', 'part'], ['doente', 'comp']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Ela deve ter ficado doente.',
      resposta: ['She may have gotten sick.', 'She must have gotten sick.', 'She might have gotten sick.', 'She may have got sick.', 'She must have got sick.', 'She might have got sick.',
                 'She may have become sick.', 'She must have become sick.', 'She must have been sick.', 'She may have been sick.'],
      explicacao: 'She may have gotten sick (ou must have, para mais certeza).' },
    { id: 'hp-tr4', f: ['possib'], partes: [['O GTA', 'suj'], ['pode', 'modal', 'Possibilidade'], ['ter', 'have'], ['vazado', 'part'], ['no Twitter', 'comp']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'O GTA pode ter vazado no Twitter.',
      resposta: ['GTA could have leaked on Twitter.', 'GTA may have leaked on Twitter.', 'GTA might have leaked on Twitter.',
                 'The GTA could have leaked on Twitter.', 'GTA could have been leaked on Twitter.'],
      explicacao: 'could have + leaked.' },
    { id: 'hp-tr5', f: ['possib'], partes: [['Alguém', 'suj'], ['pode', 'modal', 'Possibilidade'], ['ter', 'have'], ['convidado', 'part'], ['ela', 'comp']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Alguém pode ter convidado ela.',
      resposta: ['Somebody could have invited her.', 'Someone could have invited her.', 'Somebody may have invited her.', 'Someone may have invited her.',
                 'Somebody might have invited her.', 'Someone might have invited her.'],
      explicacao: 'Somebody could have invited her.' },
    { id: 'hp-tr6', f: ['imposs'], partes: [['(it)', 'suj', 'Sujeito escondido'], ['Não pode', 'modal', 'Impossível'], ['ter', 'have'], ['sido', 'part'], ['o sonho dela', 'comp']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Não pode ter sido o sonho dela!',
      resposta: ['It cannot have been her dream!'], explicacao: 'Impossibilidade: can\'t have been.' },

    // ---- reescrever ----
    { id: 'hp-r1', f: ['possib'], partes: [['Maybe', 'modal', 'Possibilidade'], ['she', 'suj'], ['missed', 'vp', 'Verbo no passado'], ['the bus', 'comp']], tipo: 'escrever', rotulo: 'Reescreva com "might have"', frase: 'Maybe she missed the bus.',
      resposta: ['She might have missed the bus.'], explicacao: 'maybe + passado → might have + particípio.' },
    { id: 'hp-r2', f: ['certeza'], partes: [['I\'m sure', 'modal', 'Certeza'], ['he', 'suj'], ['was', 'vp', 'Verbo no passado'], ['tired', 'comp']], tipo: 'escrever', rotulo: 'Reescreva com "must have"', frase: 'I\'m sure he was tired.',
      resposta: ['He must have been tired.'], explicacao: 'Certeza → must have been.' },
    { id: 'hp-r3', f: ['imposs'], partes: [['It\'s impossible that', 'modal', 'Impossível'], ['they', 'suj'], ['saw', 'vp', 'Verbo no passado'], ['us', 'comp']], tipo: 'escrever', rotulo: 'Reescreva com "can\'t have"', frase: 'It\'s impossible that they saw us.',
      resposta: ['They cannot have seen us.'], explicacao: 'Impossível → can\'t have seen.' },

    // ---- montar a frase ----
    { id: 'hp-o1', f: ['possib'], partes: [['Ela', 'suj'], ['pode', 'modal', 'Possibilidade'], ['ter', 'have'], ['querido', 'part'], ['visitar uma amiga', 'comp']], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Ela pode ter querido visitar uma amiga.',
      resposta: 'She could have wanted to visit a friend.', extras: ['has'], explicacao: 'could have + wanted.' },
    { id: 'hp-o2', f: ['imposs'], partes: [['(it)', 'suj', 'Sujeito escondido'], ['Não pode', 'modal', 'Impossível'], ['ter', 'have'], ['sido', 'part'], ['o sonho dela', 'comp']], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Não pode ter sido o sonho dela!',
      resposta: 'It can\'t have been her dream!', extras: ['be'], explicacao: 'can\'t have + been.' },
    { id: 'hp-o3', f: ['possib'], partes: [['Ela', 'suj'], ['pode', 'modal', 'Possibilidade'], ['ter', 'have'], ['tido', 'part'], ['um namorado secreto', 'comp']], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Ela pode ter tido um namorado secreto.',
      resposta: 'She may have had a secret boyfriend.', extras: ['has'], explicacao: 'may have + had.' }
  ]
});
