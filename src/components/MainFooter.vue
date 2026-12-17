<template>
  <footer class="flex justify-center py-[5.4rem_2.5rem] bg-[#111638] text-gfooterwhite">
    <div class="w-[min(1160px,calc(100%-44px))]">
      <div class="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_1fr] xs:grid-cols-2 gap-[4rem]">
        <div class="lg:col-span-1 xs:col-span-2">
          <figure><img class="block h-[8rem]" src="/src/img/logomr.png" alt=""></figure>
          <p class="block mb-[.8rem] text-[1.5rem]">Pequenas mãos transformam grandes ideias.</p>
        </div>
        <div>
          <h3 class="text-[1.6rem] text-white font-black mb-[1.4rem]">Navegue</h3>
          <RouterLink class="block text-[1.5rem] mb-[.8rem] hover:underline" to="/">Início</RouterLink>
          <RouterLink class="block text-[1.5rem] mb-[.8rem] hover:underline" to="/">Sobre</RouterLink>
          <RouterLink class="block text-[1.5rem] mb-[.8rem] hover:underline" to="/">Metodologia</RouterLink>
          <RouterLink class="block text-[1.5rem] mb-[.8rem] hover:underline" to="/">Cursos</RouterLink>
        </div>
        <div>
          <h3 class="text-[1.6rem] text-white font-black mb-[1.4rem]">Contato</h3>
          <a href="https://wa.me/5571983440554" class="block text-[1.5rem] mb-[.8rem] hover:underline">WhatsApp: (71) 98344-0554</a>
          <a href="https://www.instagram.com/makersrobotica/" class="block text-[1.5rem] mb-[.8rem] hover:underline">Instagram: @makersrobotica</a>
        </div>
      </div>
      <div class="border-t-[.1rem] border-[#323859] mt-[3.5rem] pt-[2.1rem] text-gfooterwhite text-[1.36rem] max-xs:text-[1.1rem]">
        <p>&copy; Makers Robótica · Tecnologia, criatividade, inovação e futuro.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>

</script>
