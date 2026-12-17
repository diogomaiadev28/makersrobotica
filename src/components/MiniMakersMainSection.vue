<template>
  <main class="py-[7.5rem] bg-[linear-gradient(120deg,var(--gtealbg),white)] scroll-mt-[9.5rem] flex justify-center">
    <div class="grid grid-cols-2 max-start:grid-cols-1 gap-[6.5rem] items-center w-[min(116rem,calc(100%-4.4rem))]">
      <div>
        <span class="inline-flex items-center gap-[.8rem] text-[1.28rem] tracking-[.15em] font-black text-gteal mb-[1.4rem] before:content-[''] before:w-[.9rem] before:h-[.9rem] before:bg-gyellow before:rounded-full">TRILHA DE APRENDIZAGEM · 2 A 4 ANOS</span>
        <h1 class="text-[clamp(4.48rem,5vw,7.36rem)] leading-[1.13] text-gnavy font-black -tracking-[.035em] mb-[5.6rem]">Mini Makers</h1>
        <p class="text-[1.88rem] text-gmuted max-w-[65rem] mb-[1.8rem]">Primeiro contato com o universo criativo, explorando a robótica e a arte por meio de experiências lúdicas e sensoriais.</p>
        <div class="flex gap-[1.2rem] flex-wrap mt-[2.6rem]">
          <RouterLink class="inline-flex justify-center items-center gap-[.9rem] rounded-[1.4rem] p-[1.3rem_2rem] text-[1.52rem] font-black text-white bg-gnavy hover:-translate-y-[.3rem] hover:shadow-[0_.9rem_1.8rem_rgba(26,31,77,.13)] hover:bg-[#30386e]" to="/#contato">
            Entre em contato
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
          </RouterLink>
          <RouterLink class="inline-flex justify-center items-center gap-[.9rem] border-[.2rem] border-[#e5e9f1] rounded-[1.4rem] p-[1.3rem_2rem] text-[1.52rem] font-black text-gnavy bg-white hover:-translate-y-[.3rem] hover:shadow-[0_.9rem_1.8rem_rgba(26,31,77,.13)]" to="/cursos">Ver todos os cursos</RouterLink>
        </div>
      </div>
      <figure class="relative rounded-[3.2rem] min-h-[36rem] grid place-items-center overflow-hidden max-start:-order-1">
        <img class="h-[33rem] w-[33rem] block max-w-full" src="/src/img/minimakers.png" alt="">
      </figure>
    </div>
  </main>
</template>

<script setup>

</script>
