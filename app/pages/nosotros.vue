<template>
  <div>
    <!-- Encabezado -->
    <section class="relative isolate overflow-hidden bg-linear-to-br from-brand-blue-600 via-brand-blue-700 to-brand-blue-900 px-6 pb-40 pt-44 text-white">
      <div class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(238,93,66,0.25),transparent_45%)]" aria-hidden="true" />
      <div class="mx-auto max-w-7xl">
        <p class="text-sm font-bold uppercase tracking-widest text-brand-blue-200">SIACO</p>
        <h1 class="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">Sobre nosotros</h1>
      </div>
      <!-- Transición en diagonal hacia la sección siguiente -->
      <svg class="absolute inset-x-0 -bottom-px h-24 w-full text-[#f4f4f4]" viewBox="0 0 1440 120" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
        <path d="M0,80 C360,140 1080,20 1440,70 L1440,120 L0,120 Z" />
      </svg>
    </section>

    <!-- Sucursales (componente compartido con la portada) -->
    <SiacoSucursales />

    <SiacoIndicadores />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Sobre nosotros | Agencia de Aduanas SIACO S.A.S.',
  meta: [
    { name: 'description', content: 'Conozca las sucursales y la experiencia de la Agencia de Aduanas SIACO S.A.S., Nivel 1.' },
  ],
})
</script>
