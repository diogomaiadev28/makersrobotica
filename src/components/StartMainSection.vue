<template>
  <main class="relative overflow-hidden bg-[linear-gradient(145deg,#f6fcfb_0%,#fff_55%,#fff5eb_100%)] py-[7rem_8.5rem] flex justify-center">
    <div class="grid grid-cols-[.9fr_1.1fr] max-start:grid-cols-1 max-start:grid items-center gap-[3.5rem] min-h-[48rem] w-[min(1160px,calc(100%-44px))]">
      <div>
        <span class="inline-flex items-center gap-[.8rem] text-[1.28rem] tracking-[.15em] font-black text-gteal mb-[1.4rem] before:content-[''] before:w-[.9rem] before:h-[.9rem] before:bg-gyellow before:rounded-full">APRENDER FAZENDO, CRESCER CRIANDO</span>
        <h1 class="text-[clamp(4.48rem,4.5vw,6.4rem)] leading-[1.13] text-gnavy font-black -tracking-[.035em] mb-[4.2rem]">Pequenas mãos, <span class="text-gteal">grandes ideias.</span></h1>
        <p class="text-[clamp(1.3rem,1.5vw,1.7rem)] text-gmuted max-w-[65rem] mb-[1.8rem] leading-[1.4]">Na Makers Robótica, a curiosidade se transforma em descoberta! Por meio de brincadeiras, construções, experimentações e desafios, as crianças exploram o universo da robótica, desenvolvem o pensamento criativo e aprendem colocando a mão na massa.</p>
        <div class="flex gap-[1.2rem] flex-wrap mt-[2.6rem] max-sm:flex-col">
          <RouterLink to="/cursos" class="text-white bg-gnavy inline-flex justify-center items-center gap-[.9rem] rounded-[1.4rem] p-[1.3rem_2rem] max-lg:p-[1.6rem_1rem] text-[1.52rem] max-lg:text-[1.28rem] font-black hover:-translate-y-[.3rem] hover:shadow-[0_.9rem_1.8rem_rgba(26,31,77,.13)]">
            Conheça os cursos
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
          </RouterLink>
          <a href="#contato" class="text-gnavy bg-white border-[.2rem] border-[#e5e9f1] inline-flex justify-center items-center gap-[.9rem] rounded-[1.4rem] p-[1.3rem_2rem] max-lg:p-[1.6rem_1rem] text-[1.52rem] max-lg:text-[1.28rem] font-black hover:-translate-y-[.3rem] hover:shadow-[0_.9rem_1.8rem_rgba(26,31,77,.13)]">
            Entre em contato
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="message-circle" aria-hidden="true" class="lucide lucide-message-circle"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path></svg>
          </a>
        </div>
      </div>
      <div class="relative w-full min-h-[45rem] flex items-center justify-center max-start:-order-1 max-start:w-[70%] place-self-center max-md:w-[90%] max-md:min-h-0">
        <img class="relative block z-2 max-w-full w-full drop-shadow-[0_2.2rem_2.2rem_rgba(26,31,77,.1)] animate-[float_5s_ease-in-out_infinite]" src="/src/img/makerspicture.png" alt="">
      </div>
    </div>
  </main>
</template>

<script setup>

</script>
