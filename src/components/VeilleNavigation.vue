<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const sections = [
  { id: 'demarche', label: 'Démarche' },
  { id: 'selection', label: 'Fiches' },
  { id: 'liens-e5', label: 'Projets E5' },
  { id: 'fil-automatique', label: 'Fil RSS' },
]
const active = ref(sections[0].id)
const navigation = ref(null)
let sectionsOnPage = []
let layoutObserver
let frame = 0

function updateActiveSection() {
  frame = 0
  const readingLine = navigation.value.getBoundingClientRect().bottom + 20
  const current = sectionsOnPage.findLast(section => section.getBoundingClientRect().top <= readingLine)
  active.value = current?.id ?? sections[0].id
}

function scheduleUpdate() {
  if (!frame) frame = requestAnimationFrame(updateActiveSection)
}

async function followSection(event, navigate, id) {
  await navigate(event)
  if (event.detail === 0 && event.defaultPrevented) {
    document.getElementById(id)?.focus({ preventScroll: true })
  }
}

onMounted(() => {
  sectionsOnPage = sections.map(section => document.getElementById(section.id)).filter(Boolean)
  layoutObserver = new ResizeObserver(scheduleUpdate)
  layoutObserver.observe(navigation.value.closest('main'))
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)
  scheduleUpdate()
})

onUnmounted(() => {
  layoutObserver?.disconnect()
  window.removeEventListener('scroll', scheduleUpdate)
  window.removeEventListener('resize', scheduleUpdate)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div class="veille-navigation">
    <div class="container">
      <nav ref="navigation" class="veille-tabs" aria-label="Rubriques de la veille">
        <RouterLink v-for="section in sections" :key="section.id" custom
          :to="{ path: route.path, query: route.query, hash: '#' + section.id }" v-slot="{ href, navigate }">
          <a :href="href" :aria-current="active === section.id ? 'location' : undefined"
            @click="followSection($event, navigate, section.id)">
            {{ section.label }}
          </a>
        </RouterLink>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.veille-navigation {
  position: sticky;
  top: calc(var(--header-offset, 4.75rem) + .4rem);
  z-index: 12;
  pointer-events: none;
}
.veille-tabs {
  display: inline-flex;
  position: static;
  flex-flow: row nowrap;
  width: max-content;
  max-width: 100%;
  gap: .15rem;
  padding: .25rem;
  border: 1px solid var(--line);
  border-radius: 2rem;
  background: var(--panel);
  box-shadow: 0 .45rem 1.4rem #08030655;
  pointer-events: auto;
}
.veille-tabs a {
  display: grid;
  place-items: center;
  min-height: 2.5rem;
  padding: .25rem clamp(.65rem, 1.7vw, 1.4rem);
  border-radius: inherit;
  color: var(--muted);
  font-size: .96rem;
  font-weight: 600;
  white-space: nowrap;
  transition: background-color .18s ease, color .18s ease;
}
.veille-tabs a:hover { color: var(--blue); background: var(--panel-2); }
.veille-tabs a[aria-current] { color: white; background: var(--red); }
.veille-tabs a:focus-visible { outline-offset: -2px; }
:global(:is(#demarche, #selection, #liens-e5, #fil-automatique)) {
  scroll-margin-top: calc(var(--header-offset, 4.75rem) + 3.9rem);
}
@media (max-width: 440px) {
  .veille-tabs { gap: 0; }
  .veille-tabs a { font-size: .9rem; padding-inline: .62rem; }
}
@media (prefers-reduced-motion: reduce) {
  .veille-tabs a { transition: none; }
}
</style>
