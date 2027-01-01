<template>
  <main id="main-content">
    <section class="section" aria-labelledby="ciber-title">
      <header class="section-heading">
        <div><p class="eyebrow">Trilha de estudos 2027</p><h1 id="ciber-title">Cibersegurança</h1></div>
        <p>AppSec, Cloud Security e AI Security, a partir da minha experiência em backend. São quatro fases, com um laboratório em cada uma.</p>
      </header>
      <ol class="phases">
        <li v-for="phase in phasesData" :key="phase.name">
          <i aria-hidden="true"></i>
          <time>{{ phase.period }}</time>
          <div>
            <h2>{{ phase.name }}</h2>
            <ul class="tech-list" :aria-label="`Temas de ${phase.name}`"><li v-for="topic in phase.topics" :key="topic">{{ topic }}</li></ul>
          </div>
        </li>
      </ol>
    </section>

    <section class="section surface-alt" aria-labelledby="labs-title">
      <header class="section-heading">
        <div><p class="eyebrow">Prática</p><h2 id="labs-title">Laboratórios e projetos</h2></div>
        <p>O link do repositório entra no card quando o laboratório estiver pronto.</p>
      </header>
      <div class="projects-layout">
        <article v-for="(lab, index) in labsData" :key="lab.title" class="project-card">
          <div class="project-index" aria-hidden="true">0{{ index + 1 }}</div>
          <div class="project-meta"><span>{{ lab.phase }} · {{ lab.status }}</span><time>{{ lab.period }}</time></div>
          <h3>{{ lab.title }}</h3>
          <p class="project-description">{{ lab.description }}</p>
          <ul class="tech-list" aria-label="Temas do laboratório"><li v-for="tech in lab.stack" :key="tech">{{ tech }}</li></ul>
          <a v-if="lab.link" :href="lab.link" target="_blank" rel="noopener noreferrer" class="project-link">Ver repositório ↗<span class="sr-only"> (abre em nova aba)</span></a>
        </article>
      </div>
    </section>

    <section class="section" aria-labelledby="writeups-title">
      <header class="section-heading">
        <div><p class="eyebrow">Registro</p><h2 id="writeups-title">Writeups</h2></div>
        <p>O que foi testado, o que falhou e como foi corrigido.</p>
      </header>
      <ul v-if="writeupsData.length" class="writeups">
        <li v-for="item in writeupsData" :key="item.url">
          <div><a :href="item.url" target="_blank" rel="noopener noreferrer">{{ item.title }}<span class="sr-only"> (abre em nova aba)</span></a><p>{{ item.summary }}</p></div>
          <time>{{ item.date }}</time>
        </li>
      </ul>
      <p v-else class="writeups-empty">Nenhum writeup publicado até agora.</p>
    </section>
  </main>
</template>

<script>
import { phasesData, labsData, writeupsData } from '../data/cyberData.js';

export default {
  name: 'Ciberseguranca',
  data() { return { phasesData, labsData, writeupsData }; },
};
</script>

<style scoped>
/* Mesmos valores visuais da Home: títulos de seção, linha do tempo e cards de projeto. */
main { max-width: none; margin: 0; padding: 0; overflow: hidden; }
.section { width: calc(100% - 96px); max-width: 1400px; margin: auto; padding: clamp(3.1rem, 4.5vw, 4.5rem) 0; }
.surface-alt { max-width: 1480px; background: var(--bg-alternate); box-shadow: 0 0 0 100vmax var(--bg-alternate); clip-path: inset(0 -100vmax); }
.eyebrow { margin: 0 0 .75rem; color: var(--accent-cyan); font: 700 .76rem var(--font-code); letter-spacing: .14em; text-transform: uppercase; }
.section-heading { margin-bottom: 2.5rem; display: grid; grid-template-columns: 1.1fr .9fr; gap: 2rem; align-items: end; }
.section-heading h1, .section-heading h2 { margin: 0; font-size: clamp(2.1rem, 4vw, 3.6rem); letter-spacing: -.045em; }
.section-heading > p { max-width: 48ch; margin: 0; color: var(--text-muted); }

.phases { margin: 0; padding: 0; list-style: none; }
.phases > li { position: relative; padding: 0 0 2.2rem 2rem; display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 2rem; }
.phases > li:last-child { padding-bottom: 0; }
.phases > li::before { content: ''; position: absolute; left: 4px; top: 12px; bottom: -12px; width: 1px; background: var(--accent-border); }
.phases > li:last-child::before { display: none; }
.phases > li > i { position: absolute; left: 0; top: 8px; width: 9px; height: 9px; border: 2px solid var(--accent-core); border-radius: 50%; background: var(--bg-base); }
.phases time { color: var(--text-subtle); font: .73rem var(--font-code); }
.phases h2 { margin: 0; font-size: 1.05rem; }
.phases .tech-list { margin: .7rem 0 0; }

.projects-layout { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.project-card { min-width: 0; padding: clamp(1.5rem, 3vw, 2.3rem); border: 1px solid var(--accent-border); border-radius: 18px; background: linear-gradient(145deg, var(--bg-surface-raised), var(--bg-surface)); transition: transform 220ms ease, border-color 220ms ease, box-shadow 220ms ease; }
.project-card:hover { transform: translateY(-4px); border-color: var(--accent-core); box-shadow: 0 14px 32px var(--card-shadow); }
.project-index { color: var(--accent-soft); font: 700 clamp(2rem, 4vw, 4rem) var(--font-code); }
.project-meta { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .5rem 1rem; color: var(--text-subtle); font: .7rem var(--font-code); letter-spacing: .06em; text-transform: uppercase; }
.project-meta span { color: var(--accent-cyan); }
.project-card h3 { margin: .8rem 0 1.25rem; font-size: clamp(1.5rem, 2.5vw, 2.2rem); }
.project-description { margin: 0; color: var(--text-muted); }
.project-link { font: 700 .82rem var(--font-ui); text-decoration: none; }
.tech-list { margin: 1.25rem 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: .45rem; list-style: none; }
.tech-list li { max-width: 100%; padding: .3rem .58rem; border: 1px solid var(--accent-border); border-radius: 999px; color: var(--text-muted); font: .7rem var(--font-code); overflow-wrap: anywhere; }
.project-link { display: inline-block; margin-top: 1.25rem; }

.writeups { margin: 0; padding: 0; list-style: none; }
.writeups li { padding: .85rem 0; border-bottom: 1px solid var(--accent-border); display: flex; justify-content: space-between; gap: 1rem; }
.writeups a { font: 650 .95rem var(--font-ui); }
.writeups p { margin: .2rem 0 0; color: var(--text-muted); font-size: .92rem; }
.writeups time { flex: 0 0 auto; color: var(--text-subtle); font: .72rem var(--font-code); }
.writeups-empty { margin: 0; padding: 1.5rem; border: 1px dashed var(--accent-border); border-radius: 10px; color: var(--text-muted); }

@media (max-width: 1366px) { .section { width: calc(100% - 64px); } }
@media (max-width: 1024px) { .section { width: calc(100% - 40px); } }
@media (max-width: 700px) {
  .section { width: calc(100% - 32px); }
  .section-heading, .projects-layout { grid-template-columns: 1fr; gap: 1.25rem; }
  .phases > li { grid-template-columns: 1fr; gap: .4rem; }
}
@media (max-width: 430px) { .project-meta { display: block; } .project-meta time { display: block; margin-top: .35rem; } }
@media (prefers-reduced-motion: reduce) { .project-card:hover { transform: none; } }
</style>
