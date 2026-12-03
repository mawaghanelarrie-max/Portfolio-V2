import { createApp, nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import { pages } from './data/pages'
import './style.css'

const views = import.meta.glob('./views/*View.vue')
const routes = pages.map(({ path, view, title, props }) => ({
  path,
  props,
  component: views[`./views/${view}View.vue`],
  meta: { title },
}))
routes.push({ path: '/:pathMatch(.*)*', component: views['./views/NotFoundView.vue'], meta: { title: 'Page introuvable' } })

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    const target = to.hash && document.getElementById(to.hash.slice(1))
    if (target) {
      const top = parseFloat(getComputedStyle(target).scrollMarginTop) || 90
      return { el: target, top }
    }
    return { top: 0 }
  },
})

router.afterEach(async (to, from) => {
  if (from.matched.length && !to.hash && to.path !== from.path) {
    await nextTick()
    document.querySelector('main')?.focus({ preventScroll: true })
  }
})

createApp(App).use(router).mount('#app')
