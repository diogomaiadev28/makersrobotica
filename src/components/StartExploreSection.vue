<template>
  <section class="py-[9rem] scroll-mt-[9.5rem] flex justify-center">
    <div class="w-[min(116rem,calc(100%-4.4rem))]">
      <div class="max-w-[71rem] mb-[3.8rem]">
        <span class="inline-flex items-center gap-[.8rem] text-[1.28rem] tracking-[.15em] font-black text-gteal mb-[1.4rem] before:content-[''] before:w-[.9rem] before:h-[.9rem] before:bg-gyellow before:rounded-full">EXPLORE A MAKERS</span>
        <h2 class="text-[clamp(3.44rem,4vw,5.6rem)] leading-[1.13] text-gnavy font-black -tracking-[.035em] mb-[5.6rem]">Um universo de possibilidades para descobrir</h2>
        <p class="text-[1.88rem] text-gmuted max-w-[65rem] mb-[1.8rem]">Explore o universo da Makers Robótica! Conheça nossa escola, nossa proposta pedagógica, nossa metodologia e os cursos que transformam curiosidade em aprendizagem.</p>
      </div>
      <div class="grid gap-[2.4rem]">
        <div class="grid grid-cols-[1fr_.78fr] max-md:grid-cols-1 items-stretch overflow-hidden border-[.1rem] border-gline rounded-[3rem] bg-white shadow-[0_1.8rem_4.5rem_rgba(26,31,77,.09)] min-h-[30rem]">
          <div class="p-[4.4rem_4.8rem] max-sm:p-[3rem_2.5rem_3.4rem] flex flex-col items-start justify-center">
            <span class="inline-flex items-center gap-[.8rem] text-[1.28rem] tracking-[.15em] font-black text-gteal mb-[1.4rem] before:content-[''] before:w-[.9rem] before:h-[.9rem] before:bg-gyellow before:rounded-full">QUEM SOMOS</span>
            <h3 class="text-[clamp(2.88rem,3vw,4.16rem)] leading-[1.13] text-gnavy font-black -tracking-[.035em] mb-[1.4rem]">Sobre a Makers</h3>
            <p class="text-[1.7rem] text-gmuted max-w-[65rem] mb-[1.7rem]">Uma escola de aprendizagem criativa, onde crianças exploram o universo da ciência, tecnologia, engenharia, artes e matemática por meio de experiências práticas, construções e descobertas. Conheça nossa história, nossos valores e a proposta educacional da Profª Gabriela.</p>
            <RouterLink to="/sobre" class="text-white bg-gnavy inline-flex justify-center items-center gap-[.9rem] rounded-[1.4rem] p-[1.3rem_2rem] text-[1.52rem] font-black hover:-translate-y-[.3rem] hover:shadow-[0_.9rem_1.8rem_rgba(26,31,77,.13)]">
              Conheça a escola
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </RouterLink>
          </div>
          <div class="grid place-items-center min-h-[28rem] bg-[#f0eafa] max-md:-order-1">
            <figure class="w-[70%]">
              <img class="block w-[100%] max-w-100% h-[26rem] object-contain" src="/src/img/sobreamakers.png" alt="">
            </figure>
          </div>
        </div>
        <div class="grid grid-cols-[.78fr_1fr] max-md:grid-cols-1 items-stretch overflow-hidden border-[.1rem] border-gline rounded-[3rem] bg-white shadow-[0_1.8rem_4.5rem_rgba(26,31,77,.09)] min-h-[30rem]">
          <div class="grid place-items-center min-h-[28rem] bg-[#fff4dc]">
            <figure class="w-[70%]">
              <img class="block w-[100%] max-w-100% h-[26rem] object-contain" src="/src/img/nossoscursos.png" alt="">
            </figure>
          </div>
          <div class="p-[4.4rem_4.8rem] max-sm:p-[3rem_2.5rem_3.4rem] flex flex-col items-start justify-center">
            <span class="inline-flex items-center gap-[.8rem] text-[1.28rem] tracking-[.15em] font-black text-gteal mb-[1.4rem] before:content-[''] before:w-[.9rem] before:h-[.9rem] before:bg-gyellow before:rounded-full">TRILHAS PARA CRESCER</span>
            <h3 class="text-[clamp(2.88rem,3vw,4.16rem)] leading-[1.13] text-gnavy font-black -tracking-[.035em] mb-[1.4rem]">Nossos Cursos</h3>
            <p class="text-[1.7rem] text-gmuted max-w-[65rem] mb-[1.7rem]">Quatro trilhas de aprendizagem, pensadas para diferentes fases da infância. Do primeiro contato com os projetos, os conceitos e as propostas, cada curso oferece experiências práticas e desafios adequados à idade.</p>
            <RouterLink to="/cursos" class="text-white bg-gnavy inline-flex justify-center items-center gap-[.9rem] rounded-[1.4rem] p-[1.3rem_2rem] text-[1.52rem] font-black hover:-translate-y-[.3rem] hover:shadow-[0_.9rem_1.8rem_rgba(26,31,77,.13)]">
              Explore os cursos
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </RouterLink>
          </div>
        </div>
        <div class="grid grid-cols-[1fr_.78fr] max-md:grid-cols-1 items-stretch overflow-hidden border-[.1rem] border-gline rounded-[3rem] bg-white shadow-[0_1.8rem_4.5rem_rgba(26,31,77,.09)] min-h-[30rem]">
          <div class="p-[4.4rem_4.8rem] max-sm:p-[3rem_2.5rem_3.4rem] flex flex-col items-start justify-center">
            <span class="inline-flex items-center gap-[.8rem] text-[1.28rem] tracking-[.15em] font-black text-gteal mb-[1.4rem] before:content-[''] before:w-[.9rem] before:h-[.9rem] before:bg-gyellow before:rounded-full">APRENDER FAZENDO</span>
            <h3 class="text-[clamp(2.88rem,3vw,4.16rem)] leading-[1.13] text-gnavy font-black -tracking-[.035em] mb-[1.4rem]">Nossa Metodologia</h3>
            <p class="text-[1.7rem] text-gmuted max-w-[65rem] mb-[1.7rem]">Aprender fazendo é o ponto de partida! Nossa metodologia integra Robótica Educacional, Educação Maker e STEAM em experiências práticas. As crianças investigam, levantam hipóteses, experimentam, constroem e encontram soluções, participando ativamente de cada descoberta.</p>
            <RouterLink to="/metodologia" class="text-white bg-gnavy inline-flex justify-center items-center gap-[.9rem] rounded-[1.4rem] p-[1.3rem_2rem] text-[1.52rem] font-black hover:-translate-y-[.3rem] hover:shadow-[0_.9rem_1.8rem_rgba(26,31,77,.13)]">
              Descubra a metodologia
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </RouterLink>
          </div>
          <div class="grid place-items-center min-h-[28rem] bg-[#eaf8f7] max-md:-order-1">
            <figure class="w-[70%]">
              <img class="block w-[100%] max-w-100% h-[26rem] object-contain" src="/src/img/nossametodologia.png" alt="">
            </figure>
          </div>
        </div>
        <div class="grid grid-cols-[.78fr_1fr] max-md:grid-cols-1 items-stretch overflow-hidden border-[.1rem] border-gline rounded-[3rem] bg-white shadow-[0_1.8rem_4.5rem_rgba(26,31,77,.09)] min-h-[30rem]">
          <div class="grid place-items-center min-h-[28rem] bg-[#ffefeb]">
            <figure class="w-[70%]">
              <img class="block w-[100%] max-w-100% h-[26rem] object-contain" src="/src/img/experienciasmakers.png" alt="">
            </figure>
          </div>
          <div class="p-[4.4rem_4.8rem] max-sm:p-[3rem_2.5rem_3.4rem] max-sm:p-[3rem_2.5rem_3.4rem] flex flex-col items-start justify-center">
            <span class="inline-flex items-center gap-[.8rem] text-[1.28rem] tracking-[.15em] font-black text-gteal mb-[1.4rem] before:content-[''] before:w-[.9rem] before:h-[.9rem] before:bg-gyellow before:rounded-full">IDEIAS EM AÇÃO</span>
            <h3 class="text-[clamp(2.88rem,3vw,4.16rem)] leading-[1.13] text-gnavy font-black -tracking-[.035em] mb-[1.4rem]">Experiências Makers</h3>
            <p class="text-[1.7rem] text-gmuted max-w-[65rem] mb-[1.7rem]">Cada experiência é uma oportunidade de descobrir, experimentar e criar! Por meio de diferentes desafios e atividades, as crianças transformam ideias em aprendizagens.</p>
            <a href="#experiencias" class="text-white bg-gnavy inline-flex justify-center items-center gap-[.9rem] rounded-[1.4rem] p-[1.3rem_2rem] text-[1.52rem] font-black hover:-translate-y-[.3rem] hover:shadow-[0_.9rem_1.8rem_rgba(26,31,77,.13)]">
              Veja as experiências
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup></script>
