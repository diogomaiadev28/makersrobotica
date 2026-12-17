import StartPage from '@/pages/StartPage.vue'
import AboutPage from '@/pages/AboutPage.vue'
import MethodologyPage from '@/pages/MethodologyPage.vue'
import { createRouter, createWebHistory } from 'vue-router'
import CoursesPage from '@/pages/CoursesPage.vue'
import MiniMakersPage from '@/pages/MiniMakersPage.vue'
import YoungMakersPage from '@/pages/YoungMakersPage.vue'
import MakersCodingPage from '@/pages/MakersCodingPage.vue'
import MakersLabPage from '@/pages/MakersLabPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name: 'start',
      component: StartPage
    },
    {
      path: '/sobre',
      name: 'about',
      component: AboutPage
    },
    {
      path: '/metodologia',
      name: 'methodology',
      component: MethodologyPage
    },
    {
      path: '/cursos',
      name: 'courses',
      component: CoursesPage
    },
    {
      path: '/minimakers',
      name: 'minimakers',
      component: MiniMakersPage
    },
    {
      path: '/youngmakers',
      name: 'youngmakers',
      component: YoungMakersPage
    },
    {
      path: '/makerscoding',
      name: 'makerscoding',
      component: MakersCodingPage
    },
    {
      path: '/makerslab',
      name: 'makerslab',
      component: MakersLabPage
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            el: to.hash,
            behavior: 'smooth',
          })
        }, 100)
      })
    }

    return { top: 0 }
  },
})

export default router
