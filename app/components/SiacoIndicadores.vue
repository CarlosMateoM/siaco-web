<template>
  <section class="relative isolate overflow-hidden bg-brand-blue-950 px-6 pb-24 pt-20 text-white md:pt-28">
    <div class="absolute inset-0 -z-10 bg-linear-to-b from-brand-blue-950 via-brand-blue-900/90 to-brand-blue-950" aria-hidden="true" />
    <div class="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
      <div
        v-for="(indicador, index) in indicadores"
        :key="indicador.etiqueta"
        v-reveal="index * 120"
        v-tilt
        class="rounded-2xl border border-brand-blue-300/40 bg-brand-blue-950/40 px-8 py-10 text-center backdrop-blur-sm"
      >
        <p class="text-5xl font-extrabold tracking-tight md:text-6xl">{{ indicador.valor }}</p>
        <p class="mt-4 text-base font-semibold text-brand-blue-100">{{ indicador.etiqueta }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Cifras de la agencia (las mismas que se usan en Nosotros y Servicios)
const indicadores = [
  { valor: '+600', etiqueta: 'Colaboradores a nivel nacional' },
  { valor: '+500', etiqueta: 'Clientes activos' },
  { valor: '+40', etiqueta: 'Años de experiencia' },
]
</script>
