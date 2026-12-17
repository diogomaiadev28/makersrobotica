<template>
  <section class="bg-gcream py-[9rem] scroll-mt-[9.5rem] flex justify-center">
    <div class="w-[min(116rem,calc(100%-4.4rem))]">
      <div class="max-w-[71rem] mb-[3.8rem]">
        <span class="inline-flex items-center gap-[.8rem] text-[1.28rem] tracking-[.15em] font-black text-gteal mb-[1.4rem] before:content-[''] before:w-[.9rem] before:h-[.9rem] before:bg-gyellow before:rounded-full">PERCURSO METODOLÓGICO</span>
        <h2 class="text-[clamp(3.44rem,4vw,5.6rem)] leading-[1.13] text-gnavy font-black -tracking-[.035em] mb-[3.1rem]">Seis passos, infinitas possibilidades</h2>
        <p class="text-[1.88rem] max-w-[65rem] text-gmuted">Um percurso flexível que ajuda a transformar curiosidade em aprendizado.</p>
      </div>
      <div class="grid grid-cols-6 max-lg:grid-cols-3 max-sm:grid-cols-2 gap-[1.2rem]">
        <div class="relative bg-white text-center p-[2.3rem_1.3rem] rounded-[2rem] border-[.1rem] border-gline shadow-[0_18px_45px_rgba(26,31,77,.09)]">
          <strong class="grid place-items-center m-[0_auto_1.4rem] w-[4.7rem] h-[4.7rem] rounded-[50%] bg-gnavy text-white text-[1.76rem]">1</strong>
          <span class="font-black text-gnavy text-[1.47rem]">Descobrir</span>
        </div>
        <div class="relative bg-white text-center p-[2.3rem_1.3rem] rounded-[2rem] border-[.1rem] border-gline shadow-[0_18px_45px_rgba(26,31,77,.09)]">
          <strong class="grid place-items-center m-[0_auto_1.4rem] w-[4.7rem] h-[4.7rem] rounded-[50%] bg-gteal text-white text-[1.76rem]">2</strong>
          <span class="font-black text-gnavy text-[1.47rem]">Explorar</span>
        </div>
        <div class="relative bg-white text-center p-[2.3rem_1.3rem] rounded-[2rem] border-[.1rem] border-gline shadow-[0_18px_45px_rgba(26,31,77,.09)]">
          <strong class="grid place-items-center m-[0_auto_1.4rem] w-[4.7rem] h-[4.7rem] rounded-[50%] bg-gpurple text-white text-[1.76rem]">3</strong>
          <span class="font-black text-gnavy text-[1.47rem]">Investigar</span>
        </div>
        <div class="relative bg-white text-center p-[2.3rem_1.3rem] rounded-[2rem] border-[.1rem] border-gline shadow-[0_18px_45px_rgba(26,31,77,.09)]">
          <strong class="grid place-items-center m-[0_auto_1.4rem] w-[4.7rem] h-[4.7rem] rounded-[50%] bg-gcoral text-white text-[1.76rem]">4</strong>
          <span class="font-black text-gnavy text-[1.47rem]">Criar</span>
        </div>
        <div class="relative bg-white text-center p-[2.3rem_1.3rem] rounded-[2rem] border-[.1rem] border-gline shadow-[0_18px_45px_rgba(26,31,77,.09)]">
          <strong class="grid place-items-center m-[0_auto_1.4rem] w-[4.7rem] h-[4.7rem] rounded-[50%] bg-gyellow text-gnavy text-[1.76rem]">5</strong>
          <span class="font-black text-gnavy text-[1.47rem]">Testar</span>
        </div>
        <div class="relative bg-white text-center p-[2.3rem_1.3rem] rounded-[2rem] border-[.1rem] border-gline shadow-[0_18px_45px_rgba(26,31,77,.09)]">
          <strong class="grid place-items-center m-[0_auto_1.4rem] w-[4.7rem] h-[4.7rem] rounded-[50%] bg-gteal text-white text-[1.76rem]">6</strong>
          <span class="font-black text-gnavy text-[1.47rem]">Compartilhar</span>
        </div>
      </div>
      <RouterLink class="inline-flex justify-center items-center gap-[.9rem] rounded-[1.4rem] p-[1.3rem_2rem] text-[1.52rem] font-black bg-gnavy text-white mt-[2.6rem] hover:-translate-y-[.3rem] hover:shadow-[0_.9rem_1.8rem_rgba(26,31,77,.13)]" to="/cursos">
        Descubra nossos cursos
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
      </RouterLink>
    </div>
  </section>
</template>

<script setup>

</script>
