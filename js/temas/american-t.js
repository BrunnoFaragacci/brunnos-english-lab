/* Tema: American T (aula de 26/12/2026: American accent, how to avoid the T sound). Formato explicado no README. */
(window.BEL_TEMAS = window.BEL_TEMAS || []).push({
  id: 'american-t',
  titulo: 'American T',
  icone: 'american-t',
  cor: '#d9efe3',
  resumo: 'o T americano: some, vira D rapidinho, trava na garganta ou fica fraco · water, twenty, mountain',

  formulas: {
    dropping: {
      titulo: 'Dropping: o T some',
      blocos: [['twenty', 'vp', 'soa "twenny"'], ['castle', 'comp', 'soa "cassel"'], ['listen', 'comp', 'soa "lissen"']],
      dica: 'Em palavras como twenty, seventy e ninety, e depois de S em castle, listen e often, o T simplesmente não é pronunciado. Não é erro: é o jeito americano natural.',
      exemplo: [['I', 'suj'], ['have', 'vp'], ['twenty minutes', 'comp', 'twenty soa "twenny"']]
    },
    flapping: {
      titulo: 'Flapping: o T vira um D rapidinho',
      blocos: [['Vogal', 'suj'], ['T ou D', 'aux', 'vira D rápido'], ['Vogal', 'comp']],
      dica: 'Quando o T (ou D) fica entre vogais, ele vira um som rápido parecido com D: water soa como "wader", better como "bedder", butter como "budder". Acontece também entre palavras: about a, got it.',
      exemplo: [['Can I have some', 'suj'], ['water', 'vp', 'soa "wader"'], ['please?', 'comp']]
    },
    glottal: {
      titulo: 'Glottal stop: a travada na garganta',
      blocos: [['mountain', 'vp', 'T antes do N'], ['kitten', 'comp'], ['cotton', 'comp']],
      dica: 'Quando o T vem antes de um som de N, ele não é solto: a garganta trava um instante e já vai para o N. Mountain, kitten, cotton, eaten, important e Manhattan são assim.',
      exemplo: [['The', 'suj'], ['mountain', 'vp', 'travada antes do N'], ['is beautiful', 'comp']]
    },
    reducing: {
      titulo: 'Reducing: o T fica fraco e curto',
      blocos: [['ten', 'vp'], ['tower', 'comp'], ['often', 'comp']],
      dica: 'Na fala rápida, o T de palavras como ten, tower, listen e often fica fraco e curto, quase sem força. É o T reduzido dos exemplos da aula: ele está lá, mas bem de leve.',
      exemplo: [['I', 'suj'], ['have', 'vp'], ['ten minutes', 'comp', 'T bem fraquinho']]
    }
  },
  formulasPadrao: ['dropping', 'flapping', 'glottal', 'reducing'],

  licao: `
    <h3>O T americano não é sempre T</h3>
    <p class="pt">No inglês americano, o som do T muda conforme o lugar dele na palavra. Às vezes ele some, às vezes vira um D rapidinho, às vezes trava na garganta e às vezes fica bem fraquinho. Isso não é erro nem preguiça: é o jeito natural de falar, e reconhecer esses sons ajuda muito a entender filmes, séries e conversas.</p>
    <table>
      <tr><th>Jeito</th><th>O que acontece</th><th>Palavras da aula</th></tr>
      <tr><td class="en">Dropping</td><td class="pt">O T <b>some</b>, não é pronunciado.</td><td class="en">twenty, seventy, ninety, castle, listen, often</td></tr>
      <tr><td class="en">Flapping</td><td class="pt">O T entre vogais vira um <b>D rapidinho</b>.</td><td class="en">water, better, butter, little, bottle, about a, got it, middle</td></tr>
      <tr><td class="en">Glottal stop</td><td class="pt">O T antes do som de N vira uma <b>travada na garganta</b>, sem soltar o T.</td><td class="en">mountain, kitten, cotton, eaten, important, threatened, frightened, Manhattan</td></tr>
      <tr><td class="en">Reducing</td><td class="pt">O T fica <b>fraco e curto</b> na fala rápida.</td><td class="en">ten, listen, often, tower, day</td></tr>
    </table>
    <h3>1. Dropping: o T some</h3>
    <div class="regra"><span class="en">twenty</span> soa como <b>"twenny"</b>, <span class="en">seventy</span> como <b>"sevenny"</b> e <span class="en">ninety</span> como <b>"ninenny"</b>.</div>
    <div class="regra">Depois do som de S, o T também some: <span class="en">castle</span> soa <b>"cassel"</b>, <span class="en">listen</span> soa <b>"lissen"</b> e <span class="en">often</span> soa <b>"offen"</b>.</div>
    <h3>2. Flapping: o T vira D rapidinho</h3>
    <p class="pt">Quando o T fica <b>entre duas vogais</b>, a língua bate rapidinho no céu da boca e o som sai parecido com um D curto.</p>
    <div class="regra"><span class="en">water</span> soa como <b>"wader"</b>. <span class="en">better</span> como <b>"bedder"</b>. <span class="en">butter</span> como <b>"budder"</b>. <span class="en">little</span> e <span class="en">bottle</span> também.</div>
    <div class="regra">Acontece entre palavras também: <span class="en">about a</span> e <span class="en">got it</span> ganham esse D rapidinho no meio. E vale para o D também: <span class="en">middle</span>.</div>
    <h3>3. Glottal stop: a travada na garganta</h3>
    <p class="pt">Quando o T vem <b>antes de um som de N</b>, ele não é solto. A garganta fecha um instante, como uma travadinha, e a palavra continua no N.</p>
    <div class="regra"><span class="en">mountain, kitten, cotton, eaten, important, Manhattan</span>: repare que não sai um "T" de verdade, só a travada.</div>
    <p class="pt">Dica de ouvido: se você ouve a palavra e sente um cortezinho antes do N, é o glottal stop.</p>
    <h3>4. Reducing: o T fraquinho</h3>
    <p class="pt">Nos exemplos da aula (<span class="en">ten, listen, often, tower, day</span>), o T aparece <b>fraco e curto</b> na fala rápida, sem aquela força de T bem marcado. Ele está lá, mas bem de leve.</p>
    <h3>Como treinar</h3>
    <div class="regra"><b>Ouça antes de ler:</b> nos exercícios, aperte o botão Ouvir e tente reconhecer o jeito do T antes de olhar as opções.</div>
    <div class="regra"><b>Repita em voz alta:</b> water, better, twenty, mountain. Copiar o som americano deixa a sua fala mais natural e o seu ouvido mais rápido.</div>
    <p class="pt">Lembrete: escrever continua igual. <span class="en">water</span> se escreve com T, mesmo soando como "wader".</p>
  `,

  exercicios: [
    // ---- classificação: o que aconteceu com o T? ----
    { id: 'amt-1', f: ['dropping'], tipo: 'escolha', rotulo: 'O som do T', enunciado: 'Ouça a frase. Em "twenty", o que acontece com o T?', frase: 'I have twenty minutes today.', traducao: 'Eu tenho vinte minutos hoje.',
      opcoes: ['Dropping: o T some', 'Flapping: vira D rapidinho', 'Glottal stop: trava na garganta', 'Reducing: fica fraquinho'], resposta: 'Dropping: o T some', explicacao: 'twenty soa como "twenny": o T some. É o dropping, igual em seventy e ninety.' },
    { id: 'amt-2', f: ['flapping'], tipo: 'escolha', rotulo: 'O som do T', enunciado: 'Ouça a frase. Em "water", o que acontece com o T?', frase: 'Can I have some water, please?', traducao: 'Você pode me dar um pouco de água, por favor?',
      opcoes: ['Flapping: vira D rapidinho', 'Dropping: o T some', 'Glottal stop: trava na garganta', 'Reducing: fica fraquinho'], resposta: 'Flapping: vira D rapidinho', explicacao: 'O T de water fica entre vogais e vira um D rapidinho: soa como "wader".' },
    { id: 'amt-3', f: ['glottal'], tipo: 'escolha', rotulo: 'O som do T', enunciado: 'Ouça a frase. Em "mountain", o que acontece com o T?', frase: 'The mountain is beautiful.', traducao: 'A montanha é linda.',
      opcoes: ['Glottal stop: trava na garganta', 'Dropping: o T some', 'Flapping: vira D rapidinho', 'Reducing: fica fraquinho'], resposta: 'Glottal stop: trava na garganta', explicacao: 'O T de mountain vem antes do som de N: a garganta trava um instante e o T não é solto.' },
    { id: 'amt-4', f: ['dropping'], tipo: 'escolha', rotulo: 'O som do T', enunciado: 'Ouça a frase. Em "castle", o que acontece com o T?', frase: 'The castle is very old.', traducao: 'O castelo é muito antigo.',
      opcoes: ['Dropping: o T some', 'Flapping: vira D rapidinho', 'Glottal stop: trava na garganta', 'Reducing: fica fraquinho'], resposta: 'Dropping: o T some', explicacao: 'castle soa como "cassel": depois do som de S, o T some. Igual em listen.' },
    { id: 'amt-5', f: ['flapping'], tipo: 'escolha', rotulo: 'O som do T', enunciado: 'Ouça a frase. Em "better", o que acontece com o T?', frase: 'I feel better today.', traducao: 'Eu me sinto melhor hoje.',
      opcoes: ['Flapping: vira D rapidinho', 'Dropping: o T some', 'Glottal stop: trava na garganta', 'Reducing: fica fraquinho'], resposta: 'Flapping: vira D rapidinho', explicacao: 'better soa como "bedder": T entre vogais vira D rapidinho.' },
    { id: 'amt-6', f: ['glottal'], tipo: 'escolha', rotulo: 'O som do T', enunciado: 'Ouça a frase. Em "kitten", o que acontece com o T?', frase: 'The kitten is small and cute.', traducao: 'O gatinho é pequeno e fofo.',
      opcoes: ['Glottal stop: trava na garganta', 'Flapping: vira D rapidinho', 'Dropping: o T some', 'Reducing: fica fraquinho'], resposta: 'Glottal stop: trava na garganta', explicacao: 'kitten tem o T antes do som de N: travada na garganta, sem soltar o T.' },
    { id: 'amt-7', f: ['reducing'], tipo: 'escolha', rotulo: 'O som do T', enunciado: 'Ouça a frase. Em "ten", como fica o T na fala rápida?', frase: 'I have ten minutes before work.', traducao: 'Eu tenho dez minutos antes do trabalho.',
      opcoes: ['Reducing: fica fraquinho', 'Dropping: o T some', 'Flapping: vira D rapidinho', 'Glottal stop: trava na garganta'], resposta: 'Reducing: fica fraquinho', explicacao: 'ten é um dos exemplos de reducing da aula: o T fica fraco e curto na fala rápida.' },
    { id: 'amt-8', f: ['reducing'], tipo: 'escolha', rotulo: 'O som do T', enunciado: 'Ouça a frase. Em "tower", como fica o T na fala rápida?', frase: 'The tower is tall.', traducao: 'A torre é alta.',
      opcoes: ['Reducing: fica fraquinho', 'Glottal stop: trava na garganta', 'Dropping: o T some', 'Flapping: vira D rapidinho'], resposta: 'Reducing: fica fraquinho', explicacao: 'tower está na lista de reducing da aula: T fraco e curto, sem força.' },

    // ---- ouvir e reconhecer a palavra ----
    { id: 'amt-9', f: ['flapping'], tipo: 'escolha', rotulo: 'Ouça e escolha', enunciado: 'Ouça a frase. Qual palavra você ouviu?', frase: 'Can I have some water?', audio: 'Can I have some water?', esconderFrase: true, traducao: 'Você pode me dar um pouco de água?',
      opcoes: ['water', 'waiter', 'weather', 'winter'], resposta: 'water', explicacao: 'Era water, com o T virando D rapidinho: "wader".' },
    { id: 'amt-10', f: ['flapping'], tipo: 'escolha', rotulo: 'Ouça e escolha', enunciado: 'Ouça a frase. Qual palavra você ouviu?', frase: 'I need a bottle of water.', audio: 'I need a bottle of water.', esconderFrase: true, traducao: 'Eu preciso de uma garrafa de água.',
      opcoes: ['bottle', 'battle', 'bottom', 'button'], resposta: 'bottle', explicacao: 'Era bottle. O TT entre vogais vira um D rapidinho.' },
    { id: 'amt-11', f: ['glottal'], tipo: 'escolha', rotulo: 'Ouça e escolha', enunciado: 'Ouça a frase. Qual palavra você ouviu?', frase: 'We climbed the mountain.', audio: 'We climbed the mountain.', esconderFrase: true, traducao: 'Nós subimos a montanha.',
      opcoes: ['mountain', 'fountain', 'morning', 'moment'], resposta: 'mountain', explicacao: 'Era mountain, com a travada na garganta antes do N.' },
    { id: 'amt-12', f: ['dropping'], tipo: 'escolha', rotulo: 'Ouça e escolha', enunciado: 'Ouça a frase. Qual palavra você ouviu?', frase: 'The castle is near the beach.', audio: 'The castle is near the beach.', esconderFrase: true, traducao: 'O castelo fica perto da praia.',
      opcoes: ['castle', 'cancel', 'cattle', 'capital'], resposta: 'castle', explicacao: 'Era castle, soando "cassel", sem o T.' },
    { id: 'amt-13', f: ['glottal'], tipo: 'escolha', rotulo: 'Ouça e escolha', enunciado: 'Ouça a frase. Qual palavra você ouviu?', frase: 'This shirt is cotton.', audio: 'This shirt is cotton.', esconderFrase: true, traducao: 'Esta camiseta é de algodão.',
      opcoes: ['cotton', 'kitten', 'button', 'gotten'], resposta: 'cotton', explicacao: 'Era cotton. O T antes do N vira a travada na garganta.' },
    { id: 'amt-14', f: ['dropping'], tipo: 'escolha', rotulo: 'Ouça e escolha', enunciado: 'Ouça a frase. Qual número você ouviu?', frase: 'He is ninety years old.', audio: 'He is ninety years old.', esconderFrase: true, traducao: 'Ele tem noventa anos.',
      opcoes: ['ninety', 'nineteen', 'nine', 'nightly'], resposta: 'ninety', explicacao: 'Era ninety, soando "ninenny", sem o T. Nineteen teria o T bem marcado no fim.' },

    // ---- completar e montar ----
    { id: 'amt-15', f: ['flapping'], tipo: 'escolha', rotulo: 'Complete a frase', frase: 'Can I have a ___ of water?', traducao: 'Você pode me dar uma garrafa de água?',
      opcoes: ['bottle', 'butter', 'castle', 'mountain'], resposta: 'bottle', explicacao: 'bottle of water: garrafa de água. E o TT de bottle vira D rapidinho.' },
    { id: 'amt-16', f: ['glottal'], tipo: 'escolha', rotulo: 'Complete a frase', frase: 'It is ___ to study every day.', traducao: 'É importante estudar todos os dias.',
      opcoes: ['important', 'little', 'often', 'better'], resposta: 'important', explicacao: 'important: repare na travada na garganta no T antes do N.' },
    { id: 'amt-17', f: ['dropping'], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Por favor, escute o professor.',
      resposta: 'Please listen to the teacher.', extras: ['listens', 'heard'], explicacao: 'listen soa "lissen", sem o T. É o dropping.' },
    { id: 'amt-18', f: ['flapping'], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Eu me sinto um pouco melhor hoje.',
      resposta: 'I feel a little better today.', extras: ['good', 'best'], explicacao: 'little e better têm o T virando D rapidinho entre vogais.' },

    // ---- escrever ----
    { id: 'amt-19', f: ['flapping'], tipo: 'escrever', rotulo: 'Ouça e escreva', enunciado: 'Ouça a palavra e digite em inglês (é o que passamos no pão):', frase: 'butter', audio: 'butter', esconderFrase: true, traducao: 'manteiga',
      resposta: ['butter'], explicacao: 'butter soa como "budder", mas se escreve com TT.' },
    { id: 'amt-20', f: ['dropping'], tipo: 'escrever', rotulo: 'Traduza para o inglês', enunciado: 'Como se diz em inglês?', frase: 'escutar',
      resposta: ['listen', 'to listen'], explicacao: 'listen se escreve com T, mas o T não é pronunciado: soa "lissen".' },
    { id: 'amt-21', f: ['flapping'], tipo: 'escrever', rotulo: 'Ouça e escreva', enunciado: 'Ouça a frase curta e digite em inglês:', frase: 'I got it.', audio: 'I got it.', esconderFrase: true, traducao: 'Entendi.',
      resposta: ['I got it.'], explicacao: 'Em got it, o T fica entre vogais e vira D rapidinho, ligando as palavras.' },

    // ---- regra ----
    { id: 'amt-22', f: ['flapping'], tipo: 'escolha', rotulo: 'A regra', enunciado: 'Quando acontece o flapping, o T virando D rapidinho?', frase: 'Water, better and butter are examples.', traducao: 'Water, better e butter são exemplos.',
      opcoes: ['Quando o T fica entre vogais', 'Quando o T vem antes do N', 'Quando o T vem depois do S', 'Quando o T está no começo da palavra'], resposta: 'Quando o T fica entre vogais', explicacao: 'T entre vogais vira D rapidinho: water, better, butter, little, bottle.' },
    { id: 'amt-23', f: ['dropping'], tipo: 'escolha', rotulo: 'A regra', enunciado: 'Em castle e listen, o que acontece com o T?', frase: 'Castle and listen have a silent T.', traducao: 'Castle e listen têm um T silencioso.',
      opcoes: ['Ele some, não é pronunciado', 'Ele vira D rapidinho', 'Ele trava na garganta', 'Ele fica bem forte'], resposta: 'Ele some, não é pronunciado', explicacao: 'Depois do som de S, o T some: castle soa "cassel" e listen soa "lissen".' },
    { id: 'amt-24', f: ['glottal'], tipo: 'escolha', rotulo: 'A regra', enunciado: 'Em mountain e kitten, o T vira o quê?', frase: 'Mountain and kitten have a glottal stop.', traducao: 'Mountain e kitten têm uma travada na garganta.',
      opcoes: ['Uma travada na garganta, antes do N', 'Um D rapidinho', 'Um T bem forte', 'Um som de S'], resposta: 'Uma travada na garganta, antes do N', explicacao: 'T antes do som de N: a garganta trava um instante e o T não é solto. É o glottal stop.' }
  ]
});
