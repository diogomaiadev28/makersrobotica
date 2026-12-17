<template>
  <header class="z-100 fixed top-0 left-0 w-full bg-[rgba(255,255,255,0.96)] backdrop-blur-[1.6rem] border-b-[.1rem] border-gline flex justify-center">
    <div class="flex items-center justify-between gap-[2.4rem] h-[8.2rem] max-sm:h-[7rem] w-[min(1160px,calc(100%-44px))]">
      <RouterLink to="/">
        <figure class="px-[3.8rem]"><img class="block h-[4rem]" src="/src/img/logomakersrobotica.png" alt=""></figure>
      </RouterLink>
      <nav class="flex items-center gap-[.8rem] max-sm:hidden">
        <RouterLink :class="{active: start}" class="p-[1.1rem_1.6rem] font-black rounded-[1.3rem] text-gnavy text-[1.6rem] hover:bg-[#e7f7f6] hover:text-[#007d83]" to="/">Início</RouterLink>
        <RouterLink :class="{active: about}" class="p-[1.1rem_1.6rem] font-black rounded-[1.3rem] text-gnavy text-[1.6rem] hover:bg-[#e7f7f6] hover:text-[#007d83]" to="/sobre">Sobre</RouterLink>
        <RouterLink :class="{active: methodology}" class="p-[1.1rem_1.6rem] font-black rounded-[1.3rem] text-gnavy text-[1.6rem] hover:bg-[#e7f7f6] hover:text-[#007d83]" to="/metodologia">Metodologia</RouterLink>
        <RouterLink :class="{active: courses}" class="p-[1.1rem_1.6rem] font-black rounded-[1.3rem] text-gnavy text-[1.6rem] hover:bg-[#e7f7f6] hover:text-[#007d83]" to="/cursos">Cursos</RouterLink>
      </nav>
      <button @click="toggleOptions()" class="cursor-pointer max-sm:block hidden bg-[#edf7f7] text-gnavy rounded-[1.2rem] p-[1rem]">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="menu" aria-hidden="true" class="lucide lucide-menu"><path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path></svg>
      </button>
    </div>
    <nav v-if="nav" class="flex flex-col gap-[.8rem] absolute top-[7rem] left-0 right-0 bg-white border-b-[.1rem] border-gline p-[1.2rem_1.6rem_1.8rem] shadow-[0_1.8rem_4.5rem_rgba(26,31,77,.09)] items-stretch">
      <RouterLink :class="{active: start}" class="p-[1.1rem_1.6rem] font-black rounded-[1.3rem] text-gnavy text-[1.6rem] hover:bg-[#e7f7f6] hover:text-[#007d83]" to="/">Início</RouterLink>
      <RouterLink :class="{active: about}" class="p-[1.1rem_1.6rem] font-black rounded-[1.3rem] text-gnavy text-[1.6rem] hover:bg-[#e7f7f6] hover:text-[#007d83]" to="/sobre">Sobre</RouterLink>
      <RouterLink :class="{active: methodology}" class="p-[1.1rem_1.6rem] font-black rounded-[1.3rem] text-gnavy text-[1.6rem] hover:bg-[#e7f7f6] hover:text-[#007d83]" to="/metodologia">Metodologia</RouterLink>
      <RouterLink :class="{active: courses}" class="p-[1.1rem_1.6rem] font-black rounded-[1.3rem] text-gnavy text-[1.6rem] hover:bg-[#e7f7f6] hover:text-[#007d83]" to="/cursos">Cursos</RouterLink>
    </nav>
  </header>
</template>

<script setup>

import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const start = computed(() => route.path === '/')
const about = computed(() => route.path === '/sobre')
const methodology = computed(() => route.path === '/metodologia')
const courses = computed(() => route.path === '/cursos' || route.path === '/minimakers' || route.path === '/youngmakers' || route.path === '/makerscoding' || route.path === '/makerslab')

let nav = ref(false)

const toggleOptions = () => {
  if(nav.value === false) {
    nav.value = true
  } else {
    nav.value = false
  }
}

</script>

<style scoped>

.active {
  background-color: #e7f7f6 !important;
  color: #007d83 !important;
}

</style>
