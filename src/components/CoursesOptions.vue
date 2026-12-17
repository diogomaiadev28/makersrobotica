<template>
  <section class="py-[9rem] scroll-mt-[9.5rem] flex justify-center">
    <div class="w-[min(116rem,calc(100%-4.4rem))] grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-[1.8rem]">
      <div class="p-[2.4rem] flex flex-col border-[.1rem] border-gline rounded-[2.6rem] bg-white shadow-[0_1.8rem_4.5rem_rgba(26,31,77,.09)] hover:-translate-y-[.5rem]">
        <img class="h-[10.5rem] w-[10.5rem] object-contain self-center my-[.3rem_1.6rem]" src="/src/img/minimakers.png" alt="">
        <span class="inline-block self-flex-start p-[.5rem_1.1rem] rounded-[2rem] font-black text-[1.28rem] bg-gtealbg text-gteal mb-[1.5rem] w-fit">2 a 4 anos</span>
        <h3 class="mb-[.5rem] text-[2.24rem] font-black text-gnavy leading-[1.13] -tracking-[.035em]">Mini Makers</h3>
        <p class="text-gmuted flex-grow text-[1.54rem] mb-[1.5rem]">Primeiro contato com o universo criativo, explorando a robótica e a arte por meio de experiências lúdicas e sensoriais.</p>
        <strong class="text-[1.6rem] text-gnavy">Objetivo</strong>
        <p class="text-gmuted flex-grow text-[1.54rem] mb-[1.5rem]">Despertar a curiosidade e o prazer de explorar.</p>
        <strong class="text-[1.6rem] text-gnavy">Habilidades</strong>
        <p class="text-gmuted flex-grow text-[1.54rem] mb-[1.5rem]">Curiosidade e percepção e coordenação motora.</p>
        <RouterLink class="inline-flex justify-center items-center gap-[.9rem] border-[.2rem] border-[#d7dce9] rounded-[1.4rem] text-[1.52rem] font-black w-full mt-[1rem] p-[1.1rem] text-gnavy" to="/minimakers">
          Conhecer o curso
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
        </RouterLink>
      </div>
      <div class="p-[2.4rem] flex flex-col border-[.1rem] border-gline rounded-[2.6rem] bg-white shadow-[0_1.8rem_4.5rem_rgba(26,31,77,.09)] hover:-translate-y-[.5rem]">
        <img class="h-[10.5rem] w-[10.5rem] object-contain self-center my-[.3rem_1.6rem]" src="/src/img/youngmakers.png" alt="">
        <span class="inline-block self-flex-start p-[.5rem_1.1rem] rounded-[2rem] font-black text-[1.28rem] bg-gyellowbg text-gyellow mb-[1.5rem] w-fit">5 a 7 anos</span>
        <h3 class="mb-[.5rem] text-[2.24rem] font-black text-gnavy leading-[1.13] -tracking-[.035em]">Young Makers</h3>
        <p class="text-gmuted flex-grow text-[1.54rem] mb-[1.5rem]">Criatividade, investigação e construção em desafios práticos com mecanismos, estruturas e robótica.</p>
        <strong class="text-[1.6rem] text-gnavy">Objetivo</strong>
        <p class="text-gmuted flex-grow text-[1.54rem] mb-[1.5rem]">Incentivar a investigação e a criatividade.</p>
        <strong class="text-[1.6rem] text-gnavy">Habilidades</strong>
        <p class="text-gmuted flex-grow text-[1.54rem] mb-[1.5rem]">Pensamento criativo e raciocínio lógico.</p>
        <RouterLink class="inline-flex justify-center items-center gap-[.9rem] border-[.2rem] border-[#d7dce9] rounded-[1.4rem] text-[1.52rem] font-black w-full mt-[1rem] p-[1.1rem] text-gnavy" to="/youngmakers">
          Conhecer o curso
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
        </RouterLink>
      </div>
      <div class="p-[2.4rem] flex flex-col border-[.1rem] border-gline rounded-[2.6rem] bg-white shadow-[0_1.8rem_4.5rem_rgba(26,31,77,.09)] hover:-translate-y-[.5rem]">
        <img class="h-[10.5rem] w-[10.5rem] object-contain self-center my-[.3rem_1.6rem]" src="/src/img/makerscoding.png" alt="">
        <span class="inline-block self-flex-start p-[.5rem_1.1rem] rounded-[2rem] font-black text-[1.28rem] bg-gpurplebg text-gpurple mb-[1.5rem] w-fit">8 a 10 anos</span>
        <h3 class="mb-[.5rem] text-[2.24rem] font-black text-gnavy leading-[1.13] -tracking-[.035em]">Makers Coding</h3>
        <p class="text-gmuted flex-grow text-[1.54rem] mb-[1.5rem]">Pensamento computacional e programação com algoritmos, comandos, robótica e projetos.</p>
        <strong class="text-[1.6rem] text-gnavy">Objetivo</strong>
        <p class="text-gmuted flex-grow text-[1.54rem] mb-[1.5rem]">Desenvolver pensamento computacional.</p>
        <strong class="text-[1.6rem] text-gnavy">Habilidades</strong>
        <p class="text-gmuted flex-grow text-[1.54rem] mb-[1.5rem]">Raciocínio lógico e pensamento computacional.</p>
        <RouterLink class="inline-flex justify-center items-center gap-[.9rem] border-[.2rem] border-[#d7dce9] rounded-[1.4rem] text-[1.52rem] font-black w-full mt-[1rem] p-[1.1rem] text-gnavy" to="/makerscoding">
          Conhecer o curso
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
        </RouterLink>
      </div>
      <div class="p-[2.4rem] flex flex-col border-[.1rem] border-gline rounded-[2.6rem] bg-white shadow-[0_1.8rem_4.5rem_rgba(26,31,77,.09)] hover:-translate-y-[.5rem]">
        <img class="h-[10.5rem] w-[10.5rem] object-contain self-center my-[.3rem_1.6rem]" src="/src/img/makerslab.png" alt="">
        <span class="inline-block self-flex-start p-[.5rem_1.1rem] rounded-[2rem] font-black text-[1.28rem] bg-gcoralbg text-gcoral mb-[1.5rem] w-fit">+11 anos</span>
        <h3 class="mb-[.5rem] text-[2.24rem] font-black text-gnavy leading-[1.13] -tracking-[.035em]">Makers Lab</h3>
        <p class="text-gmuted flex-grow text-[1.54rem] mb-[1.5rem]">Investigação, experimentação e projetos tecnológicos com robótica, programação e engenharia.</p>
        <strong class="text-[1.6rem] text-gnavy">Objetivo</strong>
        <p class="text-gmuted flex-grow text-[1.54rem] mb-[1.5rem]">Investigar problemas e propor soluções.</p>
        <strong class="text-[1.6rem] text-gnavy">Habilidades</strong>
        <p class="text-gmuted flex-grow text-[1.54rem] mb-[1.5rem]">Autonomia e criatividade e pensamento científico.</p>
        <RouterLink class="inline-flex justify-center items-center gap-[.9rem] border-[.2rem] border-[#d7dce9] rounded-[1.4rem] text-[1.52rem] font-black w-full mt-[1rem] p-[1.1rem] text-gnavy" to="/makerslab">
          Conhecer o curso
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>

</script>
