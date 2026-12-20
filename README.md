<div align="center">
  <img src="public/assets/ara-56-logo.png" alt="ARA 56" width="420">
  <h1>Seu edital. Seu ritmo. Seu próximo passo.</h1>
  <p>Um tutor de estudos para concursos e ENEM que transforma a preparação em uma rotina possível.</p>
  <p><strong>Plano adaptável · Questões comentadas · Redação guiada · Revisão de erros</strong></p>
</div>

---

## A preparação, em um só lugar

O ARA 56 foi pensado para quem está estudando para um objetivo específico. Comece com um exame e uma data, informe quanto tempo tem disponível e acompanhe seu progresso sem perder de vista o próximo passo.

![Visão geral do ARA 56](public/assets/preview-dashboard.svg)

### O que dá para fazer

- **Organizar a semana:** distribua sessões de estudo de acordo com os dias e horas que você tem.
- **Treinar questões:** responda questões demonstrativas com explicações e registre o que errou.
- **Revisar com flashcards:** cada resposta incorreta pode virar um cartão de revisão.
- **Praticar redação:** escreva no editor e faça uma autoavaliação guiada por critérios claros.
- **Acompanhar o progresso:** veja sessões concluídas, aproveitamento e desempenho por matéria.
- **Ajustar o plano:** faça uma revisão semanal e aumente ou reduza o volume conforme sua rotina.

### Questões que ensinam

![Tela de questões comentadas](public/assets/preview-questions.svg)

> As questões incluídas são exemplos demonstrativos, não questões oficiais de banca. O projeto não inclui um corpus proprietário de editais nem promete correção automática oficial. Use o edital e as fontes vigentes do seu certame como referência.

## Uma experiência simples e acolhedora

<p align="center"><img src="public/assets/ara56-loop.gif" alt="Prévia animada do ARA 56" width="720"></p>

## Tecnologias

- JavaScript moderno e Vite
- Armazenamento local no navegador para uso sem conta
- Supabase JS e esquema SQL com políticas de acesso por usuário, preparados para persistência autenticada
- Interface responsiva para desktop e celular

## Dados e privacidade

No modo inicial, suas preferências, respostas, cartões e rascunhos são guardados no `localStorage` do navegador. Eles permanecem neste dispositivo. O cliente Supabase e as tabelas estão preparados como base para sincronização autenticada; configure o projeto e a autenticação antes de habilitar uma experiência multiusuário.

## Testes

Smoke tests e guardas (sintaxe do app, escape de texto do usuário, armazenamento local com tetos, Supabase desligado sem configuração e RLS por usuário em todas as tabelas):

```bash
npm test
```

## Estrutura

```text
src/
  main.js        Interface e fluxos do MVP
  style.css      Layout responsivo e identidade visual
  supabase.js    Cliente e helpers de perfil
public/assets/   Logo e imagens de apresentação
supabase/       Esquema e políticas de acesso
```

## Feito para estudar com intenção

ARA 56 não substitui o edital, o conteúdo oficial, o professor ou os critérios publicados pela banca. Ele ajuda a transformar sua preparação em pequenas ações consistentes.

<div align="center"><sub>ARA 56 · Estude com direção.</sub></div>
