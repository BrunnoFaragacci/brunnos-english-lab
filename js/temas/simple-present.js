/* Tema: Simple Present (aula de 08/12/2026). Formato explicado no README. */
(window.BEL_TEMAS = window.BEL_TEMAS || []).push({
  id: 'simple-present',
  titulo: 'Simple Present',
  icone: 'simple-present',
  cor: '#dff4e8',
  resumo: 'I work, she works · quando usar -s, -es e -ies · am, are, is · have e has',

  formulas: {
    base: {
      titulo: 'I, you, we, they: o verbo NÃO muda',
      blocos: [['I / you / we / they', 'suj'], ['Verbo normal', 'vp'], ['Resto da frase', 'comp']],
      dica: 'Com esses sujeitos, use o verbo do jeito que está no dicionário, sem acrescentar nada.',
      exemplo: [['They', 'suj'], ['read', 'vp'], ['books', 'comp']]
    },
    s: {
      titulo: 'He, she, it: verbo + S (a regra normal)',
      blocos: [['he / she / it', 'suj'], ['Verbo + S', 'vp'], ['Resto da frase', 'comp']],
      dica: 'É o caso da maioria dos verbos. Vogal + Y também entra aqui: só acrescente o S (buy vira buys).',
      exemplo: [['She', 'suj'], ['reads', 'vp', 'read + s'], ['books', 'comp']]
    },
    es: {
      titulo: 'He, she, it: verbo + ES',
      blocos: [['he / she / it', 'suj'], ['Verbo + ES', 'vp'], ['Resto da frase', 'comp']],
      dica: 'Use quando o verbo termina em S, X, Z, CH, SH ou O.',
      exemplo: [['She', 'suj'], ['teaches', 'vp', 'teach + es'], ['math', 'comp']]
    },
    ies: {
      titulo: 'He, she, it: tire o Y e ponha IES',
      blocos: [['he / she / it', 'suj'], ['Verbo sem Y + IES', 'vp'], ['Resto da frase', 'comp']],
      dica: 'Use quando o verbo termina em consoante + Y. Olhe a letra antes do Y: se for vogal, vale a regra normal (+ S).',
      exemplo: [['The baby', 'suj'], ['cries', 'vp', 'cry - y + ies'], ['a lot', 'comp']]
    },
    be: {
      titulo: 'Verbo TO BE (ser / estar): am, are, is',
      blocos: [['Sujeito', 'suj'], ['am / are / is', 'aux'], ['Resto da frase', 'comp']],
      dica: 'O to be tem formas próprias: am só com I; are com you, we e they; is com he, she e it.',
      exemplo: [['The dog', 'suj'], ['is', 'aux', 'To be (dog = it)'], ['big', 'comp']]
    },
    has: {
      titulo: 'Verbo TO HAVE (ter): have ou has',
      blocos: [['Sujeito', 'suj'], ['have / has', 'vp'], ['Resto da frase', 'comp']],
      dica: 'have com I, you, we e they; has com he, she e it. Não existe "haves".',
      exemplo: [['The house', 'suj'], ['has', 'vp', 'have vira has'], ['two doors', 'comp']]
    }
  },
  formulasPadrao: ['base', 's'],

  licao: `
    <h3>Quem muda o verbo</h3>
    <table>
      <tr><th>Sujeito</th><th>Verbos</th><th>To be</th></tr>
      <tr><td class="en">I</td><td class="en" rowspan="4">work, wash, play, watch, jump, do, have, fix, fly, study</td><td class="en">am</td></tr>
      <tr><td class="en">you</td><td class="en">are</td></tr>
      <tr><td class="en">we</td><td class="en">are</td></tr>
      <tr><td class="en">they</td><td class="en">are</td></tr>
      <tr><td class="en">he / she / it</td><td class="en">works, washes, plays, watches, jumps, does, has, fixes, flies, studies</td><td class="en">is</td></tr>
    </table>
    <p class="pt">Só he, she e it mudam o verbo. Um nome ou uma coisa no singular conta como he, she ou it: <span class="en">My brother works</span>.</p>
    <h3>As regras do he, she, it</h3>
    <div class="regra"><b>Normalmente:</b> verbo + <b>S</b>. <span class="en">work → works, play → plays, jump → jumps</span></div>
    <div class="regra"><b>Termina em S, X, Z, CH, SH ou O:</b> verbo + <b>ES</b>. <span class="en">wash → washes, watch → watches, fix → fixes, do → does</span></div>
    <div class="regra"><b>Termina em consoante + Y:</b> tire o Y e ponha <b>IES</b>. <span class="en">fly → flies, study → studies</span></div>
    <h3>Observações</h3>
    <div class="regra"><b>TO BE:</b> am, are, is.</div>
    <div class="regra"><b>TO HAVE:</b> com he, she e it, vira <b>has</b>.</div>
    <p class="pt">Cuidado com o <span class="en">play</span>: ele termina em Y, mas a letra antes é uma vogal (a). Por isso fica <span class="en">plays</span>, e não "plaies".</p>
  `,

  exercicios: [
    // ---- completar ----
    { id: 'sp-e1', f: ['s'], partes: [['She', 'suj'], ['___', 'vp'], ['in a bank', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "work":', frase: 'She ___ in a bank.', traducao: 'Ela trabalha em um banco.',
      opcoes: ['works', 'work', 'workes', 'working'], resposta: 'works', explicacao: 'she + verbo + S: works.' },
    { id: 'sp-e2', f: ['base'], partes: [['They', 'suj'], ['___', 'vp'], ['soccer on Sundays', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "play":', frase: 'They ___ soccer on Sundays.', traducao: 'Eles jogam futebol aos domingos.',
      opcoes: ['play', 'plays', 'plaies', 'playes'], resposta: 'play', explicacao: 'Com they, o verbo não muda: play.' },
    { id: 'sp-e3', f: ['es'], partes: [['He', 'suj'], ['___', 'vp'], ['TV at night', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "watch":', frase: 'He ___ TV at night.', traducao: 'Ele assiste TV à noite.',
      opcoes: ['watches', 'watchs', 'watch', 'watchies'], resposta: 'watches', explicacao: 'watch termina em CH: verbo + ES.' },
    { id: 'sp-e4', f: ['ies'], partes: [['She', 'suj'], ['___', 'vp'], ['English every day', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "study":', frase: 'She ___ English every day.', traducao: 'Ela estuda inglês todos os dias.',
      opcoes: ['studies', 'studys', 'study', 'studyes'], resposta: 'studies', explicacao: 'study termina em consoante (d) + Y: tire o Y e ponha IES.' },
    { id: 'sp-e5', f: ['s'], partes: [['My brother', 'suj', 'Sujeito (= he)'], ['___', 'vp'], ['the guitar', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "play":', frase: 'My brother ___ the guitar.', traducao: 'Meu irmão toca violão.',
      opcoes: ['plays', 'plaies', 'play', 'playes'], resposta: 'plays', explicacao: 'play termina em vogal (a) + Y; vale a regra normal: plays.' },
    { id: 'sp-e6', f: ['be'], partes: [['I', 'suj'], ['___', 'aux', 'To be'], ['a student', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "to be":', frase: 'I ___ a student.', traducao: 'Eu sou estudante.',
      opcoes: ['am', 'is', 'are', 'be'], resposta: 'am', explicacao: 'I + am.' },
    { id: 'sp-e7', f: ['be'], partes: [['We', 'suj'], ['___', 'aux', 'To be'], ['at home', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "to be" no presente:', frase: 'We ___ at home.', traducao: 'Nós estamos em casa.',
      opcoes: ['are', 'is', 'am', 'be'], resposta: 'are', explicacao: 'we + are.' },
    { id: 'sp-e8', f: ['be'], partes: [['It', 'suj'], ['___', 'aux', 'To be'], ['cold today', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "to be" no presente:', frase: 'It ___ cold today.', traducao: 'Está frio hoje.',
      opcoes: ['is', 'are', 'am', 'be'], resposta: 'is', explicacao: 'it + is.' },
    { id: 'sp-e9', f: ['has'], partes: [['He', 'suj'], ['___', 'vp'], ['a new car', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "have":', frase: 'He ___ a new car.', traducao: 'Ele tem um carro novo.',
      opcoes: ['has', 'have', 'haves', 'is'], resposta: 'has', explicacao: 'Com he, she e it, have vira has.' },
    { id: 'sp-e10', f: ['has'], partes: [['You', 'suj'], ['___', 'vp'], ['two sisters', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "have":', frase: 'You ___ two sisters.', traducao: 'Você tem duas irmãs.',
      opcoes: ['have', 'has', 'haves', 'are'], resposta: 'have', explicacao: 'Com you, o verbo não muda: have.' },
    { id: 'sp-e11', f: ['es'], partes: [['She', 'suj'], ['___', 'vp'], ['her homework', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "do":', frase: 'She ___ her homework.', traducao: 'Ela faz a lição de casa.',
      opcoes: ['does', 'dos', 'do', 'doies'], resposta: 'does', explicacao: 'do termina em O: verbo + ES.' },
    { id: 'sp-e12', f: ['ies'], partes: [['The bird', 'suj', 'Sujeito (= it)'], ['___', 'vp'], ['very high', 'comp']], tipo: 'escolha', rotulo: 'Complete a frase', enunciado: 'Use o verbo "fly":', frase: 'The bird ___ very high.', traducao: 'O pássaro voa muito alto.',
      opcoes: ['flies', 'flys', 'fly', 'flyes'], resposta: 'flies', explicacao: 'fly termina em consoante (l) + Y: tire o Y e ponha IES.' },

    // ---- regras (sem fórmula, para não entregar a resposta) ----
    { id: 'sp-r1', f: [], tipo: 'escolha', rotulo: 'Regra', enunciado: 'Com quais sujeitos o verbo muda no simple present?',
      opcoes: ['he, she, it', 'I, you', 'we, they', 'todos'], resposta: 'he, she, it', explicacao: 'I, you, we e they usam o verbo normal. A exceção é o to be, que tem formas próprias.' },
    { id: 'sp-r2', f: [], tipo: 'escolha', rotulo: 'Regra', enunciado: 'Por que "wash" vira "washes"?',
      opcoes: ['Porque termina em SH', 'Porque termina em consoante + Y', 'Porque é irregular', 'Porque está no plural'], resposta: 'Porque termina em SH', explicacao: 'Verbos terminados em S, X, Z, CH, SH e O recebem ES.' },
    { id: 'sp-r3', f: [], tipo: 'escolha', rotulo: 'Regra', enunciado: 'Qual grupo está todo correto?',
      opcoes: ['plays, studies, fixes', 'plaies, studies, fixes', 'plays, studys, fixes', 'plays, studies, fixs'], resposta: 'plays, studies, fixes', explicacao: 'play (vogal + Y) + S; study (consoante + Y) com IES; fix (termina em X) + ES.' },

    // ---- passar para he / she / it ----
    { id: 'sp-t1', f: ['es'], partes: [['I', 'suj'], ['wash', 'vp'], ['the car', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Troque "I" por "He":', frase: 'I wash the car.',
      resposta: ['He washes the car.'], explicacao: 'wash termina em SH: washes.' },
    { id: 'sp-t2', f: ['es'], partes: [['They', 'suj'], ['fix', 'vp'], ['computers', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Troque "They" por "She":', frase: 'They fix computers.',
      resposta: ['She fixes computers.'], explicacao: 'fix termina em X: fixes.' },
    { id: 'sp-t3', f: ['s'], partes: [['You', 'suj'], ['jump', 'vp'], ['very high', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Troque "You" por "He":', frase: 'You jump very high.',
      resposta: ['He jumps very high.'], explicacao: 'Regra normal: jump + S.' },
    { id: 'sp-t4', f: ['ies'], partes: [['We', 'suj'], ['study', 'vp'], ['at night', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Troque "We" por "She":', frase: 'We study at night.',
      resposta: ['She studies at night.'], explicacao: 'consoante + Y: studies.' },
    { id: 'sp-t5', f: ['has'], partes: [['I', 'suj'], ['have', 'vp'], ['a dog', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Troque "I" por "She":', frase: 'I have a dog.',
      resposta: ['She has a dog.'], explicacao: 'have vira has.' },
    { id: 'sp-t6', f: ['be'], partes: [['I', 'suj'], ['am', 'aux', 'To be'], ['tired', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Troque "I" por "They":', frase: 'I am tired.',
      resposta: ['They are tired.'], explicacao: 'they + are.' },
    { id: 'sp-t7', f: ['base'], partes: [['He', 'suj'], ['watches', 'vp'], ['movies', 'comp']], tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Troque "He" por "We":', frase: 'He watches movies.',
      resposta: ['We watch movies.'], explicacao: 'Com we, o verbo volta ao normal: watch, sem ES.' },

    // ---- traduzir ----
    { id: 'sp-tr1', f: ['s'], partes: [['O cara', 'suj', 'Sujeito (= he)'], ['trabalha', 'vp'], ['aqui', 'comp']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'O cara trabalha aqui.',
      resposta: ['The dude works here.', 'The guy works here.'], explicacao: 'the dude = he; por isso, works.' },
    { id: 'sp-tr2', f: ['has'], partes: [['Ela', 'suj'], ['tem', 'vp'], ['um gato', 'comp']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Ela tem um gato.',
      resposta: ['She has a cat.'], explicacao: 'she + has.' },
    { id: 'sp-tr3', f: ['be'], partes: [['Nós', 'suj'], ['somos', 'aux', 'To be'], ['amigos', 'comp']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Nós somos amigos.',
      resposta: ['We are friends.'], explicacao: 'we + are: We are (We\'re) friends.' },
    { id: 'sp-tr4', f: ['base'], partes: [['Eu', 'suj'], ['estudo', 'vp'], ['inglês', 'comp']], tipo: 'escrever', rotulo: 'Traduza para o inglês', frase: 'Eu estudo inglês.',
      resposta: ['I study English.'], explicacao: 'Com I, o verbo não muda: study.' },

    // ---- montar a frase ----
    { id: 'sp-o1', f: ['es'], partes: [['Ele', 'suj'], ['lava', 'vp'], ['a louça', 'comp']], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Ele lava a louça.',
      resposta: 'He washes the dishes.', extras: ['wash', 'washs'], explicacao: 'wash termina em SH: washes.' },
    { id: 'sp-o2', f: ['base'], partes: [['Eles', 'suj'], ['trabalham', 'vp'], ['em Santos', 'comp']], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Eles trabalham em Santos.',
      resposta: 'They work in Santos.', extras: ['works', 'is'], explicacao: 'Com they, o verbo não muda: work.' },
    { id: 'sp-o3', f: ['ies'], partes: [['O avião', 'suj', 'Sujeito (= it)'], ['voa', 'vp'], ['para São Paulo', 'comp']], tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'O avião voa para São Paulo.',
      resposta: 'The plane flies to São Paulo.', extras: ['fly', 'flys'], explicacao: 'the plane = it; fly vira flies.' }
  ]
});
