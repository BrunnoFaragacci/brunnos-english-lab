# Brunno's English Lab

Site de exercícios de inglês, feito com base nas aulas. Layout escolhido: o do Gemini (`layouts/layout-gemini.png`).

**Acesse:** https://brunnofaragacci.github.io/brunnos-english-lab/

## Como abrir

No celular ou no computador, pelo endereço acima. Localmente, dê dois cliques em `index.html`. Não há instalação nem compilação. O progresso (XP, dias seguidos, acertos e erros) fica salvo somente no navegador em que o site for aberto.

## Telas

- **Dashboard:** continuar o último tema, treino misto, revisão de erros e os cartões dos temas com o progresso.
- **Lessons:** o resumo das regras de cada aula.
- **Practice:** sessões de exercícios por tema, treino misto e revisão de erros. Os exercícios ainda não acertados aparecem primeiro.
- **Words:** basta digitar a palavra em inglês. O significado e o tipo vêm do Google Tradutor (serviço público, sem chave; reserva: MyMemory), o exemplo vem do Free Dictionary API (dictionaryapi.dev) com tradução, e o passado/particípio dos verbos vem de uma tabela de irregulares no `app.js` (os demais recebem -ed). Tudo pode ser corrigido em "Editar"; sem conexão, os campos aparecem para preenchimento manual. O site cria exercícios com elas: significado, escrever em inglês e completar o exemplo (treino "My Words"), e frases das regras quando a palavra combina (adjetivo com be, verbo com do/did e com may have, substantivo com "It must have been the..."); essas entram também nas sessões dos temas e no treino misto, marcadas com ★. "Copiar lista" gera o texto para enviar ao Claude ou levar a outro aparelho; "Colar uma lista" aceita uma palavra em inglês por linha (o resto é buscado) ou a lista copiada (formato `inglês = significado | tipo | passado | particípio | exemplo | tradução`). As palavras ficam no navegador (chaves `bel-palavras` e `bel-palavras-removidas`) e não são apagadas por "Apagar progresso".

## Base de dados das palavras

Na página Words, "Ativar e criar meu código" passa a salvar as palavras no Supabase (projeto `brunnos-english-lab`, São Paulo, plano gratuito). Cada código de 20 caracteres é um "cofre"; em outro navegador, basta abrir o link copiado (`#/sync/<código>`) ou digitar o código. A cada alteração o site busca a lista da base, junta com a local (vale a versão alterada por último de cada palavra, inclusive remoções) e grava o resultado; também sincroniza ao abrir o site e ao voltar para a aba. Sem conexão, as mudanças ficam no navegador e são enviadas depois.

A tabela `cofres` guarda só o hash do código e não pode ser lida diretamente; o site usa as funções `ler_palavras` e `salvar_palavras` (SQL em `banco/cofres_de_palavras.sql`). A chave publicável em `js/app.js` é pública por natureza. Projetos gratuitos do Supabase são pausados após cerca de uma semana sem uso; nesse caso, reative no painel do Supabase (as palavras continuam salvas nos navegadores enquanto isso).
- **Profile:** XP, dias seguidos, respostas, porcentagem de acertos e progresso por tema.
- **Settings:** quantidade de exercícios por sessão e opção de apagar o progresso.

Níveis (escolhidos no Dashboard, em Practice ou em Settings):
- **Easy:** divide a frase do exercício em partes coloridas (sujeito, auxiliar, negação, verbo principal, modal, have, particípio, complemento) e mostra a fórmula em blocos, com uma dica em português e um exemplo (5 XP por acerto).
- **Medium:** sem dicas (10 XP).
- **Hard:** sem dicas, e as lacunas de múltipla escolha passam a ser digitadas (15 XP).

Atalhos: teclas 1 a 4 escolhem a alternativa; Enter confere a resposta e avança.

## Temas atuais

| Arquivo | Tema | Exercícios |
|---|---|---|
| `js/temas/auxiliares.js` | Auxiliary Foundations | 30 |
| `js/temas/hipotese-passado.js` | Past Hypothesis | 29 |

## Como acrescentar um tema novo

1. Copiar um arquivo de `js/temas/` com outro nome e alterar `id`, `titulo`, `icone`, `cor`, `resumo`, `licao` (HTML do resumo das regras), `formulas`, `formulasPadrao` e `exercicios`.
   - `formulas`: fórmulas do nível Easy. Cada uma tem `titulo`, `blocos` (pedaços da fórmula com o papel de cada um), `dica` e `exemplo`. Cada exercício escolhe as suas com `f: ['chave', ...]` (`f: []` não mostra nenhuma); sem `f`, valem as de `formulasPadrao`.
   - `partes` (opcional, em cada exercício): a frase mostrada, dividida em pedaços com o papel de cada um, como `[['He', 'suj'], ['lives', 'vp'], ['in Santos', 'comp']]`. Um terceiro item troca o nome mostrado embaixo: `['is', 'aux', 'Auxiliar (be)']`.
   - Papéis disponíveis (cada um com a sua cor): `suj`, `aux`, `neg`, `vp`, `modal`, `have`, `part`, `comp` e `pont` (pontuação, sem nome).
   - Em lacunas de múltipla escolha com mais de uma resposta possível, `aceitas: [...]` lista as outras respostas válidas quando a lacuna é digitada (Hard).
2. Incluir o arquivo em `index.html`, antes de `js/app.js`:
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
