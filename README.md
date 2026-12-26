# Brunno's English Lab

Site de exercícios de inglês, feito com base nas aulas. Layout escolhido: o do Gemini (`layouts/layout-gemini.png`).

**Acesse:** https://brunnofaragacci.github.io/brunnos-english-lab/

## Como abrir

No celular ou no computador, pelo endereço acima. Localmente, dê dois cliques em `index.html`. Não há instalação nem compilação. O progresso (XP, dias seguidos, acertos e erros) fica salvo somente no navegador em que o site for aberto.

## Telas

- **Dashboard:** cartão "Treino de hoje" (sessão do dia montada automaticamente: revisões vencidas, exercícios novos e 2 de ditado, com barra de composição), continuar o último tema, treino misto, revisão de hoje e os cartões dos temas com o progresso.
- **Lessons:** o resumo das regras de cada aula.
- **Practice:** treino de hoje, sessões de exercícios por tema, treino misto, ditado (listening) e revisão de hoje. Os exercícios ainda não acertados aparecem primeiro.
- **Words:** basta digitar a palavra em inglês. O significado e o tipo vêm do Google Tradutor (serviço público, sem chave; reserva: MyMemory), o exemplo vem do Free Dictionary API (dictionaryapi.dev) com tradução, e o passado/particípio dos verbos vem de uma tabela de irregulares no `app.js` (os demais recebem -ed). Tudo pode ser corrigido em "Editar"; sem conexão, os campos aparecem para preenchimento manual. O site cria exercícios com elas: significado, escrever em inglês e completar o exemplo (treino "My Words"), e frases das regras quando a palavra combina (adjetivo com be, verbo com do/did e com may have, substantivo com "It must have been the...", todas no Simple Present: verbo com she, adjetivo com are, substantivo com is; verbo no Simple Past: She ___ yesterday; e palavra da aula do American T: classificar o jeito do T); essas entram também nas sessões dos temas e no treino misto, marcadas com ★. "Copiar lista" gera o texto para enviar ao Claude ou levar a outro aparelho; "Colar uma lista" aceita uma palavra em inglês por linha (o resto é buscado) ou a lista copiada (formato `inglês = significado | tipo | passado | particípio | exemplo | tradução`). As palavras ficam no navegador (chaves `bel-palavras` e `bel-palavras-removidas`) e não são apagadas por "Apagar progresso".

## Revisão espaçada, áudio e ditado (Fase 2)

- **Revisão espaçada:** cada exercício respondido ganha um vencimento no progresso (`P.revisao[id] = { etapa, vence }`). Acertando, ele volta em 1, 3, 7, 15, 30 e depois 60 dias; errando, volta amanhã e a etapa zera. O feedback mostra o chip "Volta para revisão em X dias". Quem já tinha acertos antes da Fase 2 entrou no sistema com vencimentos espalhados pelos 7 dias seguintes (erros pendentes vencem no primeiro dia). O modo "Revisão de hoje" (`#/practice/review`) traz os vencidos; sem vencidos, traz os erros pendentes. A revisão sincroniza junto com o progresso e é zerada em "Apagar progresso".
- **Treino de hoje** (`#/practice/today`): sessão do tamanho configurado, com até 2 exercícios de ditado, revisões vencidas com prioridade e exercícios novos (preferindo o último tema); faltando de um grupo, completa com os outros, sem repetir exercício. A seleção é estável dentro do dia, então o cartão do Dashboard/Practice mostra a composição real da sessão.
- **Áudio:** voz em inglês do próprio aparelho (`speechSynthesis`, en-US quando disponível, sem custo). Botão "Ouvir" abaixo da frase do exercício (com lacuna, a voz faz uma pausa no lugar dela, sem revelar a resposta; exercício sem frase em inglês não mostra o botão), chip "Ouvir a frase" no feedback com a frase correta completa e botão "Ouvir" em cada palavra do My Words, que fala a palavra e, se houver, o exemplo em seguida.
- **Ditado** (`#/practice/listening`, e 2 por treino de hoje): a frase não aparece; botões "Ouvir a frase" e "Ouvir devagar" (velocidade 0,7), campo para digitar o que ouviu e botão "Pular" (avança sem registrar resposta). As frases vêm dos exercícios existentes (resposta de montar a frase, resposta completa de escrever com mais de 2 palavras e frase de múltipla escolha com a lacuna preenchida) e dos exemplos das palavras. O ditado usa o id do exercício de origem, então a revisão espaçada é a mesma. A correção ignora maiúsculas, pontuação e contrações, como nos outros exercícios digitados.

## Conta e base de dados das palavras

O botão no topo (Entrar / inicial do nome) abre a página Account (`#/account`): criar conta (e-mail e senha, com confirmação por e-mail), entrar, "Esqueci a senha" e sair. O Dashboard mostra um aviso para entrar enquanto não houver conta. Com a conta, as palavras e o progresso (XP, dias seguidos, acertos, erros, revisão espaçada, nível e tamanho da sessão) ficam no Supabase (projeto `brunnos-english-lab`, São Paulo, plano gratuito), na tabela `palavras_conta`, e aparecem em qualquer navegador em que você entrar. A cada alteração o site busca os dados da conta, junta com os locais e grava o resultado. Nas palavras vale a versão alterada por último de cada uma (inclusive remoções); no progresso, XP e contagens ficam com o maior valor, os acertos se somam e o resto vem do aparelho usado por último ("Apagar progresso" também vale para a conta). Também sincroniza ao entrar, ao abrir o site e ao voltar para a aba. Sem conexão, as mudanças ficam no navegador e são enviadas depois. Ao sair, palavras e progresso saem do navegador e continuam na conta.

Cada usuário só lê e altera a própria linha (RLS; SQL em `banco/palavras_conta.sql`). A biblioteca `supabase-js` é carregada do jsDelivr em `index.html`; a chave publicável em `js/app.js` é pública por natureza. No painel do Supabase (Authentication > URL Configuration), o Site URL precisa ser o endereço do site, para os links dos e-mails voltarem para ele. Projetos gratuitos são pausados após cerca de uma semana sem uso; nesse caso, reative no painel. Em 20/12/2026 o Brunno decidiu manter ativos este projeto e o Faragacci Investimentos, e pausar o Feragacci (limite de 2 projetos ativos no plano gratuito). O site é pessoal: tem `noindex` para não aparecer em buscadores e o cadastro de novas contas está fechado no Supabase (`disable_signup`), restando só a conta do Brunno.

## Temas atuais

| Arquivo | Tema | Exercícios |
|---|---|---|
| `js/temas/auxiliares.js` | Auxiliary Foundations | 30 |
| `js/temas/hipotese-passado.js` | Past Hypothesis | 29 |
| `js/temas/simple-present.js` | Simple Present | 39 |
| `js/temas/simple-past.js` | Simple Past | 32 |
| `js/temas/american-t.js` | American T | 24 |

O American T entrou em 26/12/2026, a partir da aula de pronúncia americana do Brunno (how to avoid the T sound): dropping, flapping, glottal stop e reducing, com 24 exercícios focados em ouvido e o botão Ouvir. Exercícios de ouvido podem trazer `audio` (texto que a voz fala) e `esconderFrase: true` (a frase só aparece no feedback). Palavras do My Words que são da aula do American T (water, mountain, castle, twenty...) geram também um exercício ★ de classificação no tema.

O Simple Past entrou em 20/12/2026, a partir das aulas do Brunno (Simple Past + pronúncia do -ED): usos, did/didn't, was/were, ortografia do -ed e os três sons do -ed (/id/, /t/, /d/), com 8 exercícios de pronúncia usando o botão Ouvir. Na mesma leva, o Simple Present ganhou 10 exercícios da folha de revisão (o texto da Anna, negativas com don't/doesn't e perguntas com do/does) e as fórmulas de negativa e pergunta para o nível Easy.

## Como acrescentar um tema novo

1. Copiar um arquivo de `js/temas/` com outro nome e alterar `id`, `titulo`, `icone`, `cor`, `resumo`, `licao` (HTML do resumo das regras), `formulas`, `formulasPadrao` e `exercicios`.
   - `formulas`: fórmulas do nível Easy. Cada uma tem `titulo`, `blocos` (pedaços da fórmula com o papel de cada um), `dica` e `exemplo`. Cada exercício escolhe as suas com `f: ['chave', ...]` (`f: []` não mostra nenhuma); sem `f`, valem as de `formulasPadrao`.
   - `partes` (opcional, em cada exercício): a frase mostrada, dividida em pedaços com o papel de cada um, como `[['He', 'suj'], ['lives', 'vp'], ['in Santos', 'comp']]`. Um terceiro item troca o nome mostrado embaixo: `['is', 'aux', 'Auxiliar (be)']`.
   - Papéis disponíveis (cada um com a sua cor): `suj`, `aux`, `neg`, `vp`, `modal`, `have`, `part`, `comp` e `pont` (pontuação, sem nome).
   - Em lacunas de múltipla escolha com mais de uma resposta possível, `aceitas: [...]` lista as outras respostas válidas quando a lacuna é digitada (Hard).
2. Incluir o arquivo em `index.html`, antes de `js/app.js`, e trocar o `?v=` de todos os arquivos (faz os navegadores baixarem a versão nova):
   `<script src="js/temas/novo-tema.js"></script>`

Cada `id` de exercício precisa ser único, pois o progresso é guardado por ele.

Ao criar um tema novo, use também as palavras da lista que o usuário enviar (gerada em Words, "Copiar lista") nas frases dos exercícios, quando combinarem com a regra da aula.

## Ícones

Os ícones foram desenhados no Gemini (estilo adesivo) sobre fundo magenta. Os originais ficam em `imagens/originais/`, e os recortes em `imagens/icones/<nome>.webp`. No código, use o nome do arquivo sem a extensão (por exemplo, `icone: 'hipotese'` em um tema).

Para refazer os recortes:

```
python ferramentas/recortar_icones.py imagens/originais/folha-icones.png imagens/icones
python ferramentas/recortar_icones.py imagens/originais/icone-auxiliares.png imagens/icones auxiliares
```

Um tema novo pede um ícone novo: gere no Gemini um único ícone no mesmo estilo, sobre fundo magenta (#FF00FF), sem textos, salve em `imagens/originais/` e recorte com o segundo comando, trocando o nome.

## Publicação

Para atualizar o site publicado: `git add -A`, `git commit` e `git push`. O GitHub Pages publica em cerca de um minuto. A pasta `layouts/` (propostas de layout) não é enviada.

### Tipos de exercício

```js
// Múltipla escolha ("___" vira a lacuna destacada)
{ id: 'x-1', tipo: 'escolha', rotulo: 'Complete a frase', frase: 'It ___ rained.', traducao: 'Talvez tenha chovido.',
  opcoes: ['might have', 'must has', 'might had', 'can have'], resposta: 'might have', explicacao: '...' }

// Resposta digitada (transformar, traduzir, completar). Lista com as respostas aceitas.
{ id: 'x-2', tipo: 'escrever', rotulo: 'Transforme', enunciado: 'Escreva na NEGATIVA:', frase: 'He lives in Santos.',
  resposta: ['He does not live in Santos.'], explicacao: '...' }
// Para digitar só a palavra da lacuna, acrescentar  somenteLacuna: true

// Montar a frase com blocos ("extras" são blocos que sobram, para confundir)
{ id: 'x-3', tipo: 'ordenar', rotulo: 'Monte a frase', traducao: 'Ele mora em Santos?',
  resposta: 'Does he live in Santos?', extras: ['lives'], explicacao: '...' }
```

Na correção das respostas digitadas não contam maiúsculas, pontuação e contrações: `doesn't` = `does not`, `can't` = `cannot`, `could've` = `could have`. Por isso, basta registrar uma forma de cada resposta.
